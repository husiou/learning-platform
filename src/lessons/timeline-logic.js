// Generic timeline editing logic shared by the timeline lessons. No DOM.
// All times are whole tenths of a second (200 = 20.0s) to avoid floating point errors.
// A clip is { id, start, end } where start/end are positions in the SOURCE footage.
// Clips sit back to back on the timeline, so deleting one closes the gap (ripple).
//
// A lesson config is:
//   { length, scenes: [{ label, start, end }],
//     rules: [{ kind: "remove" | "keep", name, start, end, message }],
//     success: (totalTenths) => text }

export const TOLERANCE = 2;

export function initialClips(length) {
    return [{ id: 1, start: 0, end: length }];
}

function nextId(clips) {
    return clips.reduce((max, clip) => Math.max(max, clip.id), 0) + 1;
}

export function totalLength(clips) {
    return clips.reduce((sum, clip) => sum + (clip.end - clip.start), 0);
}

// Where each clip sits on the timeline: [{ clip, from, to }].
export function layout(clips) {
    let position = 0;
    return clips.map((clip) => {
        const from = position;
        position += clip.end - clip.start;
        return { clip, from, to: position };
    });
}

// The source position shown at timeline `time`, or null past the end.
export function sourceTimeAt(clips, time) {
    const hit = layout(clips).find((slot) => time >= slot.from && time < slot.to);
    return hit ? hit.clip.start + (time - hit.from) : null;
}

// Cuts the clip under `time` (timeline tenths) in two. Returns a new array;
// returns the same array if `time` is not strictly inside a clip.
export function split(clips, time) {
    const hit = layout(clips).find((slot) => time > slot.from && time < slot.to);
    if (!hit) {
        return clips;
    }
    const sourceCut = hit.clip.start + (time - hit.from);
    const id = nextId(clips);
    const result = [];
    for (const clip of clips) {
        if (clip.id === hit.clip.id) {
            result.push({ id: clip.id, start: clip.start, end: sourceCut });
            result.push({ id, start: sourceCut, end: clip.end });
        } else {
            result.push(clip);
        }
    }
    return result;
}

export function deleteClip(clips, id) {
    return clips.filter((clip) => clip.id !== id);
}

// How many tenths of the source range are covered by kept clips.
export function keptWithin(clips, range) {
    return clips.reduce((sum, clip) => {
        const overlap = Math.min(clip.end, range.end) - Math.max(clip.start, range.start);
        return sum + Math.max(0, overlap);
    }, 0);
}

function isBroken(clips, rule) {
    const kept = keptWithin(clips, rule);
    return rule.kind === "remove" ? kept > TOLERANCE : rule.end - rule.start - kept > TOLERANCE;
}

// Returns { passed, messages }. Each failing rule adds its own message.
export function check(clips, config) {
    const messages = config.rules.filter((rule) => isBroken(clips, rule)).map((rule) => rule.message);
    return { passed: messages.length === 0, messages };
}

// What the learner should do next, used by the coach:
//   { type: "undo", name }              they cut into something to keep
//   { type: "split", time, name }       cut here (timeline tenths) to separate `name`
//   { type: "delete", clipId, name }    this clip is only `name`
//   { type: "check" }                   everything is right
export function nextStep(clips, config) {
    for (const rule of config.rules) {
        if (rule.kind === "keep" && isBroken(clips, rule)) {
            return { type: "undo", name: rule.name };
        }
    }
    for (const rule of config.rules) {
        if (rule.kind !== "remove" || !isBroken(clips, rule)) {
            continue;
        }
        for (const slot of layout(clips)) {
            const clip = slot.clip;
            if (Math.min(clip.end, rule.end) - Math.max(clip.start, rule.start) <= 0) {
                continue;
            }
            if (clip.start < rule.start) {
                return { type: "split", time: slot.from + (rule.start - clip.start), name: rule.name };
            }
            if (clip.end > rule.end) {
                return { type: "split", time: slot.from + (rule.end - clip.start), name: rule.name };
            }
            return { type: "delete", clipId: clip.id, name: rule.name };
        }
    }
    return { type: "check" };
}

// ---- Trimming: drag a clip's edge to shorten it, or to win back footage you trimmed off ----

export const MIN_CLIP = 1; // a clip can never be shorter than one tenth of a second
export const SNAP = 3; // an edge within this many tenths of a snap target jumps onto it

// How far a clip's edges can move in the source: the footage not already used by another clip.
// { min, max } where the start can go no earlier than `min` and the end no later than `max`.
export function trimBounds(clips, id, length) {
    const clip = clips.find((c) => c.id === id);
    if (!clip) {
        return { min: 0, max: length };
    }
    let min = 0;
    let max = length;
    for (const other of clips) {
        if (other.id === id) continue;
        if (other.end <= clip.start) min = Math.max(min, other.end);
        if (other.start >= clip.end) max = Math.min(max, other.start);
    }
    return { min, max };
}

// The value in `targets` within `tolerance` of `value`, else `value` itself (nearest wins).
export function snapTo(value, targets, tolerance = SNAP) {
    let best = value;
    let bestGap = tolerance + 1;
    for (const target of targets) {
        const gap = Math.abs(target - value);
        if (gap <= tolerance && gap < bestGap) {
            best = target;
            bestGap = gap;
        }
    }
    return best;
}

// Moves one edge of a clip to `source` (a source time in tenths), kept inside the footage that is free.
// Returns a new array, or the same array if nothing changed. Later clips shift up or down by themselves,
// because clips sit back to back.
export function trim(clips, id, edge, source, length) {
    const clip = clips.find((c) => c.id === id);
    if (!clip) {
        return clips;
    }
    const { min, max } = trimBounds(clips, id, length);
    const next = edge === "start"
        ? { ...clip, start: Math.max(min, Math.min(source, clip.end - MIN_CLIP)) }
        : { ...clip, end: Math.min(max, Math.max(source, clip.start + MIN_CLIP)) };
    if (next.start === clip.start && next.end === clip.end) {
        return clips;
    }
    return clips.map((c) => (c.id === id ? next : c));
}
