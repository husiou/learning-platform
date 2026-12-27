// Runs supabase/schema.sql against a real Postgres (PGlite) with Supabase-style roles, and checks that the
// database itself enforces the rules: who can read and write what, unique usernames, comment limits,
// votes, reports and account deletion.
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import * as fc from "fast-check";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const schema = readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8");
const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";
const C = "00000000-0000-0000-0000-00000000000c";
const D = "00000000-0000-0000-0000-00000000000d";
let db;

// Stands in for what Supabase provides: roles, the auth schema, and auth.uid().
const supabaseStubs = `
create role anon nologin;
create role authenticated nologin;
create schema auth;
create table auth.users (id uuid primary key, email text, banned_until timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth to anon, authenticated;
grant usage on schema public to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
`;

async function as(who) {
    await db.exec("reset role");
    if (who === "anon") {
        await db.exec("select set_config('request.jwt.claim.sub', '', false); set role anon");
    } else if (who === "admin") {
        // the dashboard: no role switch
    } else {
        await db.query("select set_config('request.jwt.claim.sub', $1, false)", [who]);
        await db.exec("set role authenticated");
    }
}
const q = async (who, sql, params) => { await as(who); return db.query(sql, params); };
const fails = async (who, sql, params, pattern) => {
    await as(who);
    let error;
    try { await db.query(sql, params); } catch (e) { error = e; }
    expect(error, `expected this to be refused: ${sql}`).toBeDefined();
    if (pattern) expect(error.message).toMatch(pattern);
};
const admin = (sql, params) => q("admin", sql, params);
let n = 0;
const lesson = () => `course/lesson-${++n}`;

async function post(who, key, body, parent = null) {
    const r = await q(who, "insert into public.comments (lesson_key, user_id, parent_id, body) values ($1, $2, $3, $4) returning id", [key, who, parent, body]);
    return r.rows[0].id;
}
const reset = async () => {
    await admin("delete from public.comments");
    await admin("delete from public.comment_votes");
    await admin("delete from public.comment_reports");
};

beforeAll(async () => {
    db = new PGlite();
    await db.exec(supabaseStubs);
    await db.exec(schema);
    await db.exec(schema); // it must be safe to run twice
    for (const [id, email] of [[A, "a@x.co"], [B, "b@x.co"], [C, "c@x.co"], [D, "d@x.co"]]) {
        await admin("insert into auth.users (id, email) values ($1, $2)", [id, email]);
    }
    await q(A, "insert into public.profiles (user_id, username) values ($1, 'Ada')", [A]);
    await q(B, "insert into public.profiles (user_id, username) values ($1, 'Ben')", [B]);
    await q(C, "insert into public.profiles (user_id, username) values ($1, 'Cy')", [C]);
    await q(D, "insert into public.profiles (user_id, username) values ($1, 'Di')", [D]);
}, 60000);
afterAll(async () => { await db.close(); });

describe("progress is private", () => {
    it("signed-out visitors can do nothing, and a learner sees only their own row", async () => {
        await fails("anon", "select * from public.progress", [], /permission denied/);
        await fails("anon", "insert into public.progress (user_id) values ($1)", [A], /permission denied/);
        await q(A, "insert into public.progress (user_id, data) values ($1, '{\"x\":1}')", [A]);
        await q(B, "insert into public.progress (user_id, data) values ($1, '{\"y\":2}')", [B]);
        expect((await q(A, "select user_id from public.progress")).rows.map((r) => r.user_id)).toEqual([A]);
        await fails(A, "insert into public.progress (user_id) values ($1)", [B], /row-level security/);
        expect((await q(A, "update public.progress set data = '{}' where user_id = $1 returning 1", [B])).rows).toHaveLength(0);
        expect((await q(A, "delete from public.progress where user_id = $1 returning 1", [B])).rows).toHaveLength(0);
        await fails(A, "insert into public.progress (user_id, data) values ($1, '[1]') on conflict (user_id) do update set data = excluded.data", [A], /violates check constraint/);
    });
});

