import { describe, expect, it } from "vitest";
import VideoCutLogic from "../src/lessons/video-cut-logic.js";

describe("split", () => {
    it("cuts the clip under the playhead into two clips that cover the same footage", () => {
        const clips = VideoCutLogic.initialClips(); // one clip, source 0 to 200
        const result = VideoCutLogic.split(clips, 30); // cut at 3.0s

        expect(result).toHaveLength(2);
        expect(result[0]).toMatchObject({ start: 0, end: 30 });
        expect(result[1]).toMatchObject({ start: 30, end: 200 });
        expect(VideoCutLogic.totalLength(result)).toBe(200);
    });
});
