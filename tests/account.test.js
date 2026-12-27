import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { authMessage, createAccount, passwordProblem, usernameProblem } from "../src/sync/account.js";

const memory = () => { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) }; };

function fakeSupabase({ session = null, otpError = null, authError = null, signUpSession = null, profiles = {}, takenNames = [], rpcError = null, available = true, signUpUser = null, signOutFails = false } = {}) {
    const rows = new Map();
    const names = new Map(Object.entries(profiles));
    let listener = null;
    const sb = {
        rows, otp: [], calls: [],
        auth: {
            getSession: async () => ({ data: { session } }),
            onAuthStateChange: (fn) => { listener = fn; },
            signInWithOtp: async (args) => { sb.otp.push(args); return { error: otpError }; },
            signInWithPassword: async (args) => { sb.calls.push(["signInWithPassword", args]); return { error: authError }; },
            signUp: async (args) => { sb.calls.push(["signUp", args]); return { data: { session: signUpSession, user: signUpUser }, error: authError }; },
            resetPasswordForEmail: async (email, opts) => { sb.calls.push(["reset", email, opts]); return { error: authError }; },
            updateUser: async (args, opts) => { sb.calls.push(opts ? ["updateUser", args, opts] : ["updateUser", args]); return { error: authError }; },
            signOut: async (args) => {
                sb.calls.push(["signOut", args]);
                if (signOutFails && args && args.scope === "global") throw new Error("offline");
                listener?.("SIGNED_OUT", null);
            }
        },
        rpc: async (name, args) => {
            sb.calls.push(["rpc", name, args]);
            if (name === "username_available") return { data: available, error: null };
            return { data: null, error: rpcError };
        },
        from: (table) => table === "profiles" ? ({
            select: () => ({ eq: (_c, id) => ({ maybeSingle: async () => ({ data: names.has(id) ? { username: names.get(id) } : null, error: null }) }) }),
            insert: async (row) => {
                sb.calls.push(["profileInsert", row]);
                if (takenNames.includes(row.username.toLowerCase())) return { error: { code: "23505" } };
                names.set(row.user_id, row.username); return { error: null };
            },
            update: (patch) => ({ eq: async (_c, id) => {
                sb.calls.push(["profileUpdate", patch]);
                if (takenNames.includes(patch.username.toLowerCase())) return { error: { code: "23505" } };
                names.set(id, patch.username); return { error: null };
            } })
        }) : ({
            select: () => ({ eq: (_c, id) => ({ maybeSingle: async () => ({ data: rows.get(id) ?? null, error: null }) }) }),
            upsert: async (row) => { rows.set(row.user_id, { data: row.data, times: row.times }); return { error: null }; }
        }),
        emit: (s) => listener?.("SIGNED_IN", s),
        emitEvent: (event, s) => listener?.(event, s)
    };
    return sb;
}
const user = { user: { id: "u1", email: "a@b.co", user_metadata: {} } };
const settle = () => new Promise((r) => setTimeout(r, 0));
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
            expect(sb.calls.find((c) => c[0] === "signUp")[1].options.data).toEqual({ username: "Sam Lee" });
            const signUpCall = sb.calls.find((c) => c[0] === "signUp");
            expect(signUpCall).toBeDefined();
            expect(signUpCall[1].options.emailRedirectTo).toBe(location.origin);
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

        it("a signed-in account shows the username saved in its profile", async () => {
            const a = make(fakeSupabase({ session: user, profiles: { u1: "Sam" } }), createProgress(memory()));
            await a.start();
            await settle();
            expect(a.state).toMatchObject({ username: "Sam", needsUsername: false });
        });

        it("an account with no profile asks for a username", async () => {
            const a = make(fakeSupabase({ session: user }), createProgress(memory()));
            await a.start();
            await settle();
            expect(a.state).toMatchObject({ username: "", needsUsername: true });
        });

        it("the username chosen at sign-up is claimed on first sign-in", async () => {
            const sb = fakeSupabase({ session: { user: { id: "u1", email: "a@b.co", user_metadata: { username: "Sam" } } } });
            const a = make(sb, createProgress(memory()));
            await a.start();
            await settle();
            expect(sb.calls).toContainEqual(["profileInsert", { user_id: "u1", username: "Sam" }]);
            expect(a.state).toMatchObject({ username: "Sam", needsUsername: false });
        });

        it("if the sign-up username was taken meanwhile, it says so and asks for another", async () => {
            const sb = fakeSupabase({ session: { user: { id: "u1", email: "a@b.co", user_metadata: { username: "Sam" } } }, takenNames: ["sam"] });
            const a = make(sb, createProgress(memory()));
            await a.start();
            await settle();
            expect(a.state).toMatchObject({ username: "", needsUsername: true });
            expect(a.state.usernameTaken).toBe(true);
        });

        it("saving a username creates or renames the profile, and reports a taken name", async () => {
            const sb = fakeSupabase({ session: user, takenNames: ["ben"] });
            const a = make(sb, createProgress(memory()));
            await a.start();
            await settle();
            expect(await a.setUsername("x")).toBe(false);
            expect(await a.setUsername("Ben")).toBe(false);
            expect(a.state.message).toMatch(/taken/);
            expect(await a.setUsername("  Sam   Jr ")).toBe(true);
            expect(sb.calls).toContainEqual(["profileInsert", { user_id: "u1", username: "Sam Jr" }]);
            expect(a.state).toMatchObject({ username: "Sam Jr", needsUsername: false, message: "Username saved." });
            expect(await a.setUsername("Sam Sr")).toBe(true);
            expect(sb.calls.at(-1)).toEqual(["profileUpdate", { username: "Sam Sr" }]);
        });

        it("sign-up stops early when the username is taken", async () => {
            const sb = fakeSupabase({ available: false });
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.signUp("a@b.co", "long-enough-pass", "Sam")).toBe(false);
            expect(a.state.message).toMatch(/taken/);
            expect(sb.calls.some((c) => c[0] === "signUp")).toBe(false);
        });

        it("signing out clears the username", async () => {
            const a = make(fakeSupabase({ session: user, profiles: { u1: "Sam" } }), createProgress(memory()));
            await a.start();
            await settle();
            await a.signOut();
            expect(a.state.username).toBe("");
        });
    });

    describe("changing email and deleting the account", () => {
        it("changing email validates, refuses the same address, and asks for confirmation", async () => {
            const sb = fakeSupabase({ session: user });
            const a = make(sb, createProgress(memory()));
            await a.start();
            expect(await a.changeEmail("nope")).toBe(false);
            expect(await a.changeEmail("A@B.co")).toBe(false);
            expect(a.state.message).toMatch(/already/);
            expect(sb.calls.some((c) => c[0] === "updateUser")).toBe(false);
            expect(await a.changeEmail(" new@b.co ")).toBe(true);
            expect(sb.calls.at(-1)).toEqual(["updateUser", { email: "new@b.co" }, { emailRedirectTo: "https://site.test" }]);
            expect(a.state.message).toMatch(/confirm/);
        });

        it("a failed email change shows a plain message, not the server's error", async () => {
            const a = make(fakeSupabase({ session: user, authError: { message: "SMTP exploded 10.0.0.5" } }), createProgress(memory()));
            await a.start();
            expect(await a.changeEmail("new@b.co")).toBe(false);
            expect(a.state.message).not.toMatch(/SMTP|10\.0/);
        });

        it("deleting the account signs out, keeps progress on this device, and says so", async () => {
            const sb = fakeSupabase({ session: user, profiles: { u1: "Sam" } });
            const p = createProgress(memory());
            p.mark("c/a", "quiz");
            const a = make(sb, p);
            await a.start();
            await settle();
            expect(await a.deleteAccount()).toBe(true);
            expect(sb.calls).toContainEqual(["rpc", "delete_my_account", undefined]);
            expect(a.state).toMatchObject({ status: "signed-out", username: "" });
            expect(a.state.message).toMatch(/deleted/);
            expect(p.get("c/a")).toEqual({ quiz: true });
        });

        it("if deletion fails the learner stays signed in and is told", async () => {
            const a = make(fakeSupabase({ session: user, rpcError: { message: "boom" } }), createProgress(memory()));
            await a.start();
            expect(await a.deleteAccount()).toBe(false);
            expect(a.state.status).toBe("signed-in");
            expect(a.state.message).toMatch(/Could not delete/);
        });
    });

    describe("account problems get plain, specific messages", () => {
        it("authMessage knows the common cases and hides everything else", () => {
            expect(authMessage({ code: "user_already_exists" }, "x")).toMatch(/already has an account/);
            expect(authMessage({ code: "email_exists" }, "x", { emailTaken: "mine" })).toBe("mine");
            expect(authMessage({ message: "User already registered" }, "x")).toMatch(/already has an account/);
            expect(authMessage({ code: "user_banned" }, "x")).toMatch(/suspended/);
            expect(authMessage({ code: "email_not_confirmed" }, "x")).toMatch(/Confirm your email/);
            expect(authMessage({ code: "weak_password" }, "x")).toMatch(/too easy/);
            expect(authMessage({ code: "same_password" }, "x")).toMatch(/different password/);
            expect(authMessage({ code: "reauthentication_needed" }, "x")).toMatch(/Sign in again/);
            expect(authMessage({ code: "over_email_send_rate_limit" }, "x")).toMatch(/Too many/);
            expect(authMessage({ status: 429 }, "x")).toMatch(/Too many/);
            expect(authMessage({ name: "AuthRetryableFetchError", status: 0, message: "Failed to fetch" }, "x")).toMatch(/Cannot reach the server/);
            expect(authMessage(new TypeError("Failed to fetch"), "x")).toMatch(/Cannot reach the server/);
            expect(authMessage({ message: "Invalid login credentials" }, "x")).toBe("That email and password do not match.");
            expect(authMessage({ code: "unexpected_failure", message: "pg: relation auth.users at 10.0.0.5" }, "plain")).toBe("plain");
            expect(authMessage(null, "plain")).toBe("plain");
        });

        it("sign-up tells someone whose email already has an account, however Supabase reports it", async () => {
            const a = make(fakeSupabase({ authError: { code: "user_already_exists" } }), createProgress(memory()));
            await a.start();
            expect(await a.signUp("a@b.co", "long-enough-pass", "Sam")).toBe(false);
            expect(a.state.message).toMatch(/already has an account/);
            // with email confirmation on, Supabase hides the duplicate by returning a user with no identities
            const b = make(fakeSupabase({ signUpUser: { id: "x", identities: [] } }), createProgress(memory()));
            await b.start();
            expect(await b.signUp("a@b.co", "long-enough-pass", "Sam")).toBe(false);
            expect(b.state.message).toMatch(/already has an account/);
            const c = make(fakeSupabase({ signUpUser: { id: "x", identities: [{ id: "i" }] } }), createProgress(memory()));
            await c.start();
            expect(await c.signUp("a@b.co", "long-enough-pass", "Sam")).toBe(true);
        });

        it("password sign-in explains a suspended account and too many attempts, but never says which of email or password was wrong", async () => {
            const banned = make(fakeSupabase({ authError: { code: "user_banned" } }), createProgress(memory()));
            await banned.start();
            await banned.signInWithPassword("a@b.co", "secret-pass");
            expect(banned.state.message).toMatch(/suspended/);
            const limited = make(fakeSupabase({ authError: { status: 429 } }), createProgress(memory()));
            await limited.start();
            await limited.signInWithPassword("a@b.co", "secret-pass");
            expect(limited.state.message).toMatch(/Too many/);
            const wrong = make(fakeSupabase({ authError: { code: "invalid_credentials", message: "Invalid login credentials" } }), createProgress(memory()));
            await wrong.start();
            await wrong.signInWithPassword("a@b.co", "bad");
            expect(wrong.state.message).toBe("That email and password do not match.");
        });

        it("with no internet, sign-in says so instead of blaming the password", async () => {
            for (const offline of [{ name: "AuthRetryableFetchError", status: 0, message: "Failed to fetch" }, new TypeError("Failed to fetch")]) {
                const a = make(fakeSupabase({ authError: offline }), createProgress(memory()));
                await a.start();
                await a.signInWithPassword("a@b.co", "secret-pass");
                expect(a.state.message).toMatch(/Cannot reach the server/);
                expect(a.state.message).not.toMatch(/do not match/);
            }
            const unknown = make(fakeSupabase({ authError: { code: "unexpected_failure", message: "boom" } }), createProgress(memory()));
            await unknown.start();
            await unknown.signInWithPassword("a@b.co", "secret-pass");
            expect(unknown.state.message).toBe("Could not sign in. Try again in a minute.");
        });

        it("a weak password or reusing the old one is explained when saving a password", async () => {
            const weak = make(fakeSupabase({ session: user, authError: { code: "weak_password" } }), createProgress(memory()));
            await weak.start();
            await weak.setPassword("password1");
            expect(weak.state.message).toMatch(/too easy/);
        });

        it("changing to an email another account uses says so", async () => {
            const a = make(fakeSupabase({ session: user, authError: { code: "email_exists" } }), createProgress(memory()));
            await a.start();
            await a.changeEmail("taken@b.co");
            expect(a.state.message).toBe("That email is already used by another account.");
        });
    });

    describe("sessions", () => {
        it("the password-reset link signs the person in and asks for a new password; saving one finishes the recovery", async () => {
            const sb = fakeSupabase();
            const a = make(sb, createProgress(memory()));
            await a.start();
            sb.emitEvent("PASSWORD_RECOVERY", user);
            await settle();
            expect(a.state).toMatchObject({ status: "signed-in", recovering: true });
            expect(await a.setPassword("a-brand-new-pass")).toBe(true);
            expect(a.state.recovering).toBe(false);
        });

        it("a session that ends on its own is explained, but signing out on purpose is not", async () => {
            const sb = fakeSupabase({ session: user });
            const a = make(sb, createProgress(memory()));
            await a.start();
            sb.emitEvent("SIGNED_OUT", null); // expired, or deleted or signed out on another device
            expect(a.state.status).toBe("signed-out");
            expect(a.state.message).toMatch(/signed out.*progress is safe/i);
            const b = make(fakeSupabase({ session: user }), createProgress(memory()));
            await b.start();
            await b.signOut();
            expect(b.state).toMatchObject({ status: "signed-out", message: "" });
        });

        it("signing out clears the recovery state and keeps progress on the device", async () => {
            const sb = fakeSupabase();
            const p = createProgress(memory());
            p.mark("c/a", "quiz");
            const a = make(sb, p);
            await a.start();
            sb.emitEvent("PASSWORD_RECOVERY", user);
            await a.signOut();
            expect(a.state.recovering).toBe(false);
            expect(p.get("c/a")).toEqual({ quiz: true });
        });

        it("sign out everywhere ends every session, and still signs this device out if the server cannot be reached", async () => {
            const sb = fakeSupabase({ session: user });
            const a = make(sb, createProgress(memory()));
            await a.start();
            await a.signOutEverywhere();
            expect(sb.calls).toContainEqual(["signOut", { scope: "global" }]);
            expect(a.state.status).toBe("signed-out");
            const offline = fakeSupabase({ session: user, signOutFails: true });
            const b = make(offline, createProgress(memory()));
            await b.start();
            await b.signOutEverywhere();
            expect(offline.calls).toContainEqual(["signOut", { scope: "local" }]);
            expect(b.state.status).toBe("signed-out");
        });

        it("deleting the account is not reported as an expired session", async () => {
            const a = make(fakeSupabase({ session: user }), createProgress(memory()));
            await a.start();
            await a.deleteAccount();
            expect(a.state.message).toMatch(/deleted/);
        });
    });
});
