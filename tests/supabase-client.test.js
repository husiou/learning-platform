import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { createSupabaseClient, supabaseConfig } from "../src/sync/supabase.js";
import { createSync } from "../src/sync/sync.js";

// A small stand-in for the parts of supabase-js we use, with the same row-per-user behavior.
function fakeSupabase({ failWith } = {}) {
    const rows = new Map();
    const calls = [];
    return {
        rows, calls,
        from(table) {
            calls.push(["from", table]);
            return {
                select: () => ({ eq: (col, id) => ({ maybeSingle: async () => {
                    calls.push(["select", col, id]);
                    return failWith ? { data: null, error: { message: failWith } } : { data: rows.get(id) ?? null, error: null };
                } }) }),
                upsert: async (row, opts) => {
                    calls.push(["upsert", opts]);
                    if (failWith) return { error: { message: failWith } };
                    rows.set(row.user_id, { data: row.data, times: row.times });
                    return { error: null };
                }
            };
        }
    };
}
const memory = () => { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) }; };
const jwt = (role) => `h.${btoa(JSON.stringify({ role })).replace(/=/g, "")}.s`;

describe("Supabase storage adapter", () => {
    it("returns null for a learner with no saved row, and the saved copy otherwise", async () => {
        const sb = fakeSupabase();
        const c = createSupabaseClient(sb, "u1");
        expect(await c.fetch()).toBeNull();
        await c.push({ data: { "a/b": { quiz: true } }, times: { "a/b": 5 } });
        expect(await c.fetch()).toEqual({ data: { "a/b": { quiz: true } }, times: { "a/b": 5 } });
        expect(sb.calls).toContainEqual(["upsert", { onConflict: "user_id" }]);
    });

    it("turns database errors into thrown errors, which sync reports as offline", async () => {
        const c = createSupabaseClient(fakeSupabase({ failWith: "boom" }), "u1");
        await expect(c.fetch()).rejects.toThrow("boom");
        await expect(c.push({ data: {}, times: {} })).rejects.toThrow("boom");
        const p = createProgress(memory());
        p.mark("a/b", "quiz");
        expect(await createSync({ progress: p, client: c }).syncNow()).toEqual({ status: "offline" });
        expect(p.get("a/b")).toEqual({ quiz: true });
    });

    it("learners are kept apart by user id, and two devices of one learner converge", async () => {
        const sb = fakeSupabase();
        const a1 = createProgress(memory()), a2 = createProgress(memory()), b = createProgress(memory());
        a1.mark("c/x", "quiz"); a2.mark("c/y", "quiz"); b.mark("c/z", "quiz");
        for (const [p, id] of [[a1, "A"], [a2, "A"], [b, "B"], [a1, "A"]]) await createSync({ progress: p, client: createSupabaseClient(sb, id) }).syncNow();
        expect(Object.keys(a1.snapshot().data).sort()).toEqual(["c/x", "c/y"]);
        expect(Object.keys(b.snapshot().data)).toEqual(["c/z"]);
    });
});

describe("Supabase configuration", () => {
    const url = "https://abcdefgh.supabase.co";
    it("needs both values, and a project address that looks right", () => {
        expect(supabaseConfig({})).toBeNull();
        expect(supabaseConfig({ VITE_SUPABASE_URL: url })).toBeNull();
        expect(supabaseConfig({ VITE_SUPABASE_URL: "http://evil.test", VITE_SUPABASE_ANON_KEY: jwt("anon") })).toBeNull();
        expect(supabaseConfig({ VITE_SUPABASE_URL: "https://x.supabase.co.evil.test", VITE_SUPABASE_ANON_KEY: jwt("anon") })).toBeNull();
        expect(supabaseConfig({ VITE_SUPABASE_URL: ` ${url} `, VITE_SUPABASE_ANON_KEY: jwt("anon") })).toEqual({ url, key: jwt("anon") });
    });

    it("refuses a service_role key, which would bypass every rule", () => {
        expect(supabaseConfig({ VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: jwt("service_role") })).toBeNull();
    });

    it("accepts the newer non-JWT publishable key format", () => {
        expect(supabaseConfig({ VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: "sb_publishable_abcdefghijklmnop" })).not.toBeNull();
    });
});

describe("database setup file", () => {
    const sql = readFileSync("supabase/schema.sql", "utf8");
    it("turns on and forces row security, and has a policy for each action, all tied to the signed-in user", () => {
        expect(sql).toMatch(/enable row level security/);
        expect(sql).toMatch(/force row level security/);
        for (const action of ["select", "insert", "update", "delete"]) expect(sql).toMatch(new RegExp(`for ${action} to authenticated`));
        expect(sql.match(/auth\.uid\(\)/g).length).toBeGreaterThanOrEqual(5);
        expect(sql).toMatch(/revoke all on public\.progress from anon/);
        expect(sql).not.toMatch(/to anon|to public|using\s*\(\s*true\s*\)/i);
    });
});