describe("usernames are unique and public", () => {
    it("rejects a name that differs only by capital letters", async () => {
        const dupe = "00000000-0000-0000-0000-0000000000e1";
        await admin("insert into auth.users (id) values ($1)", [dupe]);
        await fails(dupe, "insert into public.profiles (user_id, username) values ($1, 'aDa')", [dupe], /duplicate key|unique/);
        await fails(B, "update public.profiles set username = 'ADA' where user_id = $1", [B], /duplicate key|unique/);
        await admin("delete from auth.users where id = $1", [dupe]);
    });

    it("rejects reserved, markup-like and badly shaped names", async () => {
        const id = "00000000-0000-0000-0000-0000000000e2";
        await admin("insert into auth.users (id) values ($1)", [id]);
        for (const bad of ["Admin", "MODERATOR", "TheLearningTank", "a", "x".repeat(31), " padded", "padded ", "<b>hi</b>", "a@b.co", "quote\"d", "tab\there", "back\\slash"]) {
            await fails(id, "insert into public.profiles (user_id, username) values ($1, $2)", [id, bad], /violates check constraint/);
        }
        for (const good of ["Zoë", "李雷", "Mary-Ann O'Neil", "x_y.z 9"]) {
            await q(id, "insert into public.profiles (user_id, username) values ($1, $2)", [id, good]);
            await admin("delete from public.profiles where user_id = $1", [id]);
        }
        await admin("delete from auth.users where id = $1", [id]);
    });

    it("anyone can read usernames, but only ids and names, and only you can rename yourself", async () => {
        expect((await q("anon", "select username from public.profiles order by username")).rows.map((r) => r.username)).toEqual(["Ada", "Ben", "Cy", "Di"]);
        await fails("anon", "select created_at from public.profiles", [], /permission denied/);
        await fails("anon", "insert into public.profiles (user_id, username) values ($1, 'Eve')", [A], /permission denied/);
        expect((await q(A, "update public.profiles set username = 'Hacked' where user_id = $1 returning 1", [B])).rows).toHaveLength(0);
        await fails(A, "update public.profiles set user_id = $1 where user_id = $2", [B, A], /permission denied/);
        await q(A, "update public.profiles set username = 'Ada L' where user_id = $1", [A]);
        await q(A, "update public.profiles set username = 'Ada' where user_id = $1", [A]);
    });

    it("username_available tells the sign-up form, ignoring case and spaces, and knows reserved names", async () => {
        expect((await q("anon", "select public.username_available('ada') a, public.username_available('  BEN ') b, public.username_available('Newname') c, public.username_available('Admin') d")).rows[0])
            .toEqual({ a: false, b: false, c: true, d: false });
    });
});

