// Merging progress from two devices (or this device and the saved copy) without losing anything.
//
// Progress is mostly "achievements" that never go away: a passed quiz, a passed lab, a check answered
// correctly. Those merge by union, so the order and the number of merges cannot matter.
// The one thing that can shrink is the list of missed questions (a question leaves it once answered
// correctly), so that list comes from whichever side changed that lesson more recently.

const isPlainObject = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
const trueKeys = (obj) => (isPlainObject(obj) ? Object.keys(obj).filter((k) => obj[k]) : []);
const asTime = (t) => (Number.isFinite(t) && t > 0 ? t : 0);

export function mergeEntry(a = {}, b = {}, ta = 0, tb = 0) {
    a = isPlainObject(a) ? a : {};
    b = isPlainObject(b) ? b : {};
    const out = {};
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
        if (key === "checks" || key === "missed") continue;
        if (a[key] || b[key]) out[key] = true;
    }
    const checks = [...new Set([...trueKeys(a.checks), ...trueKeys(b.checks)])].sort();
    if (checks.length) out.checks = Object.fromEntries(checks.map((k) => [k, true]));
    // The newer side's missed list wins. On a tie, combine, so nothing missed is forgotten.
    const newer = asTime(ta) === asTime(tb) ? null : asTime(ta) > asTime(tb) ? a : b;
    const missedKeys = newer ? trueKeys(newer.missed) : [...new Set([...trueKeys(a.missed), ...trueKeys(b.missed)])].sort();
    if (isPlainObject(a.missed) || isPlainObject(b.missed)) out.missed = Object.fromEntries(missedKeys.map((k) => [k, true]));
    return out;
}

// local and remote look like { data: { "course/lesson": {...} }, times: { "course/lesson": ms } }.
export function mergeProgress(local = {}, remote = {}) {
    const ld = isPlainObject(local.data) ? local.data : {};
    const rd = isPlainObject(remote.data) ? remote.data : {};
    const lt = isPlainObject(local.times) ? local.times : {};
    const rt = isPlainObject(remote.times) ? remote.times : {};
    const data = {};
    const times = {};
    for (const key of [...new Set([...Object.keys(ld), ...Object.keys(rd)])].sort()) {
        data[key] = mergeEntry(ld[key], rd[key], lt[key], rt[key]);
        times[key] = Math.max(asTime(lt[key]), asTime(rt[key]));
    }
    return { data, times };
}

export const sameProgress = (a, b) => JSON.stringify(mergeProgress(a, {})) === JSON.stringify(mergeProgress(b, {}));
