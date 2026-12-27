import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { buildThreads, commentProblem, createCommentStore, friendlyError, MAX_COMMENT, timeAgo } from "../src/sync/comments.js";

// A recording fake of the parts of the Supabase client the store uses.
function fake({ rows = [], replies = [], votes = [], error = null, updateRows = [{ id: "x" }], throws = false, count = null } = {}) {
    const calls = [];
    const chain = (table, kind, payload) => {
        const c = {
            eq: (col, val) => { calls.push([table, kind, "eq", col, val]); return c; },
            is: (col, val) => { calls.push([table, kind, "is", col, val]); return c; },
            range: (a, b) => { calls.push([table, kind, "range", a, b]); return c; },
            in: (col, vals) => { calls.push([table, kind, "in", col, vals]); if (col === "parent_id") c.wantsReplies = true; return c; },
            order: (col, opts) => { calls.push([table, kind, "order", col, opts]); return c; },
            limit: (n) => { calls.push([table, kind, "limit", n]); return c; },
            select: () => c,
            then: (res, rej) => (throws ? Promise.reject(new Error("net")) : Promise.resolve(
                kind === "select" ? (table === "comments" ? (c.head ? { count: count ?? rows.length + replies.length, error: null } : c.wantsReplies ? { data: replies, error } : { data: rows, error }) : { data: votes, error })
                    : kind === "update" ? { data: updateRows, error } : { error }
            )).then(res, rej)
        };
        return c;
    };
    return {
        calls,
        from: (table) => ({
            select: (cols, opts) => {
                calls.push([table, "select", cols, opts]);
                const c = chain(table, "select");
                c.head = Boolean(opts && opts.head);
                return c;
            },
            insert: (row) => { calls.push([table, "insert", row]); return chain(table, "insert"); },
            update: (row) => { calls.push([table, "update", row]); return chain(table, "update"); },
            delete: () => { calls.push([table, "delete"]); return chain(table, "delete"); }
        })
    };
}

const row = (id, over = {}) => ({ id, user_id: "u", parent_id: null, body: id, votes: 0, created_at: "2026-01-01T00:00:00Z", ...over });

describe("friendlyError", () => {
    it("shows the database's own learner-facing messages, and hides everything else", () => {
        expect(friendlyError({ code: "P0001", message: "You are posting too fast. Wait a minute and try again." })).toMatch(/too fast/);
        expect(friendlyError({ code: "23514" })).toMatch(/1 to 1000/);
        expect(friendlyError({ code: "23503" })).toMatch(/username/);
        expect(friendlyError({ code: "42501" })).toMatch(/Sign in/);
        expect(friendlyError({ message: "TypeError: Failed to fetch", code: "" })).toMatch(/internet connection/);
        const hidden = friendlyError({ code: "XX000", message: "relation \"x\" at 10.0.0.5 exploded" });
        expect(hidden).not.toMatch(/relation|10\.0/);
        expect(friendlyError(null)).toBe("");
    });
});

describe("commentProblem", () => {
    it("needs 1 to 1000 characters after trimming", () => {
        expect(commentProblem("   ")).toMatch(/something/);
        expect(commentProblem("")).toMatch(/something/);
        expect(commentProblem("ok")).toBe("");
        expect(commentProblem("x".repeat(MAX_COMMENT))).toBe("");
        expect(commentProblem("x".repeat(MAX_COMMENT + 1))).toMatch(/1001/);
        expect(commentProblem("  " + "x".repeat(MAX_COMMENT) + "  ")).toBe("");
    });
});