describe("comments", () => {
    it("anyone can read, only a signed-in learner can post, and only as themselves", async () => {
        await reset();
        const key = lesson();
        const id = await post(A, key, "  First!  ");
        expect((await q("anon", "select body, votes, hidden from public.comments where id = $1", [id])).rows).toEqual([{ body: "First!", votes: 0, hidden: false }]);
        await fails("anon", "insert into public.comments (lesson_key, user_id, body) values ($1, $2, 'hi')", [key, A], /permission denied/);
        await fails(B, "insert into public.comments (lesson_key, user_id, body) values ($1, $2, 'as someone else')", [key, A], /row-level security/);
    });

    it("checks the lesson key, the length, and that the author has a username", async () => {
        const key = lesson();
        const noProfile = "00000000-0000-0000-0000-0000000000e3";
        await admin("insert into auth.users (id) values ($1)", [noProfile]);
        await fails(A, "insert into public.comments (lesson_key, user_id, body) values ('Bad Key!', $1, 'x')", [A], /violates check constraint/);
        await fails(A, "insert into public.comments (lesson_key, user_id, body) values ($1, $2, '   ')", [key, A], /violates check constraint/);
        await fails(A, "insert into public.comments (lesson_key, user_id, body) values ($1, $2, $3)", [key, A, "x".repeat(1001)], /violates check constraint/);
        await fails(noProfile, "insert into public.comments (lesson_key, user_id, body) values ($1, $2, 'hello')", [key, noProfile], /foreign key/);
        await admin("delete from auth.users where id = $1", [noProfile]);
        await reset();
        await post(A, key, "x".repeat(1000));
    });

    it("votes, hidden and times cannot be set by the author", async () => {
        await reset();
        const id = await post(A, lesson(), "mine");
        await fails(A, "insert into public.comments (lesson_key, user_id, body, votes) values ('c/l', $1, 'x', 99)", [A], /permission denied/);
        await fails(A, "insert into public.comments (lesson_key, user_id, body, hidden) values ('c/l', $1, 'x', true)", [A], /permission denied/);
        await fails(A, "update public.comments set votes = 99 where id = $1", [id], /permission denied/);
        await fails(A, "update public.comments set hidden = true where id = $1", [id], /permission denied/);
        await fails(A, "update public.comments set user_id = $2 where id = $1", [id, B], /permission denied/);
        await fails(A, "update public.comments set created_at = now() - interval '1 year' where id = $1", [id], /permission denied/);
    });

    it("replies go one level deep, on the same lesson", async () => {
        await reset();
        const key = lesson();
        const top = await post(A, key, "question");
        const reply = await post(B, key, "answer", top);
        await fails(C, "insert into public.comments (lesson_key, user_id, parent_id, body) values ($1, $2, $3, 'reply to a reply')", [key, C, reply], /not to a reply/);
        await fails(C, "insert into public.comments (lesson_key, user_id, parent_id, body) values ($1, $2, $3, 'wrong lesson')", [lesson(), C, top], /same lesson/);
        await fails(C, "insert into public.comments (lesson_key, user_id, parent_id, body) values ($1, $2, $3, 'ghost')", [key, C, "00000000-0000-0000-0000-0000000000ff"], /no longer exists/);
    });

    it("limits posting to 3 a minute", async () => {
        await reset();
        const key = lesson();
        for (let i = 0; i < 3; i++) await post(D, key, `c${i}`);
        await fails(D, "insert into public.comments (lesson_key, user_id, body) values ($1, $2, 'fourth')", [key, D], /too fast/);
        await post(C, key, "someone else is unaffected");
        await admin("update public.comments set created_at = now() - interval '2 minutes' where user_id = $1", [D]);
        await post(D, key, "allowed again after a minute");
    });

    it("limits posting to 50 a day", async () => {
        await reset();
        await admin("insert into public.comments (lesson_key, user_id, body, created_at) select 'c/old', $1, 'old ' || g, now() - interval '5 hours' from generate_series(1, 50) g", [D]);
        await fails(D, "insert into public.comments (lesson_key, user_id, body) values ('c/new', $1, 'over the cap')", [D], /daily limit/);
    });

    it("lets authors edit and delete only their own, and marks edits", async () => {
        await reset();
        const id = await post(A, lesson(), "original");
        expect((await q(A, "select edited_at from public.comments where id = $1", [id])).rows[0].edited_at).toBeNull();
        await q(A, "update public.comments set body = '  changed  ' where id = $1", [id]);
        const row = (await q("anon", "select body, edited_at from public.comments where id = $1", [id])).rows[0];
        expect(row.body).toBe("changed");
        expect(row.edited_at).not.toBeNull();
        expect((await q(B, "update public.comments set body = 'defaced' where id = $1 returning 1", [id])).rows).toHaveLength(0);
        expect((await q(B, "delete from public.comments where id = $1 returning 1", [id])).rows).toHaveLength(0);
        expect((await q("anon", "select body from public.comments where id = $1", [id])).rows[0].body).toBe("changed");
        await fails("anon", "delete from public.comments where id = $1", [id], /permission denied/);
        expect((await q(A, "delete from public.comments where id = $1 returning 1", [id])).rows).toHaveLength(1);
    });

    it("deleting a comment deletes its replies", async () => {
        await reset();
        const key = lesson();
        const top = await post(A, key, "question");
        await post(B, key, "answer", top);
        await q(A, "delete from public.comments where id = $1", [top]);
        expect((await admin("select count(*)::int n from public.comments")).rows[0].n).toBe(0);
    });
});

