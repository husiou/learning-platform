// The "Make a basic cut" lesson: its scenes, rules and messages, on top of the generic timeline logic.
import * as timeline from "./timeline-logic.js";

export const config = {
    length: 200,
    scenes: [
        { label: "Dead air", start: 0, end: 30, sound: "silent" },
        { label: "Intro", start: 30, end: 70, sound: "speech" },
        { label: "Highlight 1", start: 70, end: 130, sound: "speech" },
        { label: "Flub", start: 130, end: 150, sound: "stumble" },
        { label: "Highlight 2", start: 150, end: 200, sound: "speech" }
    ],
    rules: [
        { kind: "remove", name: "dead air", start: 0, end: 30, message: "There is still dead air at the start. Cut away the silent first 3 seconds." },
        { kind: "remove", name: "flub", start: 130, end: 150, message: "The flub (13s to 15s of the source) is still in your edit. Cut it out." },
        { kind: "keep", name: "Highlight 1", start: 70, end: 130, message: "You cut into highlight 1. Keep all of it." },
        { kind: "keep", name: "Highlight 2", start: 150, end: 200, message: "You cut into highlight 2. Keep all of it." }
    ],
    success: (total) => `Clean cut. The dead air and the flub are gone, both highlights are whole, and the edit runs ${(total / 10).toFixed(1)}s.`
};

const VideoCutLogic = {
    SOURCE_LENGTH: config.length,
    TOLERANCE: timeline.TOLERANCE,
    SCENES: config.scenes,
    initialClips: () => timeline.initialClips(config.length),
    totalLength: timeline.totalLength,
    layout: timeline.layout,
    sourceTimeAt: timeline.sourceTimeAt,
    split: timeline.split,
    deleteClip: timeline.deleteClip,
    check: (clips) => timeline.check(clips, config),
    nextStep: (clips) => timeline.nextStep(clips, config)
};

export default VideoCutLogic;
