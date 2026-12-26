// The optional account: sign in by email link, and keep progress in step while signed in.
// Nothing here runs unless the site is configured (see supabaseConfig), and the site works the same without it.
//
// `loadSupabase()` returns a supabase-js client (loaded only when needed). `progress` is from src/progress.js.

import { createSupabaseClient } from "./supabase.js";
import { createSync } from "./sync.js";

export function createAccount({ progress, loadSupabase, delay = 3000, setTimer = setTimeout, clearTimer = clearTimeout }) {
    let state = { status: "starting", email: null, message: "" };
    const listeners = new Set();
    let supabase = null;
    let sync = null;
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

    function attach(session) {
        const user = session && session.user;
        if (!user) {
            sync = null;
            stopWatching?.();
            stopWatching = null;
            set({ status: "signed-out", email: null, message: "" });
            return;
        }
        sync = createSync({ progress, client: createSupabaseClient(supabase, user.id) });
        stopWatching?.();
        stopWatching = progress.onChange(syncSoon);
        set({ status: "signed-in", email: user.email || "" });
        syncNow();
    }

    return {
        get state() { return state; },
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