describe("votes", () => {
    it("one vote per learner, not on your own comment, and the count follows", async () => {
        await reset();
        const id = await post(A, lesson(), "helpful");
        await q(B, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, B]);
        await q(C, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, C]);
        await fails(B, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, B], /duplicate key/);
        await fails(A, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, A], /your own comment/);
        await fails(B, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, C], /row-level security/);
        await fails("anon", "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, B], /permission denied/);
        expect((await q("anon", "select votes from public.comments where id = $1", [id])).rows[0].votes).toBe(2);
        await q(B, "delete from public.comment_votes where comment_id = $1", [id]);
        expect((await q("anon", "select votes from public.comments where id = $1", [id])).rows[0].votes).toBe(1);
        expect((await q(C, "delete from public.comment_votes where comment_id = $1 and user_id = $2 returning 1", [id, B])).rows).toHaveLength(0);
    });

    it("a learner sees only their own votes", async () => {
        await reset();
        const id = await post(A, lesson(), "x");
        await q(B, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, B]);
        expect((await q(C, "select * from public.comment_votes")).rows).toHaveLength(0);
        expect((await q(B, "select * from public.comment_votes")).rows).toHaveLength(1);
        await fails("anon", "select * from public.comment_votes", [], /permission denied/);
    });

    it("the stored count always equals the number of distinct voters, whatever order they vote and unvote in (property)", async () => {
        await reset();
        const voters = [B, C, D];
        const id = await post(A, lesson(), "popular");
        await fc.assert(fc.asyncProperty(fc.array(fc.tuple(fc.constantFrom(...voters), fc.boolean()), { maxLength: 12 }), async (steps) => {
            await admin("delete from public.comment_votes");
            await admin("update public.comments set votes = 0 where id = $1", [id]);
            const have = new Set();
            for (const [who, add] of steps) {
                if (add && !have.has(who)) { await q(who, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, who]); have.add(who); }
                if (!add && have.has(who)) { await q(who, "delete from public.comment_votes where comment_id = $1 and user_id = $2", [id, who]); have.delete(who); }
            }
            expect((await q("anon", "select votes from public.comments where id = $1", [id])).rows[0].votes).toBe(have.size);
        }), { numRuns: 25 });
    });
});

describe("reports", () => {
    it("three different learners hide a comment, but its author still sees it", async () => {
        await reset();
        const id = await post(A, lesson(), "rude");
        await q(B, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, B]);
        await q(C, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, C]);
        expect((await q("anon", "select 1 from public.comments where id = $1", [id])).rows).toHaveLength(1);
        await q(D, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, D]);
        expect((await q("anon", "select 1 from public.comments where id = $1", [id])).rows).toHaveLength(0);
        expect((await q(B, "select 1 from public.comments where id = $1", [id])).rows).toHaveLength(0);
        expect((await q(A, "select hidden from public.comments where id = $1", [id])).rows[0].hidden).toBe(true);
        expect((await q(A, "update public.comments set body = 'edited after hidden' where id = $1 returning 1", [id])).rows).toHaveLength(0);
        await admin("update public.comments set hidden = false where id = $1", [id]);
        expect((await q("anon", "select 1 from public.comments where id = $1", [id])).rows).toHaveLength(1);
    });

    it("one learner reporting twice does not count twice, and you cannot report your own comment", async () => {
        await reset();
        const id = await post(A, lesson(), "fine");
        await q(B, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, B]);
        await fails(B, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, B], /duplicate key/);
        await fails(A, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, A], /your own comment/);
        await fails(B, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, C], /row-level security/);
        expect((await q("anon", "select 1 from public.comments where id = $1", [id])).rows).toHaveLength(1);
    });

    it("nobody but the dashboard can read reports", async () => {
        await reset();
        const id = await post(A, lesson(), "x");
        await q(B, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, B]);
        await fails(B, "select * from public.comment_reports", [], /permission denied/);
        await fails("anon", "select * from public.comment_reports", [], /permission denied/);
        expect((await admin("select count(*)::int n from public.comment_reports")).rows[0].n).toBe(1);
    });
});

describe("deleting an account", () => {
    it("signed-out visitors cannot call it", async () => {
        await fails("anon", "select public.delete_my_account()", [], /permission denied/);
    });

    it("removes the caller's account, keeps their comments without an author, and touches nobody else", async () => {
        await reset();
        const gone = "00000000-0000-0000-0000-0000000000e4";
        await admin("insert into auth.users (id) values ($1)", [gone]);
        await q(gone, "insert into public.profiles (user_id, username) values ($1, 'Leaver')", [gone]);
        await q(gone, "insert into public.progress (user_id, data) values ($1, '{\"k\":1}')", [gone]);
        const key = lesson();
        const mine = await post(gone, key, "my comment");
        const reply = await post(A, key, "someone replies", mine);
        const theirs = await post(B, key, "unrelated");
        await q(gone, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [theirs, gone]);
        await q(gone, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [theirs, gone]);
        expect((await q("anon", "select votes from public.comments where id = $1", [theirs])).rows[0].votes).toBe(1);

        await q(gone, "select public.delete_my_account()");

        expect((await admin("select count(*)::int n from auth.users where id = $1", [gone])).rows[0].n).toBe(0);
        expect((await admin("select count(*)::int n from public.profiles where user_id = $1", [gone])).rows[0].n).toBe(0);
        expect((await admin("select count(*)::int n from public.progress where user_id = $1", [gone])).rows[0].n).toBe(0);
        // the comment and the reply under it stay, with no author
        expect((await admin("select id, user_id from public.comments where id in ($1, $2) order by (user_id is null) desc", [mine, reply])).rows).toEqual([{ id: mine, user_id: null }, { id: reply, user_id: A }]);
        expect((await q("anon", "select body from public.comments where id = $1", [mine])).rows[0].body).toBe("my comment");
        expect((await admin("select count(*)::int n from public.comment_votes where user_id = $1", [gone])).rows[0].n).toBe(0);
        expect((await admin("select count(*)::int n from public.comment_reports where user_id = $1", [gone])).rows[0].n).toBe(0);
        // other people are untouched, and the vote they received no longer counts
        expect((await admin("select count(*)::int n from public.comments where id = $1", [theirs])).rows[0].n).toBe(1);
        expect((await admin("select count(*)::int n from auth.users where id in ($1, $2, $3)", [A, B, C])).rows[0].n).toBe(3);
        expect((await q("anon", "select votes from public.comments where id = $1", [theirs])).rows[0].votes).toBe(0);
    });
});

