// Stores the saved copy of a learner's progress in Supabase (see supabase/schema.sql).
// `supabase` is a client from @supabase/supabase-js, created in the app only when the site is configured.
// The database's own row rules (not this code) are what keep one learner out of another's row.

const TABLE = "progress";

export function createSupabaseClient(supabase, userId) {
    return {
        async fetch() {
            const { data, error } = await supabase.from(TABLE).select("data, times").eq("user_id", userId).maybeSingle();
            if (error) throw new Error(error.message);
            return data ? { data: data.data || {}, times: data.times || {} } : null;
        },
        async push({ data, times }) {
            const row = { user_id: userId, data, times, updated_at: new Date().toISOString() };
            const { error } = await supabase.from(TABLE).upsert(row, { onConflict: "user_id" });
            if (error) throw new Error(error.message);
        }
    };
}

// The two public values (Project URL and anon key) come from the host's build settings.
// Both are meant to be public. Returns null, so the site stays signed-out only, unless both are set.
export function supabaseConfig(env = {}) {
    const url = (env.VITE_SUPABASE_URL || "").trim();
    const key = (env.VITE_SUPABASE_ANON_KEY || "").trim();
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || key.length < 20) return null;
    // A service_role key bypasses every rule. Refuse it, so it can never be shipped to visitors by mistake.
    if (decodeRole(key) === "service_role") return null;
    return { url, key };
}

function decodeRole(jwt) {
    try {
        const payload = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        return JSON.parse(atob(payload)).role;
    } catch (error) {
        return null;
    }
}
