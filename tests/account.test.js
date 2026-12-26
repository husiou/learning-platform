import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { createAccount } from "../src/sync/account.js";

const memory = () => { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) }; };

function fakeSupabase({ session = null, otpError = null } = {}) {
    const rows = new Map();
    let listener = null;
    const sb = {
        rows, otp: [],
        auth: {
            getSession: async () => ({ data: { session } }),
            onAuthStateChange: (fn) => { listener = fn; },
            signInWithOtp: async (args) => { sb.otp.push(args); return { error: otpError }; },
            signOut: async () => { listener?.("SIGNED_OUT", null); }
        },
        from: () => ({
            select: () => ({ eq: (_c, id) => ({ maybeSingle: async () => ({ data: rows.get(id) ?? null, error: null }) }) }),
            upsert: async (row) => { rows.set(row.user_id, { data: row.data, times: row.times }); return { error: null }; }
        }),
        emit: (s) => listener?.("SIGNED_IN", s)
    };
    return sb;
}
const user = { user: { id: "u1", email: "a@b.co" } };
globalThis.location ??= { origin: "https://site.test" };
const make = (sb, progress, extra = {}) => createAccount({ progress, loadSupabase: async () => sb, ...extra });

describe("account controller", () => {
    it("starts signed out, and offers sign-in without touching progress", async () => {
        const p = createProgress(memory());
        p.mark("c/a", "quiz");
        const a = make(fakeSupabase(), p);
        await a.start();
        expect(a.state.status).toBe("signed-out");
        expect(p.get("c/a")).toEqual({ quiz: true });
    });

    it("signing in uploads existing progress and merges what the account already had", async () => {
        const sb = fakeSupabase();
        sb.rows.set("u1", { data: { "c/b": { quiz: true } }, times: { "c/b": 9 } });
        const p = createProgress(memory());
        p.mark("c/a", "quiz");
        const a = make(sb, p);
        await a.start();
        sb.emit(user);
        await a.syncNow();
        expect(a.state).toMatchObject({ status: "signed-in", email: "a@b.co" });
        expect(Object.keys(p.snapshot().data).sort()).toEqual(["c/a", "c/b"]);
        expect(Object.keys(sb.rows.get("u1").data).sort()).toEqual(["c/a", "c/b"]);
    });

    it("a burst of changes becomes one delayed sync", async () => {
        const timers = [];
        const sb = fakeSupabase({ session: user });
        const p = createProgress(memory());
        const a = make(sb, p, { setTimer: (fn) => { timers.push(fn); return timers.length; }, clearTimer: (id) => { timers[id - 1] = null; } });
        await a.start();
        await a.syncNow();
        timers.length = 0;
        p.mark("c/a", "quiz"); p.markCheck("c/a", "k1"); p.mark("c/a", "interactive");
        expect(timers.filter(Boolean)).toHaveLength(1);
        await timers.find(Boolean)();
        expect(sb.rows.get("u1").data["c/a"]).toEqual({ quiz: true, checks: { k1: true }, interactive: true });
    });

    it("signing out keeps progress on this device and stops syncing", async () => {
        const sb = fakeSupabase({ session: user });
        const p = createProgress(memory());
        const a = make(sb, p);
        await a.start();
        p.mark("c/a", "quiz");
        await a.signOut();
        expect(a.state.status).toBe("signed-out");
        expect(p.get("c/a")).toEqual({ quiz: true });
        p.mark("c/b", "quiz");
        expect((await a.syncNow()).status).toBe("signed-out");
        expect(sb.rows.get("u1")?.data["c/b"]).toBeUndefined();
    });

    it("checks the email address before asking the server, and reports failures kindly", async () => {
        const sb = fakeSupabase();
        const a = make(sb, createProgress(memory()));
        await a.start();
        expect(await a.signIn("not an email")).toBe(false);
        expect(sb.otp).toHaveLength(0);
        expect(await a.signIn(" a@b.co ")).toBe(true);
        expect(sb.otp[0].email).toBe("a@b.co");
        const bad = make(fakeSupabase({ otpError: new Error("rate") }), createProgress(memory()));
        await bad.start();
        expect(await bad.signIn("a@b.co")).toBe(false);
        expect(bad.state.message).toMatch(/Try again/);
    });

    it("if the service cannot be loaded, the site carries on without accounts", async () => {
        const a = createAccount({ progress: createProgress(memory()), loadSupabase: async () => { throw new Error("blocked"); } });
        await a.start();
        expect(a.state.status).toBe("unavailable");
    });

    it("changes made by a restore do not trigger another sync", async () => {
        const p = createProgress(memory());
        let fired = 0;
        p.onChange(() => fired++);
        p.restore({ "x/y": { quiz: true } }, { "x/y": 1 });
        expect(fired).toBe(0);
        p.mark("x/y", "interactive");
        expect(fired).toBe(1);
    });
});