describe("comments that outlive their author", () => {
    it("nobody can edit, delete or vote-as an authorless comment, and it still takes votes and replies", async () => {
        await reset();
        const ghost = "00000000-0000-0000-0000-0000000000e5";
        await admin("insert into auth.users (id) values ($1)", [ghost]);
        await q(ghost, "insert into public.profiles (user_id, username) values ($1, 'Ghost')", [ghost]);
        const key = lesson();
        const id = await post(ghost, key, "left behind");
        await q(ghost, "select public.delete_my_account()");
        expect((await q(A, "update public.comments set body = 'mine now' where id = $1 returning 1", [id])).rows).toHaveLength(0);
        expect((await q(A, "delete from public.comments where id = $1 returning 1", [id])).rows).toHaveLength(0);
        await q(A, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [id, A]);
        await post(B, key, "still can reply", id);
        expect((await q("anon", "select votes from public.comments where id = $1", [id])).rows[0].votes).toBe(1);
    });

    it("upgrades an older database where user_id was required", async () => {
        const old = new PGlite();
        await old.exec(supabaseStubs);
        const legacy = schema
            .replace("    user_id    uuid references public.profiles (user_id) on delete set null,", "    user_id    uuid not null references public.profiles (user_id) on delete cascade,")
            .replace(/-- Upgrade for databases[\s\S]*?on delete set null;\n/, "");
        await old.exec(legacy);
        const before = await old.query("select is_nullable from information_schema.columns where table_name = 'comments' and column_name = 'user_id'");
        expect(before.rows[0].is_nullable).toBe("NO");
        await old.exec(schema);
        const col = await old.query("select is_nullable from information_schema.columns where table_name = 'comments' and column_name = 'user_id'");
        expect(col.rows[0].is_nullable).toBe("YES");
        await old.close();
    });
});

