import { useEffect, useRef, useState } from "react";
import { createAccount } from "../sync/account.js";
import { progress } from "../progress.js";
import { supabaseConfig } from "../sync/supabase.js";

const config = supabaseConfig(import.meta.env);

// Created once, and only if the site has been given its two public Supabase values.
let account = null;
function getAccount() {
    if (!config) return null;
    if (!account) {
        account = createAccount({
            progress,
            loadSupabase: async () => {
                const { createClient } = await import("@supabase/supabase-js");
                return createClient(config.url, config.key);
            }
        });
        account.start();
        // Sync when the tab is hidden, so the latest progress is saved before the visitor leaves.
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "hidden") account.syncNow();
        });
    }
    return account;
}

// A small sign-in control in the top bar. Renders nothing when accounts are not set up.
export default function AccountMenu() {
    const acct = useRef(getAccount()).current;
    const [state, setState] = useState(acct ? acct.state : null);
    const [open, setOpen] = useState(false);
    const [email, setEmail] = useState("");

    useEffect(() => (acct ? acct.subscribe(setState) : undefined), [acct]);
    if (!acct || state.status === "starting" || state.status === "unavailable") return null;

    if (state.status === "signed-in") {
        return (
            <div className="account">
                <button type="button" className="account-btn" aria-expanded={open} onClick={() => setOpen(!open)}>Account</button>
                {open && (
                    <div className="account-panel" role="group" aria-label="Account">
                        <p>Signed in as <strong>{state.email}</strong></p>
                        <p className="account-note" role="status">{state.message}</p>
                        <button type="button" onClick={() => acct.syncNow()}>Sync now</button>
                        <button type="button" onClick={() => { acct.signOut(); setOpen(false); }}>Sign out</button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="account">
            <button type="button" className="account-btn" aria-expanded={open} onClick={() => setOpen(!open)}>Sign in</button>
            {open && (
                <form className="account-panel" onSubmit={(e) => { e.preventDefault(); acct.signIn(email); }}>
                    <label htmlFor="account-email">Save your progress across devices</label>
                    <input id="account-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                    <button type="submit">Email me a sign-in link</button>
                    <p className="account-note" role="status">{state.message}</p>
                    <p className="account-note">No password. We only store your email and your progress. Everything still works without an account.</p>
                </form>
            )}
        </div>
    );
}
