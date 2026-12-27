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
// Modes: "signin" (email and password), "signup" (create an account), "link" (email me a sign-in link).
export default function AccountMenu() {
    const acct = useRef(getAccount()).current;
    const [state, setState] = useState(acct ? acct.state : null);
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState("signin");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [newName, setNewName] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [confirmDelete, setConfirmDelete] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);

    useEffect(() => (acct ? acct.subscribe(setState) : undefined), [acct]);
    if (!acct || state.status === "starting" || state.status === "unavailable") return null;

    const showToggle = (
        <label className="account-check">
            <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password
        </label>
    );

    if (state.status === "signed-in") {
        return (
            <div className="account">
                <button type="button" className="account-btn" aria-expanded={open} onClick={() => setOpen(!open)}>Account</button>
                {open && (
                    <div className="account-panel" role="group" aria-label="Account">
                        <p>Signed in as <strong>{state.username || state.email}</strong></p>
                        {state.username && <p className="account-note">{state.email}</p>}
                        {state.needsUsername && <p className="account-note">{state.usernameTaken ? "The username you chose was taken. " : ""}Pick a username in Edit account so you can comment.</p>}
                        <p className="account-note" role="status">{state.message}</p>
                        <button type="button" onClick={() => acct.syncNow()}>Sync now</button>
                        <details className="account-edit">
                            <summary>Edit account</summary>
                            <form className="account-sub" onSubmit={async (e) => { e.preventDefault(); if (await acct.setUsername(newName)) setNewName(""); }}>
                                <label htmlFor="account-new-username">{state.username ? "Change your username" : "Add a username"}</label>
                                <input id="account-new-username" type="text" autoComplete="nickname" minLength={2} maxLength={30} required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder={state.username || "2 to 30 characters"} />
                                <button type="submit">Save username</button>
                            </form>
                            <form className="account-sub" onSubmit={async (e) => { e.preventDefault(); if (await acct.changeEmail(newEmail)) setNewEmail(""); }}>
                                <label htmlFor="account-new-email">Change your email</label>
                                <input id="account-new-email" type="email" autoComplete="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder={state.email} />
                                <button type="submit">Save email</button>
                            </form>
                            <form className="account-sub" onSubmit={async (e) => { e.preventDefault(); if (await acct.setPassword(password)) setPassword(""); }}>
                                <label htmlFor="account-new-password">Set or change your password</label>
                                <input id="account-new-password" type={show ? "text" : "password"} autoComplete="new-password" minLength={8} maxLength={72} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" />
                                {showToggle}
                                <button type="submit">Save password</button>
                            </form>
                            <form className="account-sub account-danger" onSubmit={async (e) => { e.preventDefault(); if (await acct.deleteAccount()) { setConfirmDelete(""); setOpen(true); } }}>
                                <label htmlFor="account-delete">Delete your account</label>
                                <p className="account-note">This permanently deletes your account, username, comments and saved progress. Progress on this device stays. Type <strong>delete</strong> to confirm.</p>
                                <input id="account-delete" type="text" autoComplete="off" value={confirmDelete} onChange={(e) => setConfirmDelete(e.target.value)} />
                                <button type="submit" disabled={confirmDelete.trim().toLowerCase() !== "delete"}>Delete my account</button>
                            </form>
                        </details>
                        <button type="button" onClick={() => { acct.signOut(); setOpen(false); setPassword(""); setNewName(""); setNewEmail(""); setConfirmDelete(""); }}>Sign out</button>
                    </div>
                )}
            </div>
        );
    }

    const heading = mode === "signup" ? "Create an account" : mode === "link" ? "Get a sign-in link" : "Sign in";
    const switchTo = (next) => { setMode(next); setPassword(""); };
    const submit = (e) => {
        e.preventDefault();
        if (mode === "link") acct.signIn(email);
        else if (mode === "signup") acct.signUp(email, password, username);
        else acct.signInWithPassword(email, password);
    };

    return (
        <div className="account">
            <button type="button" className="account-btn" aria-expanded={open} onClick={() => setOpen(!open)}>Sign in</button>
            {open && (
                <form className="account-panel" onSubmit={submit}>
                    <p className="account-title">{heading}</p>
                    {mode === "signup" && (
                        <>
                            <label htmlFor="account-username">Choose a username</label>
                            <input id="account-username" type="text" autoComplete="nickname" required minLength={2} maxLength={30} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="2 to 30 characters" />
                        </>
                    )}
                    <label htmlFor="account-email">{mode === "signup" ? "Email" : "Save your progress across devices"}</label>
                    <input id="account-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                    {mode !== "link" && (
                        <>
                            <label htmlFor="account-password">Password</label>
                            <input id="account-password" type={show ? "text" : "password"} autoComplete={mode === "signup" ? "new-password" : "current-password"} required minLength={mode === "signup" ? 8 : undefined} maxLength={72} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === "signup" ? "At least 8 characters" : ""} />
                            {showToggle}
                        </>
                    )}
                    <button type="submit">{mode === "signup" ? "Create account" : mode === "link" ? "Email me a sign-in link" : "Sign in"}</button>
                    <p className="account-note" role="status">{state.message}</p>
                    <div className="account-links">
                        {mode !== "signin" && <button type="button" className="account-link" onClick={() => switchTo("signin")}>Sign in with a password</button>}
                        {mode !== "signup" && <button type="button" className="account-link" onClick={() => switchTo("signup")}>Create an account</button>}
                        {mode !== "link" && <button type="button" className="account-link" onClick={() => switchTo("link")}>Email me a link instead</button>}
                        {mode === "signin" && <button type="button" className="account-link" onClick={() => acct.resetPassword(email)}>Forgot password?</button>}
                    </div>
                    <p className="account-note">We only store your email and your progress. Everything still works without an account.</p>
                </form>
            )}
        </div>
    );
}
