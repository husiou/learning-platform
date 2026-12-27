import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getAccount } from "../sync/instance.js";
import { buildThreads, commentProblem, createCommentStore, MAX_COMMENT, PAGE, timeAgo } from "../sync/comments.js";

// A discussion under each lesson. Renders nothing when accounts are not set up. Nothing is requested until the
// reader opens it. Comment text is always shown as plain text, never as HTML.
export default function Comments({ lessonKey }) {
    const acct = useMemo(() => getAccount(), []);
    const [auth, setAuth] = useState(acct ? acct.state : null);
    const [open, setOpen] = useState(false);
    const [load, setLoad] = useState({ status: "idle", rows: [], mine: new Set(), total: 0, more: false, message: "" });
    const [limit, setLimit] = useState(PAGE);
    const [order, setOrder] = useState("top");
    const [draft, setDraft] = useState("");
    const [notice, setNotice] = useState("");
    const [busy, setBusy] = useState(false);
    const [slow, setSlow] = useState(false);
    const latest = useRef(0); // only the newest request may update the screen
    const section = useRef(null);

    useEffect(() => (acct ? acct.subscribe(setAuth) : undefined), [acct]);
    useEffect(() => { latest.current += 1; setOpen(false); setLoad({ status: "idle", rows: [], mine: new Set(), total: 0, more: false, message: "" }); setLimit(PAGE); setDraft(""); setNotice(""); }, [lessonKey]);

    // Comments are only requested once the reader scrolls close to them, so the page itself loads nothing extra.
    useEffect(() => {
        const node = section.current;
        if (!node || !acct || open) return undefined;
        if (typeof IntersectionObserver === "undefined") { setOpen(true); return undefined; }
        const watcher = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) setOpen(true); }, { rootMargin: "300px" });
        watcher.observe(node);
        return () => watcher.disconnect();
    }, [acct, open, lessonKey]);

    // A lost connection takes several seconds to report (failed reads are retried), so say what is happening.
    const loading = open && (load.status === "idle" || load.status === "loading");
    useEffect(() => {
        if (!loading) { setSlow(false); return undefined; }
        const timer = setTimeout(() => setSlow(true), 3000);
        return () => clearTimeout(timer);
    }, [loading]);

    const signedIn = auth && auth.status === "signed-in";
    const userId = signedIn ? auth.userId : null;
    const store = useCallback(() => (acct && acct.client ? createCommentStore(acct.client) : null), [acct]);

    const refresh = useCallback(async () => {
        const s = store();
        if (!s) { setLoad((l) => ({ ...l, status: "error", message: "Comments are not reachable right now." })); return; }
        const request = ++latest.current;
        const out = await s.list(lessonKey, userId, { order, limit });
        if (request !== latest.current) return; // a newer load has started; this answer is out of date
        setLoad((old) => out.ok
            ? { status: "ready", rows: out.rows, mine: out.mine, total: out.total, more: out.more, message: "" }
            : { ...old, status: old.rows.length ? "ready" : "error", message: out.message });
        if (!out.ok) setNotice(out.message);
    }, [store, lessonKey, userId, order, limit]);

    // Load when opened, and again if the reader signs in or out (so their votes show).
    useEffect(() => { if (open && auth && auth.status !== "starting") refresh(); }, [open, refresh, auth && auth.status === "starting"]);

    if (!acct || !auth || auth.status === "unavailable") return null;

    const threads = buildThreads(load.rows, order);
    const total = load.total;

    async function act(promise, after) {
        setBusy(true);
        const out = await promise;
        setBusy(false);
        if (!out.ok) { setNotice(out.message); return false; }
        setNotice("");
        if (after) after();
        await refresh();
        return true;
    }

    const post = (parentId, text, clear) => {
        const s = store();
        const problem = commentProblem(text);
        if (problem) { setNotice(problem); return; }
        return act(s.post(lessonKey, userId, text, parentId), clear);
    };

    const canComment = signedIn && !auth.needsUsername;

    return (
        <section className="comments" aria-labelledby="comments-title" ref={section}>
            <h2 id="comments-title">Discussion</h2>
            {!open ? (
                <p className="comments-note">Comments load as you scroll here.</p>
            ) : (
                <>
                    {load.status === "error" && !load.rows.length ? (
                        <p className="comments-note" role="alert">Comments are not available right now. <button type="button" className="comments-link" onClick={refresh}>Try again</button></p>
                    ) : (<>
                    <div className="comments-bar">
                        <label>Sort by{" "}
                            <select value={order} onChange={(e) => { setOrder(e.target.value); setLimit(PAGE); }}>
                                <option value="top">Most helpful</option>
                                <option value="new">Newest</option>
                            </select>
                        </label>
                        <span className="comments-count">{load.status === "ready" ? `${total} ${total === 1 ? "comment" : "comments"}` : ""}</span>
                    </div>

                    {canComment ? (
                        <Composer label="Add a comment" value={draft} onChange={setDraft} busy={busy} submitLabel="Post comment"
                            onSubmit={() => post(null, draft, () => setDraft(""))} />
                    ) : signedIn ? (
                        <p className="comments-note">Choose a username in Account, then Edit account, to join the discussion.</p>
                    ) : (
                        <p className="comments-note">Sign in (top right) to join the discussion. You can read without an account.</p>
                    )}

                    <p className="comments-note" role="status">{notice}</p>

                    {loading && <p className="comments-note" role="status">{slow ? "Still loading. Check your internet connection." : "Loading…"}</p>}
                    {load.status === "error" && <p className="comments-note" role="alert">{load.message} <button type="button" className="comments-link" onClick={refresh}>Try again</button></p>}
                    {load.status === "ready" && total === 0 && <p className="comments-note">No comments yet. Ask a question or share what helped.</p>}

                    <ul className="comment-list">
                        {threads.map((t) => (
                            <li key={t.id}>
                                <Comment c={t} userId={userId} canComment={canComment} signedIn={signedIn} voted={load.mine.has(t.id)} busy={busy}
                                    onVote={(on) => act(store().vote(t.id, userId, on))}
                                    onReport={() => act(store().report(t.id, userId), () => setNotice("Thanks. Enough reports hide a comment until it is reviewed."))}
                                    onDelete={() => act(store().remove(t.id))}
                                    onEdit={(text) => act(store().edit(t.id, text))}
                                    onReply={(text, clear) => post(t.id, text, clear)} />
                                {t.replies.length > 0 && (
                                    <ul className="comment-replies">
                                        {t.replies.map((r) => (
                                            <li key={r.id}>
                                                <Comment c={r} userId={userId} canComment={false} signedIn={signedIn} voted={load.mine.has(r.id)} busy={busy}
                                                    onVote={(on) => act(store().vote(r.id, userId, on))}
                                                    onReport={() => act(store().report(r.id, userId), () => setNotice("Thanks. Enough reports hide a comment until it is reviewed."))}
                                                    onDelete={() => act(store().remove(r.id))}
                                                    onEdit={(text) => act(store().edit(r.id, text))} />
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                    {load.status === "ready" && load.more && (
                        <button type="button" className="comments-more" disabled={busy} onClick={() => setLimit((n) => n + PAGE)}>Load more comments</button>
                    )}
                    </>)}
                </>
            )}
        </section>
    );
}

// The exact date and time in the reader's own time zone, for hover text.
function fullTime(iso) {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function Composer({ label, value, onChange, onSubmit, busy, submitLabel, onCancel }) {
    const id = useMemo(() => `c-${Math.random().toString(36).slice(2)}`, []);
    const left = MAX_COMMENT - value.length;
    return (
        <form className="comment-form" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
            <label htmlFor={id}>{label}</label>
            <textarea id={id} rows={3} value={value} onChange={(e) => onChange(e.target.value)} maxLength={MAX_COMMENT + 200} />
            <div className="comment-form-row">
                <span className={left < 0 ? "comments-note over" : "comments-note"}>{left} characters left</span>
                {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
                <button type="submit" aria-busy={busy} disabled={busy || !value.trim() || left < 0}>{submitLabel}</button>
            </div>
        </form>
    );
}

function Comment({ c, userId, canComment, signedIn, voted, busy, onVote, onReport, onDelete, onEdit, onReply }) {
    const [mode, setMode] = useState(null); // "reply" | "edit" | null
    const [text, setText] = useState("");
    const mine = userId && c.user_id === userId;
    const stop = () => { setMode(null); setText(""); };
    return (
        <article className="comment" aria-label={`Comment by ${c.username}`}>
            <header>
                <strong>{c.username}</strong>
                <span className="comments-note"><time dateTime={c.created_at} title={fullTime(c.created_at)}>{timeAgo(c.created_at)}</time>{c.edited_at ? <span title={`Edited ${fullTime(c.edited_at)}`}> (edited)</span> : ""}</span>
                {c.hidden && <span className="tag">Hidden for review</span>}
            </header>
            {mode === "edit" ? (
                <Composer label="Edit your comment" value={text} onChange={setText} busy={busy} submitLabel="Save"
                    onSubmit={async () => { if (await onEdit(text)) stop(); }} onCancel={stop} />
            ) : (
                <p className="comment-body">{c.body}</p>
            )}
            <div className="comment-actions">
                <button type="button" aria-pressed={voted} disabled={!signedIn || mine || busy} title={!signedIn ? "Sign in to vote" : mine ? "You cannot vote for your own comment" : "Mark as helpful"}
                    onClick={() => onVote(!voted)}>
                    {voted ? "Helpful ✓" : "Helpful"} · {c.votes}
                </button>
                {canComment && onReply && <button type="button" onClick={() => { setMode("reply"); setText(""); }}>Reply</button>}
                {mine && mode !== "edit" && !c.hidden && <button type="button" onClick={() => { setMode("edit"); setText(c.body); }}>Edit</button>}
                {mine && <button type="button" onClick={() => { if (window.confirm("Delete this comment?")) onDelete(); }}>Delete</button>}
                {signedIn && !mine && <button type="button" disabled={busy} onClick={() => { if (window.confirm("Report this comment as unhelpful or inappropriate?")) onReport(); }}>Report</button>}
            </div>
            {mode === "reply" && (
                <Composer label={`Reply to ${c.username}`} value={text} onChange={setText} busy={busy} submitLabel="Post reply"
                    onSubmit={async () => { if (await onReply(text, stop)) stop(); }} onCancel={stop} />
            )}
        </article>
    );
}
