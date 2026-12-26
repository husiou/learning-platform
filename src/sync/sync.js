// Keeps this browser's progress and a saved copy in step. The browser stays the source of truth:
// everything works with no account and no network, and sync only ever adds to what you have.
//
// `client` is whatever stores the saved copy (see supabase.js), with two methods:
//   fetch() -> { data, times } | null     push({ data, times })
// Either may throw when offline. Sync then reports "offline" and changes nothing.

import { mergeProgress, sameProgress } from "./merge.js";

export function createSync({ progress, client }) {
    let running = null;

    async function run() {
        let remote;
        try {
            remote = await client.fetch();
        } catch (error) {
            return { status: "offline" };
        }
        const local = progress.snapshot();
        const merged = mergeProgress(local, remote || {});
        const localChanged = !sameProgress(merged, local);
        const remoteChanged = !remote || !sameProgress(merged, remote);
        if (localChanged) progress.restore(merged.data, merged.times);
        if (remoteChanged) {
            try {
                await client.push(merged);
            } catch (error) {
                return { status: "offline", pulled: localChanged };
            }
        }
        return { status: "synced", pulled: localChanged, pushed: remoteChanged };
    }

    return {
        // Several calls at once share one run, so a burst of changes cannot cause a burst of requests.
        syncNow() {
            running ??= run().finally(() => { running = null; });
            return running;
        }
    };
}
