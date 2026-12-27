// The one account for the whole site, created on first use and only if the site has been given its two
// public Supabase values. Returns null when accounts are not set up.
import { createAccount } from "./account.js";
import { progress } from "../progress.js";
import { supabaseConfig } from "./supabase.js";

const config = supabaseConfig(import.meta.env);
let account = null;

export function getAccount() {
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
