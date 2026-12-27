// The optional account: sign in by email link or password, and keep progress in step while signed in.
// Nothing here runs unless the site is configured (see supabaseConfig), and the site works the same without it.
//
// `loadSupabase()` returns a supabase-js client (loaded only when needed). `progress` is from src/progress.js.

import { createSupabaseClient } from "./supabase.js";
import { createProfileStore, isUsernameAvailable } from "./profile.js";
import { createSync } from "./sync.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD = 8;
export const MAX_PASSWORD = 72; // the most characters the password hashing used by Supabase reads

// A display name, not a login. Letters (any language), numbers, spaces and . _ ' - ; 2 to 30 characters once trimmed.
export const MIN_USERNAME = 2;
export const MAX_USERNAME = 30;
export function usernameProblem(name) {
    const text = String(name ?? "").trim();
    if (text.length < MIN_USERNAME) return `Use at least ${MIN_USERNAME} characters for your username.`;
    if (text.length > MAX_USERNAME) return `Use at most ${MAX_USERNAME} characters for your username.`;
    if (!/^[\p{L}\p{N} ._'-]+$/u.test(text)) return "Use letters, numbers, spaces, and . _ ' - only.";
    return "";
}
const cleanName = (name) => String(name ?? "").trim().replace(/\s+/g, " ");

// Returns an error message, or "" when the password is acceptable.
export function passwordProblem(password) {
    const text = String(password ?? "");
    if (text.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`;
    if (text.length > MAX_PASSWORD) return `Use at most ${MAX_PASSWORD} characters.`;
    return "";
}

export function createAccount({ progress, loadSupabase, delay = 3000, setTimer = setTimeout, clearTimer = clearTimeout }) {
    let state = { status: "starting", email: null, username: "", needsUsername: false, usernameTaken: false, userId: null, message: "" };
    const listeners = new Set();
    let supabase = null;
    let sync = null;
    let profile = null;
    let timer = null;
    let stopWatching = null;

    const set = (patch) => {
        state = { ...state, ...patch };
        for (const fn of listeners) fn(state);
    };

    async function syncNow() {
        if (!sync) return { status: "signed-out" };
        set({ message: "Syncing…" });
        const result = await sync.syncNow();
        set({ message: result.status === "synced" ? "Saved to your account" : "Offline. Your progress is safe on this device and will sync later." });
        return result;
    }

    function syncSoon() {
        if (!sync) return;
        clearTimer(timer);
        timer = setTimer(syncNow, delay); // a burst of changes becomes one sync
    }

    // Finds this learner's username. If there is none yet, but they chose one when signing up, claim it now.
    async function loadProfile(user) {
        const mine = profile;
        try {
            let name = await mine.fetch();
            if (!name) {
                const chosen = cleanName(user.user_metadata && user.user_metadata.username);
                if (chosen && !usernameProblem(chosen)) {
                    const result = await mine.save(chosen, false);
                    if (result === "ok") name = chosen;
                    else if (result === "taken") set({ usernameTaken: true });
                }
            }
            if (profile === mine) set({ username: name, needsUsername: !name });
        } catch (error) {
            // Offline or a temporary problem: leave the name blank and try again next time.
        }
    }

    function attach(session) {
        const user = session && session.user;
        if (!user) {
            sync = null;
            stopWatching?.();
            stopWatching = null;
            profile = null;
            set({ status: "signed-out", email: null, username: "", needsUsername: false, usernameTaken: false, userId: null, message: "" });
            return;
        }
        sync = createSync({ progress, client: createSupabaseClient(supabase, user.id) });
        stopWatching?.();
        stopWatching = progress.onChange(syncSoon);
        profile = createProfileStore(supabase, user.id);
        // A token refresh signs in again as the same person: keep what is already known about them.
        const same = state.userId === user.id;
        set({ status: "signed-in", email: user.email || "", userId: user.id, username: same ? state.username : "", needsUsername: same ? state.needsUsername : false });
        loadProfile(user);
        syncNow();
    }

    return {
        get state() { return state; },
        // The Supabase client once started, for features (like comments) that read the public tables.
        get client() { return supabase; },
        subscribe(fn) {
            listeners.add(fn);
            return () => listeners.delete(fn);
        },
        async start() {
            try {
                supabase = await loadSupabase();
                const { data } = await supabase.auth.getSession();
                supabase.auth.onAuthStateChange((_event, session) => attach(session));
                attach(data && data.session);
            } catch (error) {
                set({ status: "unavailable", message: "Accounts are not reachable right now." });
            }
        },
        async signIn(email) {
            const address = String(email || "").trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
                set({ message: "Enter a valid email address." });
                return false;
            }
            try {
                const { error } = await supabase.auth.signInWithOtp({ email: address, options: { emailRedirectTo: location.origin } });
                if (error) throw error;
                set({ message: "Check your email for a sign-in link." });
                return true;
            } catch (error) {
                set({ message: "Could not send the link. Try again in a minute." });
                return false;
            }
        },
        async signInWithPassword(email, password) {
            const address = String(email || "").trim();
            if (!EMAIL.test(address)) {
                set({ message: "Enter a valid email address." });
                return false;
            }
            if (!password) {
                set({ message: "Enter your password." });
                return false;
            }
            try {
                const { error } = await supabase.auth.signInWithPassword({ email: address, password });
                if (error) throw error;
                set({ message: "" });
                return true;
            } catch (error) {
                // The same wording whether the email or the password was wrong, so it does not reveal which accounts exist.
                set({ message: "That email and password do not match." });
                return false;
            }
        },
        async signUp(email, password, username) {
            const address = String(email || "").trim();
            if (!EMAIL.test(address)) {
                set({ message: "Enter a valid email address." });
                return false;
            }
            const nameProblem = usernameProblem(username);
            if (nameProblem) {
                set({ message: nameProblem });
                return false;
            }
            const problem = passwordProblem(password);
            if (problem) {
                set({ message: problem });
                return false;
            }
            if ((await isUsernameAvailable(supabase, cleanName(username))) === false) {
                set({ message: "That username is taken. Try another." });
                return false;
            }
            try {
                const { data, error } = await supabase.auth.signUp({ email: address, password, options: { emailRedirectTo: location.origin, data: { username: cleanName(username) } } });
                if (error) throw error;
                // With email confirmation on there is no session yet; the confirmation link finishes it.
                set({ message: data && data.session ? "" : "Check your email to confirm your account, then sign in." });
                return true;
            } catch (error) {
                set({ message: "Could not create the account. Try again in a minute." });
                return false;
            }
        },
        async setUsername(username) {
            const problem = usernameProblem(username);
            if (problem) {
                set({ message: problem });
                return false;
            }
            if (!profile) {
                set({ message: "Sign in first." });
                return false;
            }
            const name = cleanName(username);
            const result = await profile.save(name, Boolean(state.username));
            if (result === "taken") {
                set({ message: "That username is taken. Try another." });
                return false;
            }
            if (result !== "ok") {
                set({ message: "Could not save the username. Try again in a minute." });
                return false;
            }
            set({ username: name, needsUsername: false, usernameTaken: false, message: "Username saved." });
            return true;
        },
        async resetPassword(email) {
            const address = String(email || "").trim();
            if (!EMAIL.test(address)) {
                set({ message: "Enter your email address first." });
                return false;
            }
            try {
                const { error } = await supabase.auth.resetPasswordForEmail(address, { redirectTo: location.origin });
                if (error) throw error;
                // Same message whether or not the email has an account.
                set({ message: "If that email has an account, a reset link is on its way." });
                return true;
            } catch (error) {
                set({ message: "Could not send the link. Try again in a minute." });
                return false;
            }
        },
        async setPassword(password) {
            const problem = passwordProblem(password);
            if (problem) {
                set({ message: problem });
                return false;
            }
            try {
                const { error } = await supabase.auth.updateUser({ password });
                if (error) throw error;
                set({ message: "Password saved." });
                return true;
            } catch (error) {
                set({ message: "Could not save the password. Sign in again and retry." });
                return false;
            }
        },
        async changeEmail(email) {
            const address = String(email || "").trim();
            if (!EMAIL.test(address)) {
                set({ message: "Enter a valid email address." });
                return false;
            }
            if (address.toLowerCase() === String(state.email || "").toLowerCase()) {
                set({ message: "That is already your email." });
                return false;
            }
            try {
                const { error } = await supabase.auth.updateUser({ email: address }, { emailRedirectTo: location.origin });
                if (error) throw error;
                set({ message: "Check your inbox to confirm the change. You may need to confirm from your old address too." });
                return true;
            } catch (error) {
                set({ message: "Could not change the email. Try again in a minute." });
                return false;
            }
        },
        // Deletes the account, its username, comments and saved progress. Progress on this device is kept.
        async deleteAccount() {
            try {
                const { error } = await supabase.rpc("delete_my_account");
                if (error) throw error;
            } catch (error) {
                set({ message: "Could not delete the account. Try again in a minute." });
                return false;
            }
            clearTimer(timer);
            try {
                await supabase.auth.signOut({ scope: "local" });
            } finally {
                attach(null);
                set({ message: "Your account was deleted. Progress on this device was kept." });
            }
            return true;
        },
        async signOut() {
            clearTimer(timer);
            try {
                await supabase.auth.signOut();
            } finally {
                attach(null); // progress stays on this device
            }
        },
        syncNow,
        syncSoon
    };
}
