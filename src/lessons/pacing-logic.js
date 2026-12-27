// The "Tighten the pacing" lesson: a talking clip with long pauses between the points.
import * as timeline from "./timeline-logic.js";
import { buildClip, seconds } from "./clip-generator.js";

export const config = {
    length: 200,
    scenes: [
        { label: "Hook", start: 0, end: 30, sound: "speech" },
        { label: "Pause", start: 30, end: 50, sound: "silent" },
        { label: "Point 1", start: 50, end: 100, sound: "speech" },
        { label: "Pause", start: 100, end: 120, sound: "silent" },
        { label: "Point 2", start: 120, end: 170, sound: "speech" },
        { label: "Pause", start: 170, end: 200, sound: "silent" }
    ],
    rules: [
        { kind: "remove", name: "the pause after the hook", start: 30, end: 50, message: "There is still a long pause between the hook and point 1." },
        { kind: "remove", name: "the pause between the points", start: 100, end: 120, message: "There is still a long pause between point 1 and point 2." },
        { kind: "remove", name: "the pause at the end", start: 170, end: 200, message: "The video still ends on three seconds of silence." },
        { kind: "keep", name: "the hook", start: 0, end: 30, message: "You cut into the hook. Keep all of it, because it is what gets people to stay." },
        { kind: "keep", name: "point 1", start: 50, end: 100, message: "You cut into point 1. Keep all of the talking." },
        { kind: "keep", name: "point 2", start: 120, end: 170, message: "You cut into point 2. Keep all of the talking." }
    ],
    success: (total) => `Much tighter. All three pauses are gone and every word is still there. The video went from 20.0s to ${(total / 10).toFixed(1)}s.`
};

// A slightly different clip for each seed: the pauses vary, and the talking shares what is left. Seed 0 is the clip above.
const SPEC = [
    { label: "Hook", sound: "speech", role: "keep", min: 30, name: "the hook", message: () => "You cut into the hook. Keep all of it, because it is what gets people to stay." },
    { label: "Pause", sound: "silent", role: "remove", min: 15, max: 30, name: "the pause after the hook", message: () => "There is still a long pause between the hook and point 1." },
    { label: "Point 1", sound: "speech", role: "keep", min: 40, name: "point 1", message: () => "You cut into point 1. Keep all of the talking." },
    { label: "Pause", sound: "silent", role: "remove", min: 15, max: 30, name: "the pause between the points", message: () => "There is still a long pause between point 1 and point 2." },
    { label: "Point 2", sound: "speech", role: "keep", min: 40, name: "point 2", message: () => "You cut into point 2. Keep all of the talking." },
    { label: "Pause", sound: "silent", role: "remove", min: 15, max: 30, name: "the pause at the end", message: (scene) => `The video still ends on ${seconds(scene.end - scene.start)} seconds of silence.` }
];

export function generate(seed) {
    if (!seed) {
        return config;
    }
    const { scenes, rules } = buildClip(seed, SPEC);
    const removed = rules.filter((r) => r.kind === "remove").reduce((n, r) => n + (r.end - r.start), 0);
    return {
        length: config.length,
        scenes,
        rules,
        success: (total) => `Much tighter. All three pauses are gone and every word is still there. The video went from ${seconds(config.length)}s to ${(total / 10).toFixed(1)}s, ${seconds(removed)}s of nothing removed.`
    };
}

const PacingLogic = {
    SOURCE_LENGTH: config.length,
    initialClips: () => timeline.initialClips(config.length),
    check: (clips) => timeline.check(clips, config),
    nextStep: (clips) => timeline.nextStep(clips, config),
    totalLength: timeline.totalLength,
    split: timeline.split,
    deleteClip: timeline.deleteClip
};

export default PacingLogic;
