// "Tighten a recipe clip": the second pacing task, a new clip to apply the same skill to.
// Same rules as the first one (cut what the viewer does not need, keep every useful word), different footage:
// a stumble ("um...") in the middle as well as pauses, so the learner has to judge it, not repeat it.
export const config = {
    length: 200,
    extra: "recipe", // saved as a practice task, so it never decides whether the lesson is complete
    scenes: [
        { label: "Intro", start: 0, end: 25, sound: "speech" },
        { label: "Pause", start: 25, end: 45, sound: "silent" },
        { label: "Step 1", start: 45, end: 100, sound: "speech" },
        { label: "Um...", start: 100, end: 115, sound: "stumble" },
        { label: "Step 2", start: 115, end: 165, sound: "speech" },
        { label: "Pause", start: 165, end: 200, sound: "silent" }
    ],
    rules: [
        { kind: "remove", name: "the pause after the intro", start: 25, end: 45, message: "There is still a pause between the intro and step 1." },
        { kind: "remove", name: "the stumble", start: 100, end: 115, message: "The \"um...\" between the steps is still in your edit. Cut it out." },
        { kind: "remove", name: "the pause at the end", start: 165, end: 200, message: "The video still ends on three and a half seconds of silence." },
        { kind: "keep", name: "the intro", start: 0, end: 25, message: "You cut into the intro. Keep all of it." },
        { kind: "keep", name: "step 1", start: 45, end: 100, message: "You cut into step 1. Keep all of the talking." },
        { kind: "keep", name: "step 2", start: 115, end: 165, message: "You cut into step 2. Keep all of the talking." }
    ],
    success: (total) => `Tight. The two pauses and the stumble are gone and every step is whole. The clip went from 20.0s to ${(total / 10).toFixed(1)}s.`
};