describe("suspensions, bans and the moderation log", () => {
    const attempts = [
        ["comment", (u, key) => post(u, key, "hello " + Math.random())],
        ["reply", async (u, key) => post(u, key, "reply " + Math.random(), await target(key))],
        ["vote", async (u, key) => q(u, "insert into public.comment_votes (comment_id, user_id) values ($1, $2)", [await target(key), u])],
        ["report", async (u, key) => q(u, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [await target(key), u])]
    ];
    const target = async (key) => (await admin("select id from public.comments where lesson_key = $1 and user_id = $2 limit 1", [key, A])).rows[0].id;
    const setup = async () => { await reset(); await admin("delete from public.suspensions"); await admin("update auth.users set banned_until = null"); const key = lesson(); await post(A, key, "someone else's comment"); return key; };

    it("a suspended learner cannot comment, reply, vote or report, and lifting it restores everything", async () => {
        const key = await setup();
        await admin("insert into public.suspensions (user_id, reason) values ($1, 'spam')", [D]);
        for (const [, attempt] of attempts) await expect(attempt(D, key)).rejects.toThrow(/suspended/);
        await admin("delete from public.suspensions where user_id = $1", [D]);
        for (const [, attempt] of attempts) await attempt(D, key);
    });

    it("a ban from Authentication > Users stops them straight away, and an expired one does not", async () => {
        const key = await setup();
        await admin("update auth.users set banned_until = now() + interval '1 day' where id = $1", [D]);
        for (const [, attempt] of attempts) await expect(attempt(D, key)).rejects.toThrow(/suspended/);
        await admin("update auth.users set banned_until = now() - interval '1 minute' where id = $1", [D]);
        await post(D, key, "back after the ban");
    });

    it("a suspension with an end date lapses on its own, and others are never affected", async () => {
        const key = await setup();
        await admin("insert into public.suspensions (user_id, until) values ($1, now() + interval '1 hour')", [D]);
        await expect(post(D, key, "blocked")).rejects.toThrow(/suspended/);
        await post(C, key, "someone else is fine");
        await admin("update public.suspensions set until = now() - interval '1 second' where user_id = $1", [D]);
        await post(D, key, "lapsed");
    });

    it("a suspended learner cannot edit their old comment, but can still delete it", async () => {
        const key = await setup();
        const id = await post(D, key, "before");
        await admin("insert into public.suspensions (user_id) values ($1)", [D]);
        await expect(q(D, "update public.comments set body = 'after' where id = $1", [id])).rejects.toThrow(/suspended/);
        expect((await q(D, "delete from public.comments where id = $1 returning 1", [id])).rows).toHaveLength(1);
    });

    it("learners cannot see or change who is suspended, or read the moderation log", async () => {
        await setup();
        await admin("insert into public.suspensions (user_id) values ($1)", [C]);
        for (const who of ["anon", A]) {
            await fails(who, "select * from public.suspensions", [], /permission denied/);
            await fails(who, "insert into public.suspensions (user_id) values ($1)", [A], /permission denied/);
            await fails(who, "delete from public.suspensions", [], /permission denied/);
            await fails(who, "select * from public.moderation_log", [], /permission denied/);
            await fails(who, "select public.is_blocked($1)", [C], /permission denied/);
            await fails(who, "select public.assert_not_blocked($1)", [C], /permission denied/);
        }
        await admin("delete from public.suspensions");
    });

    it("hiding, restoring and suspending are recorded", async () => {
        const key = await setup();
        await admin("delete from public.moderation_log");
        const id = await target(key);
        await admin("update public.comments set hidden = true where id = $1", [id]);
        await admin("update public.comments set hidden = false where id = $1", [id]);
        await admin("update public.comments set votes = votes where id = $1", [id]); // no hidden change: not logged
        await admin("insert into public.suspensions (user_id, reason) values ($1, 'harassment')", [D]);
        await admin("delete from public.suspensions where user_id = $1", [D]);
        expect((await admin("select action, comment_id, user_id, note from public.moderation_log order by id")).rows).toEqual([
            { action: "hidden", comment_id: id, user_id: A, note: null },
            { action: "unhidden", comment_id: id, user_id: A, note: null },
            { action: "suspended", comment_id: null, user_id: D, note: "harassment" },
            { action: "unsuspended", comment_id: null, user_id: D, note: "harassment" }
        ]);
    });

    it("the automatic hide after three reports is recorded too", async () => {
        const key = await setup();
        await admin("delete from public.moderation_log");
        const id = await target(key);
        for (const who of [B, C, D]) await q(who, "insert into public.comment_reports (comment_id, user_id) values ($1, $2)", [id, who]);
        expect((await admin("select action from public.moderation_log")).rows).toEqual([{ action: "hidden" }]);
    });
});

describe("duplicate comments", () => {
    it("the same words in the same place are refused, but different places and wording are fine", async () => {
        await reset();
        const key = lesson();
        const top = await post(A, key, "Is the 180 rule hard?");
        const calm = () => admin("update public.comments set created_at = created_at - interval '5 minutes' where user_id = $1", [B]); // stay under the 3-a-minute limit
        await post(B, key, "same words");
        await expect(post(B, key, "  same words  ")).rejects.toThrow(/already posted that/);
        await post(C, key, "same words"); // another person
        await post(B, lesson(), "same words"); // another lesson
        await post(B, key, "same words", top); // a reply is a different place
        await calm();
        await expect(post(B, key, "same words", top)).rejects.toThrow(/already posted that/);
        await post(B, key, "same words, different"); // different wording
    });

    it("an old identical comment (over a day ago) does not block a new one", async () => {
        await reset();
        const key = lesson();
        await post(B, key, "evergreen");
        await admin("update public.comments set created_at = now() - interval '2 days'");
        await post(B, key, "evergreen");
    });
});
