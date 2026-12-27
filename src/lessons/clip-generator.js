// Builds a slightly different practice clip each time, from a seed, for the editing tasks.
// A spec lists the parts of the clip in order. Parts to remove get a random length inside their range; the parts
// to keep (and any free choice) share what is left, so the clip is always exactly `length` tenths long.
// Every boundary lands on a half second, so the cuts are easy to land and the rules never get unfair.
// The rules and their messages are made from the finished scenes, so they always match the clip.

import { rng } from "../sim/nn.js";

export const STEP = 5; // half a second, in tenths
export const CLIP_LENGTH = 200;

// spec: [{ label, sound, role: "remove" | "keep" | "free", min, max?, name, message(scene) }]
//   remove: length is random in [min, max]
//   keep / free: length is at least `min`; the spare time is shared out at random
// Returns the scenes and the rules (without `success`, which the caller adds).
export function buildClip(seed, spec, length = CLIP_LENGTH) {
    const rand = rng(Math.imul(seed >>> 0, 2654435761) + 97);
    const lengths = spec.map((part) => (part.role === "remove" ? part.min + STEP * Math.floor(rand() * ((part.max - part.min) / STEP + 1)) : part.min));
    const grow = spec.map((part, i) => (part.role === "remove" ? -1 : i)).filter((i) => i >= 0);
    const spare = length - lengths.reduce((a, b) => a + b, 0);
    if (spare < 0 || spare % STEP !== 0 || grow.length === 0) {
        throw new Error("clip spec does not fit");
    }
    for (let unit = 0; unit < spare / STEP; unit++) {
        lengths[grow[Math.floor(rand() * grow.length)]] += STEP;
    }
    let at = 0;
    const scenes = [];
    const rules = [];
    spec.forEach((part, i) => {
        const scene = { label: part.label, start: at, end: at + lengths[i], sound: part.sound };
        at = scene.end;
        scenes.push(scene);
        if (part.role !== "free") {
            rules.push({ kind: part.role, name: part.name, start: scene.start, end: scene.end, message: part.message(scene) });
        }
    });
    return { scenes, rules };
}

// "3" for 30 tenths, "3.5" for 35: how a time reads in a message.
export const seconds = (tenths) => String(tenths / 10);
