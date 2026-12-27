import { describe, expect, it } from "vitest";
import { config } from "../src/lessons/recipe-logic.js";
import * as t from "../src/lessons/timeline-logic.js";
import { kindOf } from "../src/lessons/waveform.js";

describe("the recipe pacing task", () => {
    it("tiles the clip, and every rule names exactly one scene", () => {
        let at = 0;
        for (const scene of config.scenes) { expect(scene.start).toBe(at); at = scene.end; }
        expect(at).toBe(config.length);
        for (const rule of config.rules) {
            const scene = config.scenes.find((s) => s.start === rule.start && s.end === rule.end);
            expect(scene, rule.name).toBeDefined();
            expect(rule.message.length, rule.name).toBeGreaterThan(10);
            expect(kindOf(scene) === "speech", rule.name).toBe(rule.kind === "keep");
        }
    });

    it("is not already solved, and cutting nothing does not pass", () => {
        expect(t.check(t.initialClips(config.length), config).passed).toBe(false);
    });

    it("the coach can walk any learner to a passing edit, and the result is the speech only", () => {
        let clips = t.initialClips(config.length);
        for (let i = 0; i < 20; i++) {
            const step = t.nextStep(clips, config);
            if (step.type === "split") clips = t.split(clips, step.time);
            else if (step.type === "delete") clips = t.deleteClip(clips, step.clipId);
            else break;
        }
        expect(t.check(clips, config).passed).toBe(true);
        expect(t.totalLength(clips)).toBe(25 + 55 + 50); // intro, step 1, step 2
        expect(config.success(t.totalLength(clips))).toContain("13.0s");
    });

    it("cutting into a step is caught, and is a practice task that never completes the lesson", () => {
        const clips = t.trim(t.initialClips(config.length), 1, "end", 160, config.length);
        const result = t.check(clips, config);
        expect(result.passed).toBe(false);
        expect(result.messages.join(" ")).toContain("You cut into step 2");
        expect(config.extra).toBe("recipe");
    });
});