describe("buildThreads", () => {
    it("sorts top comments by votes then newest, or just newest, and replies oldest first", () => {
        const rows = [
            row("old-popular", { votes: 5, created_at: "2026-01-01T00:00:00Z" }),
            row("new-quiet", { votes: 0, created_at: "2026-03-01T00:00:00Z" }),
            row("mid-popular", { votes: 5, created_at: "2026-02-01T00:00:00Z" }),
            row("r2", { parent_id: "old-popular", created_at: "2026-01-03T00:00:00Z" }),
            row("r1", { parent_id: "old-popular", created_at: "2026-01-02T00:00:00Z" })
        ];
        expect(buildThreads(rows, "top").map((t) => t.id)).toEqual(["mid-popular", "old-popular", "new-quiet"]);
        expect(buildThreads(rows, "new").map((t) => t.id)).toEqual(["new-quiet", "mid-popular", "old-popular"]);
        expect(buildThreads(rows).find((t) => t.id === "old-popular").replies.map((r) => r.id)).toEqual(["r1", "r2"]);
    });

    it("leaves out a reply whose parent is hidden, and does not mutate its input", () => {
        const rows = [row("a"), row("orphan", { parent_id: "hidden-parent" })];
        const copy = JSON.stringify(rows);
        expect(buildThreads(rows).map((t) => t.id)).toEqual(["a"]);
        expect(JSON.stringify(rows)).toBe(copy);
    });

    it("never loses or duplicates a comment whose parent is present, whatever the order (property)", () => {
        const ids = ["a", "b", "c", "d", "e", "f"];
        fc.assert(fc.property(
            fc.array(fc.record({ votes: fc.nat(20), day: fc.integer({ min: 1, max: 28 }), parent: fc.option(fc.constantFrom(...ids), { nil: null }) }), { minLength: 1, maxLength: 6 }),
            fc.constantFrom("top", "new"),
            (specs, order) => {
                const rows = specs.map((s, i) => row(ids[i], { votes: s.votes, created_at: `2026-02-${String(s.day).padStart(2, "0")}T00:00:00Z`, parent_id: s.parent === ids[i] ? null : s.parent }));
                // one level only, as the database allows: a comment whose parent is itself a reply becomes top-level
                const level = new Map(rows.map((r) => [r.id, r]));
                for (const r of rows) if (r.parent_id && (!level.get(r.parent_id) || level.get(r.parent_id).parent_id)) r.parent_id = null;
                const threads = buildThreads(rows, order);
                const seen = threads.flatMap((t) => [t.id, ...t.replies.map((x) => x.id)]);
                expect(seen.slice().sort()).toEqual(rows.map((r) => r.id).sort());
                expect(new Set(seen).size).toBe(seen.length);
                for (let i = 1; i < threads.length; i++) {
                    const [p, q] = [threads[i - 1], threads[i]];
                    if (order === "top") expect(p.votes >= q.votes).toBe(true);
                }
            }
        ));
    });
});

