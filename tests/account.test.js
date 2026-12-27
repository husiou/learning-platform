import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { createAccount, passwordProblem, usernameProblem } from "../src/sync/account.js";

const memory = () => { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) }; };

function fakeSupabase({ session = null, otpError = null, authError = null, signUpSession = null } = {}) {
    const rows = new Map();
    let listener = null;
    const sb = {
        rows, otp: [], calls: [],
        auth: {
            getSession: async () => ({ data: { session } }),
            onAuthStateChange: (fn) => { listener = fn; },
            signInWithOtp: async (args) => { sb.otp.push(args); return { error: otpError }; },
            signInWithPassword: async (args) => { sb.calls.push(["signInWithPassword", args]); return { error: authError }; },
            signUp: async (args) => { sb.calls.push(["signUp", args]); return { data: { session: signUpSession }, error: authError }; },
            resetPasswordForEmail: async (email, opts) => { sb.calls.push(["reset", email, opts]); return { error: authError }; },
            updateUser: async (args) => { sb.calls.push(["updateUser", args]); return { error: authError }; },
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
const user = { user: { id: "u1", email: "a@b.co", user_metadata: { username: "Sam" } } };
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

    describe("passwords", () => {
        it("accepts 8 to 72 characters and explains anything else", () => {
            expect(passwordProblem("12345678")).toBe("");
            expect(passwordProblem("a".repeat(72))).toBe("");
            expect(passwordProblem("short")).toMatch(/at least 8/);
            expect(passwordProblem("a".repeat(73))).toMatch(/at most 72/);
            expect(passwordProblem(undefined)).toMatch(/at least 8/);
        });

        it("signs in with an email and password, and rejects a bad email or an empty password before calling the server", async () => {
            const sb = fakeSupabase();
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.signInWithPassword("nope", "x")).toBe(false);
            expect(await a.signInWithPassword("a@b.co", "")).toBe(false);
            expect(sb.calls).toHaveLength(0);
            expect(await a.signInWithPassword("  a@b.co ", "secret-pass")).toBe(true);
            expect(sb.calls[0]).toEqual(["signInWithPassword", { email: "a@b.co", password: "secret-pass" }]);
        });

        it("a wrong password gives one wording that does not say which part was wrong", async () => {
            const a = make(fakeSupabase({ authError: new Error("Invalid login credentials") }), createProgress(memory()));
            await a.start();
            expect(await a.signInWithPassword("a@b.co", "wrong-pass")).toBe(false);
            expect(a.state.message).toBe("That email and password do not match.");
            expect(a.state.message).not.toMatch(/Invalid login/);
        });

        it("creating an account checks the password first, then asks the person to confirm by email", async () => {
            const sb = fakeSupabase();
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.signUp("a@b.co", "short", "Sam")).toBe(false);
            expect(sb.calls).toHaveLength(0);
            expect(await a.signUp("a@b.co", "long-enough-pass", "  Sam   Lee ")).toBe(true);
            expect(sb.calls[0][1].options.data).toEqual({ username: "Sam Lee" });
            expect(sb.calls[0][0]).toBe("signUp");
            expect(sb.calls[0][1].options.emailRedirectTo).toBe(location.origin);
            expect(a.state.message).toMatch(/confirm/);
        });

        it("when the server signs the new account in straight away, no confirmation message is shown", async () => {
            const a = make(fakeSupabase({ signUpSession: user }), createProgress(memory()));
            await a.start();
            await a.signUp("a@b.co", "long-enough-pass", "Sam");
            expect(a.state.message).toBe("");
        });

        it("a reset request gives the same message whether or not the email has an account", async () => {
            const sb = fakeSupabase();
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.resetPassword("bad")).toBe(false);
            expect(await a.resetPassword("a@b.co")).toBe(true);
            expect(sb.calls[0]).toEqual(["reset", "a@b.co", { redirectTo: location.origin }]);
            expect(a.state.message).toMatch(/If that email has an account/);
        });

        it("setting a password checks its length, then saves it", async () => {
            const sb = fakeSupabase({ session: user });
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.setPassword("short")).toBe(false);
            expect(sb.calls).toHaveLength(0);
            expect(await a.setPassword("a-good-password")).toBe(true);
            expect(sb.calls[0]).toEqual(["updateUser", { password: "a-good-password" }]);
            expect(a.state.message).toBe("Password saved.");
        });

        it("a server failure never leaks the raw error text", async () => {
            const a = make(fakeSupabase({ authError: new Error("db password=hunter2") }), createProgress(memory()));
            await a.start();
            await a.signUp("a@b.co", "long-enough-pass", "Sam");
            await a.setPassword("long-enough-pass");
            expect(a.state.message).not.toMatch(/hunter2/);
        });
    });

    describe("usernames", () => {
        it("accepts 2 to 30 sensible characters and explains anything else", () => {
            for (const ok of ["Sam", "Jo", "Mary-Ann O'Neil", "x_y.z 9", "Zoë", "李雷", "a".repeat(30)]) expect(usernameProblem(ok)).toBe("");
            expect(usernameProblem("a")).toMatch(/at least 2/);
            expect(usernameProblem("   ")).toMatch(/at least 2/);
            expect(usernameProblem("a".repeat(31))).toMatch(/at most 30/);
            for (const bad of ["<script>", "a@b", "emoji 😀", "tab\there"]) expect(usernameProblem(bad)).toMatch(/only/);
            expect(usernameProblem(undefined)).toMatch(/at least 2/);
        });

        it("signing up without a valid username never reaches the server", async () => {
            const sb = fakeSupabase();
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.signUp("a@b.co", "long-enough-pass", "")).toBe(false);
            expect(await a.signUp("a@b.co", "long-enough-pass", "<b>")).toBe(false);
            expect(sb.calls).toHaveLength(0);
        });

        it("a signed-in account shows its username, and saving a new one updates it", async () => {
            const sb = fakeSupabase({ session: user });
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(a.state.username).toBe("Sam");
            expect(await a.setUsername("x")).toBe(false);
            expect(await a.setUsername("  Sam   Jr ")).toBe(true);
            expect(sb.calls.at(-1)).toEqual(["updateUser", { data: { username: "Sam Jr" } }]);
            expect(a.state).toMatchObject({ username: "Sam Jr", message: "Username saved." });
        });

        it("signing out clears the username", async () => {
            const a = make(fakeSupabase({ session: user }), createProgress(memory()));
            await a.start();
            await a.signOut();
            expect(a.state.username).toBe("");
        });
    });
});
