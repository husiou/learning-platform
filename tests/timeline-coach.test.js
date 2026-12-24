import { describe, expect, it } from "vitest";
import * as timeline from "../src/lessons/timeline-logic.js";
import { config as videoCut } from "../src/lessons/video-cut-logic.js";
import { config as pacing } from "../src/lessons/pacing-logic.js";

// Follows the planner's advice until it says "check", like a learner who always takes the hint.
function followHints(config, clips) {
    const steps = [];
    for (let i = 0; i < 20; i++) {
        const step = timeline.nextStep(clips, config);
        steps.push(step.type);
        if (step.type === "split") {
            clips = timeline.split(clips, step.time);
        } else if (step.type === "delete") {
            clips = timeline.deleteClip(clips, step.clipId);
        } else {
            return { clips, steps };
        }
    }
    throw new Error("planner did not finish");
}

describe("nextStep", () => {
    it("leads the video cut lesson from an untouched clip to a passing edit", () => {
        const { clips, steps } = followHints(videoCut, timeline.initialClips(videoCut.length));
        expect(steps.at(-1)).toBe("check");
        expect(timeline.check(clips, videoCut).passed).toBe(true);
        expect(steps).toContain("split");
        expect(steps).toContain("delete");
    });

    it("leads the pacing lesson to a passing edit with the pauses removed", () => {
        const { clips } = followHints(pacing, timeline.initialClips(pacing.length));
        expect(timeline.check(clips, pacing).passed).toBe(true);
        expect(timeline.totalLength(clips)).toBe(130); // 20.0s minus 2.0s + 2.0s + 3.0s of pauses
    });

    it("suggests the first split at the end of the dead air", () => {
        const step = timeline.nextStep(timeline.initialClips(videoCut.length), videoCut);
        expect(step).toEqual({ type: "split", time: 30, name: "dead air" });
    });

    it("tells the learner to undo after cutting into a highlight", () => {
        let clips = timeline.split(timeline.initialClips(videoCut.length), 100);
        clips = timeline.deleteClip(clips, clips[1].id);
        expect(timeline.nextStep(clips, videoCut).type).toBe("undo");
    });

    it("says check when the edit already passes", () => {
        const { clips } = followHints(videoCut, timeline.initialClips(videoCut.length));
        expect(timeline.nextStep(clips, videoCut)).toEqual({ type: "check" });
    });

    it("works from a messy starting point (an extra split inside the flub)", () => {
        let clips = timeline.split(timeline.initialClips(videoCut.length), 140);
        const { clips: finished } = followHints(videoCut, clips);
        expect(timeline.check(finished, videoCut).passed).toBe(true);
    });
});