describe("comment store", () => {
    it("lists a page of top-level comments with their replies, usernames, the total, and the learner's own votes", async () => {
        const sb = fake({ rows: [{ ...row("c1"), profiles: { username: "Ada" } }, { ...row("c2"), user_id: null, profiles: null }], replies: [{ ...row("r1", { parent_id: "c1" }), profiles: { username: "Ben" } }], votes: [{ comment_id: "c1" }], count: 57 });
        const out = await createCommentStore(sb).list("course/lesson", "me");
        expect(out.ok).toBe(true);
        expect(out.rows.map((r) => [r.id, r.username])).toEqual([["c1", "Ada"], ["c2", "[deleted account]"], ["r1", "Ben"]]);
        expect([...out.mine]).toEqual(["c1"]);
        expect(out.total).toBe(57);
        expect(out.more).toBe(false);
        expect(sb.calls).toContainEqual(["comments", "select", "eq", "lesson_key", "course/lesson"]);
        expect(sb.calls).toContainEqual(["comments", "select", "is", "parent_id", null]);
        expect(sb.calls).toContainEqual(["comments", "select", "range", 0, 19]);
        expect(sb.calls).toContainEqual(["comments", "select", "in", "parent_id", ["c1", "c2"]]);
    });

    it("says there is more when a full page came back, and asks for the right number next time", async () => {
        const full = Array.from({ length: 20 }, (_, i) => ({ ...row(`c${i}`), profiles: { username: "Ada" } }));
        const sb = fake({ rows: full });
        expect((await createCommentStore(sb).list("c/l", null)).more).toBe(true);
        const sb2 = fake({ rows: full.slice(0, 5) });
        expect((await createCommentStore(sb2).list("c/l", null, { limit: 40 })).more).toBe(false);
        expect(sb2.calls).toContainEqual(["comments", "select", "range", 0, 39]);
    });

    it("orders by votes then newest for 'top', and only newest for 'new'", async () => {
        const top = fake();
        await createCommentStore(top).list("c/l", null, { order: "top" });
        const tops = top.calls.filter((c) => c[2] === "order").map((c) => c[3]);
        expect(tops).toEqual(["votes", "created_at"]);
        const fresh = fake();
        await createCommentStore(fresh).list("c/l", null, { order: "new" });
        expect(fresh.calls.filter((c) => c[2] === "order").map((c) => c[3])).toEqual(["created_at"]);
    });

    it("a signed-out visitor reads comments without asking for votes", async () => {
        const sb = fake({ rows: [{ ...row("c1"), profiles: { username: "Ada" } }] });
        const out = await createCommentStore(sb).list("course/lesson", null);
        expect(out.mine.size).toBe(0);
        expect(sb.calls.some((c) => c[0] === "comment_votes")).toBe(false);
    });

    it("reports a database or network failure with a plain message", async () => {
        const a = await createCommentStore(fake({ error: { code: "XX000", message: "secret detail" } })).list("c/l", null);
        expect(a).toMatchObject({ ok: false });
        expect(a.message).not.toMatch(/secret/);
        const b = await createCommentStore(fake({ throws: true })).list("c/l", null);
        expect(b).toMatchObject({ ok: false, message: expect.stringMatching(/not reachable/) });
    });

    it("posting checks the text first, then sends only the allowed columns", async () => {
        const sb = fake();
        const store = createCommentStore(sb);
        expect((await store.post("c/l", "me", "   ")).ok).toBe(false);
        expect(sb.calls).toHaveLength(0);
        expect(await store.post("c/l", "me", "  hello  ", "parent1")).toEqual({ ok: true, message: "" });
        expect(sb.calls[0]).toEqual(["comments", "insert", { lesson_key: "c/l", user_id: "me", parent_id: "parent1", body: "hello" }]);
    });

    it("surfaces the posting limit message", async () => {
        const out = await createCommentStore(fake({ error: { code: "P0001", message: "You are posting too fast. Wait a minute and try again." } })).post("c/l", "me", "hi");
        expect(out).toEqual({ ok: false, message: "You are posting too fast. Wait a minute and try again." });
    });

    it("editing sends only the body, and tells the learner when nothing changed", async () => {
        const sb = fake();
        expect((await createCommentStore(sb).edit("c1", " new ")).ok).toBe(true);
        expect(sb.calls[0]).toEqual(["comments", "update", { body: "new" }]);
        expect(await createCommentStore(fake({ updateRows: [] })).edit("c1", "new")).toMatchObject({ ok: false, message: expect.stringMatching(/no longer/) });
    });

    it("votes insert and delete by comment and learner, and reporting twice is fine", async () => {
        const sb = fake();
        const store = createCommentStore(sb);
        await store.vote("c1", "me", true);
        await store.vote("c1", "me", false);
        expect(sb.calls).toContainEqual(["comment_votes", "insert", { comment_id: "c1", user_id: "me" }]);
        expect(sb.calls).toContainEqual(["comment_votes", "delete", "eq", "user_id", "me"]);
        expect(await createCommentStore(fake({ error: { code: "23505" } })).report("c1", "me")).toEqual({ ok: true, message: "" });
        expect((await createCommentStore(fake({ error: { code: "P0001", message: "You cannot report your own comment." } })).report("c1", "me")).message).toMatch(/own comment/);
    });
});

describe("timeAgo", () => {
    const now = Date.parse("2026-06-15T12:00:00Z");
    const ago = (ms) => new Date(now - ms).toISOString();
    it("uses plain words with correct plurals, then a date", () => {
        expect(timeAgo(ago(5_000), now)).toBe("just now");
        expect(timeAgo(ago(60_000), now)).toBe("1 minute ago");
        expect(timeAgo(ago(5 * 60_000), now)).toBe("5 minutes ago");
        expect(timeAgo(ago(3600_000), now)).toBe("1 hour ago");
        expect(timeAgo(ago(23 * 3600_000), now)).toBe("23 hours ago");
        expect(timeAgo(ago(86400_000), now)).toBe("1 day ago");
        expect(timeAgo(ago(29 * 86400_000), now)).toBe("29 days ago");
        expect(timeAgo(ago(40 * 86400_000), now)).toBe("2026-05-06");
    });
    it("never says negative time, and gives nothing for a bad date", () => {
        expect(timeAgo(ago(-10 * 60_000), now)).toBe("just now");
        expect(timeAgo("nonsense", now)).toBe("");
        expect(timeAgo(undefined, now)).toBe("");
    });
});
