// Lesson comments, stored in Supabase (see supabase/schema.sql).
// The database enforces who may do what (rate limits, one vote each, no replies to replies, 3 reports hides a
// comment). This file turns its answers into plain results, and arranges comments into threads.
// `supabase` is a client from @supabase/supabase-js.

export const MAX_COMMENT = 1000;
export const PAGE = 100;
export const DELETED = "[deleted account]";

// The database's own messages (raised by its triggers, code P0001) are written for learners, so they are shown.
// Anything else becomes a plain sentence, so server details never reach the page.
export function friendlyError(error) {
    if (!error) return "";
    if (error.code === "P0001" && error.message) return error.message;
    if (error.code === "23514") return `Comments need 1 to ${MAX_COMMENT} characters.`;
    if (error.code === "23503") return "Choose a username in Edit account before commenting.";
    if (error.code === "23505") return "You already did that.";
    if (error.code === "42501") return "Sign in to do that.";
    return "Something went wrong. Try again in a minute.";
}

export function commentProblem(text) {
    const body = String(text ?? "").trim();
    if (!body) return "Write something first.";
    if (body.length > MAX_COMMENT) return `Keep it under ${MAX_COMMENT} characters (it is ${body.length}).`;
    return "";
}

// Flat rows from the database -> top-level comments with their replies.
// "top": most helpful first, ties newest first. "new": newest first. Replies read oldest to newest.
export function buildThreads(rows, order = "top") {
    const byId = new Map();
    const tops = [];
    for (const row of rows) byId.set(row.id, { ...row, replies: [] });
    for (const row of byId.values()) {
        const parent = row.parent_id ? byId.get(row.parent_id) : null;
        if (parent) parent.replies.push(row);
        else if (!row.parent_id) tops.push(row);
        // a reply whose parent is hidden or missing is left out: it makes no sense alone
    }
    const time = (c) => Date.parse(c.created_at) || 0;
    tops.sort(order === "new" ? (a, b) => time(b) - time(a) : (a, b) => b.votes - a.votes || time(b) - time(a));
    for (const t of tops) t.replies.sort((a, b) => time(a) - time(b));
    return tops;
}

// "just now", "5 minutes ago", "3 days ago", then a date. `now` is passed in so this is easy to test.
export function timeAgo(iso, now = Date.now()) {
    const then = Date.parse(iso);
    if (!Number.isFinite(then)) return "";
    const seconds = Math.max(0, Math.round((now - then) / 1000));
    const unit = (n, name) => `${n} ${name}${n === 1 ? "" : "s"} ago`;
    if (seconds < 60) return "just now";
    if (seconds < 3600) return unit(Math.floor(seconds / 60), "minute");
    if (seconds < 86400) return unit(Math.floor(seconds / 3600), "hour");
    if (seconds < 86400 * 30) return unit(Math.floor(seconds / 86400), "day");
    return new Date(then).toISOString().slice(0, 10);
}

export function createCommentStore(supabase) {
    const result = (error) => (error ? { ok: false, message: friendlyError(error) } : { ok: true, message: "" });
    return {
        // Returns { ok, rows, mine } where `mine` is the set of comment ids this learner has voted for.
        async list(lessonKey, userId) {
            try {
                const { data, error } = await supabase
                    .from("comments")
                    .select("id, user_id, parent_id, body, votes, hidden, created_at, edited_at, profiles(username)")
                    .eq("lesson_key", lessonKey)
                    .order("created_at", { ascending: false })
                    .limit(PAGE);
                if (error) return { ok: false, rows: [], mine: new Set(), message: friendlyError(error) };
                const rows = (data || []).map((r) => ({ ...r, username: (r.profiles && r.profiles.username) || DELETED }));
                let mine = new Set();
                if (userId && rows.length) {
                    const votes = await supabase.from("comment_votes").select("comment_id").in("comment_id", rows.map((r) => r.id));
                    if (!votes.error) mine = new Set((votes.data || []).map((v) => v.comment_id));
                }
                return { ok: true, rows, mine, message: "" };
            } catch (error) {
                return { ok: false, rows: [], mine: new Set(), message: "Comments are not reachable right now." };
            }
        },
        async post(lessonKey, userId, body, parentId = null) {
            const problem = commentProblem(body);
            if (problem) return { ok: false, message: problem };
            try {
                const { error } = await supabase.from("comments").insert({ lesson_key: lessonKey, user_id: userId, parent_id: parentId, body: body.trim() });
                return result(error);
            } catch (error) {
                return { ok: false, message: "Comments are not reachable right now." };
            }
        },
        async edit(id, body) {
            const problem = commentProblem(body);
            if (problem) return { ok: false, message: problem };
            try {
                const { data, error } = await supabase.from("comments").update({ body: body.trim() }).eq("id", id).select("id");
                if (!error && (!data || data.length === 0)) return { ok: false, message: "That comment can no longer be edited." };
                return result(error);
            } catch (error) {
                return { ok: false, message: "Comments are not reachable right now." };
            }
        },
        async remove(id) {
            try {
                const { error } = await supabase.from("comments").delete().eq("id", id);
                return result(error);
            } catch (error) {
                return { ok: false, message: "Comments are not reachable right now." };
            }
        },
        async vote(id, userId, on) {
            try {
                const { error } = on
                    ? await supabase.from("comment_votes").insert({ comment_id: id, user_id: userId })
                    : await supabase.from("comment_votes").delete().eq("comment_id", id).eq("user_id", userId);
                return result(error);
            } catch (error) {
                return { ok: false, message: "Comments are not reachable right now." };
            }
        },
        async report(id, userId) {
            try {
                const { error } = await supabase.from("comment_reports").insert({ comment_id: id, user_id: userId });
                if (error && error.code === "23505") return { ok: true, message: "" }; // already reported: same outcome
                return result(error);
            } catch (error) {
                return { ok: false, message: "Comments are not reachable right now." };
            }
        }
    };
}
