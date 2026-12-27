// A learner's public username, stored in the profiles table (see supabase/schema.sql).
// The database enforces that each name is unique, ignoring capital letters; this file turns its answers into
// plain results the account code can use. `supabase` is a client from @supabase/supabase-js.

const TAKEN = "23505"; // Postgres "unique violation"

export function createProfileStore(supabase, userId) {
    return {
        // The saved username, or "" when this learner has not chosen one yet.
        async fetch() {
            const { data, error } = await supabase.from("profiles").select("username").eq("user_id", userId).maybeSingle();
            if (error) throw new Error(error.message);
            return (data && data.username) || "";
        },
        // Creates the profile, or renames it if it exists. Returns "ok", "taken" or "error".
        async save(username, exists) {
            const query = exists
                ? supabase.from("profiles").update({ username }).eq("user_id", userId)
                : supabase.from("profiles").insert({ user_id: userId, username });
            const { error } = await query;
            if (!error) return "ok";
            return error.code === TAKEN ? "taken" : "error";
        }
    };
}

// Asks the database whether a name is free. Returns true, false, or null when it could not be checked.
export async function isUsernameAvailable(supabase, username) {
    try {
        const { data, error } = await supabase.rpc("username_available", { name: username });
        if (error || typeof data !== "boolean") return null;
        return data;
    } catch (error) {
        return null;
    }
}
