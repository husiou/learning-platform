import { describe, expect, it } from "vitest";
import VideoCutLogic from "../src/lessons/video-cut-logic.js";

// Builds the edit a learner would make: cut at 3s, 13s and 15s of the source.
function splitAtScenes() {
    let clips = VideoCutLogic.initialClips();
    for (const time of [30, 130, 150]) {
        clips = VideoCutLogic.split(clips, time);
    }
    return clips; // [dead air + intro...]: 0-30, 30-130, 130-150, 150-200
}

describe("split", () => {
    it("cuts the clip under the playhead into two clips that cover the same footage", () => {
        const clips = VideoCutLogic.initialClips(); // one clip, source 0 to 200
        const result = VideoCutLogic.split(clips, 30); // cut at 3.0s

        expect(result).toHaveLength(2);
        expect(result[0]).toMatchObject({ start: 0, end: 30 });
        expect(result[1]).toMatchObject({ start: 30, end: 200 });
        expect(VideoCutLogic.totalLength(result)).toBe(200);
    });

    it("does nothing at the very start, the very end, or on an existing cut", () => {
        const clips = VideoCutLogic.split(VideoCutLogic.initialClips(), 30);
        expect(VideoCutLogic.split(clips, 0)).toBe(clips);
        expect(VideoCutLogic.split(clips, 200)).toBe(clips);
        expect(VideoCutLogic.split(clips, 30)).toBe(clips);
    });

    it("gives every clip a unique id", () => {
        const ids = splitAtScenes().map((clip) => clip.id);
        expect(new Set(ids).size).toBe(ids.length);
    });
});

describe("deleteClip and layout", () => {
    it("closes the gap after a delete (ripple)", () => {
        const clips = splitAtScenes();
        const flub = clips.find((clip) => clip.start === 130);
        const result = VideoCutLogic.deleteClip(clips, flub.id);

        expect(VideoCutLogic.totalLength(result)).toBe(180);
        const slots = VideoCutLogic.layout(result);
        expect(slots[slots.length - 1]).toMatchObject({ from: 130, to: 180 });
    });
});

describe("sourceTimeAt", () => {
    it("maps timeline time back to source time after a delete", () => {
        const clips = splitAtScenes();
        const flub = clips.find((clip) => clip.start === 130);
        const result = VideoCutLogic.deleteClip(clips, flub.id);

        expect(VideoCutLogic.sourceTimeAt(result, 129)).toBe(129);
        expect(VideoCutLogic.sourceTimeAt(result, 130)).toBe(150); // jumps over the flub
        expect(VideoCutLogic.sourceTimeAt(result, 180)).toBeNull(); // past the end
    });
});

describe("check", () => {
    it("fails with a message for each rule when nothing was cut", () => {
        const result = VideoCutLogic.check(VideoCutLogic.initialClips());
        expect(result.passed).toBe(false);
        expect(result.messages).toHaveLength(2);
        expect(result.messages[0]).toMatch(/dead air/i);
        expect(result.messages[1]).toMatch(/flub/i);
    });

    it("passes when the dead air and the flub are gone and both highlights are kept", () => {
        let clips = splitAtScenes();
        clips = VideoCutLogic.deleteClip(clips, clips.find((c) => c.start === 130).id);
        clips = VideoCutLogic.deleteClip(clips, clips.find((c) => c.start === 0).id);
        expect(VideoCutLogic.check(clips)).toEqual({ passed: true, messages: [] });
    });

    it("complains when a highlight is cut into", () => {
        let clips = VideoCutLogic.split(VideoCutLogic.initialClips(), 100); // inside highlight 1
        clips = VideoCutLogic.deleteClip(clips, clips[1].id); // drops everything from 10.0s on
        const result = VideoCutLogic.check(clips);
        expect(result.messages.join(" ")).toMatch(/highlight 1/i);
        expect(result.messages.join(" ")).toMatch(/highlight 2/i);
    });

    it("allows the 0.2s tolerance on the dead air cut", () => {
        let clips = VideoCutLogic.split(VideoCutLogic.initialClips(), 28); // 0.2s of dead air left
        clips = VideoCutLogic.deleteClip(clips, clips[0].id);
        let result = VideoCutLogic.check(clips);
        expect(result.messages.join(" ")).not.toMatch(/dead air/i);

        clips = VideoCutLogic.split(VideoCutLogic.initialClips(), 27); // 0.3s left: too much
        clips = VideoCutLogic.deleteClip(clips, clips[0].id);
        result = VideoCutLogic.check(clips);
        expect(result.messages.join(" ")).toMatch(/dead air/i);
    });
});
