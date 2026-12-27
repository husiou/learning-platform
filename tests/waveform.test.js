import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { config as cut } from "../src/lessons/video-cut-logic.js";
import { config as pacing } from "../src/lessons/pacing-logic.js";
import { LEVELS, envelope, kindOf, slice, wavePath } from "../src/lessons/waveform.js";

const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;

describe("waveform envelope", () => {
    it("has one value per tenth of a second, all between 0 and 1", () => {
        for (const config of [cut, pacing]) {
            const e = envelope(config.scenes, config.length);
            expect(e).toHaveLength(config.length);
            expect(e.every((v) => v >= 0 && v <= 1)).toBe(true);
        }
    });

    it("is the same every time", () => {
        expect(envelope(cut.scenes, cut.length)).toEqual(envelope(cut.scenes, cut.length));
    });

    it("shows silent scenes as quiet and speech as clearly louder, in both lessons", () => {
        for (const config of [cut, pacing]) {
            const e = envelope(config.scenes, config.length);
            const silent = config.scenes.filter((s) => kindOf(s) === "silent");
            const speech = config.scenes.filter((s) => kindOf(s) === "speech");
            expect(silent.length, config.scenes[0].label).toBeGreaterThan(0);
            for (const s of silent) expect(Math.max(...slice(e, s.start, s.end)), s.label).toBeLessThan(0.1);
            for (const s of speech) expect(mean(slice(e, s.start, s.end)), s.label).toBeGreaterThan(0.25);
        }
    });

    it("tags exactly the scenes the lessons ask the learner to remove as silent or stumbling", () => {
        for (const config of [cut, pacing]) {
            for (const rule of config.rules.filter((r) => r.kind === "remove")) {
                const scene = config.scenes.find((s) => s.start === rule.start && s.end === rule.end);
                expect(scene, rule.name).toBeDefined();
                expect(["silent", "stumble"], rule.name).toContain(kindOf(scene));
            }
            for (const rule of config.rules.filter((r) => r.kind === "keep")) {
                const scene = config.scenes.find((s) => s.start === rule.start && s.end === rule.end);
                expect(kindOf(scene), rule.name).toBe("speech");
            }
        }
    });

    it("every scene tiles the source with no gap or overlap", () => {
        for (const config of [cut, pacing]) {
            let at = 0;
            for (const s of config.scenes) { expect(s.start).toBe(at); at = s.end; }
            expect(at).toBe(config.length);
        }
    });

    it("an unknown or missing sound counts as speech", () => {
        expect(kindOf({})).toBe("speech");
        expect(kindOf({ sound: "banana" })).toBe("speech");
        expect(Object.keys(LEVELS).sort()).toEqual(["silent", "speech", "stumble"]);
    });
});

describe("wave path", () => {
    it("is empty for nothing, and a closed shape otherwise", () => {
        expect(wavePath([])).toBe("");
        expect(wavePath([0.5, 0.2])).toMatch(/^M.*Z$/);
    });

    it("stays inside the 0 to 100 box and is as wide as its columns (property)", () => {
        fc.assert(fc.property(fc.array(fc.double({ min: 0, max: 1, noNaN: true }), { minLength: 1, maxLength: 60 }), (values) => {
            const path = wavePath(values, 4);
            const ys = [...path.matchAll(/,(-?[\d.]+)/g)].map((m) => Number(m[1]));
            expect(Math.min(...ys)).toBeGreaterThanOrEqual(2);
            expect(Math.max(...ys)).toBeLessThanOrEqual(98);
            const xs = [...path.matchAll(/[ML](-?[\d.]+),/g)].map((m) => Number(m[1]));
            expect(Math.max(...xs)).toBeLessThanOrEqual(values.length * 4);
        }));
    });

    it("a louder column reaches further from the middle", () => {
        const quiet = wavePath([0.1]), loud = wavePath([0.9]);
        const top = (p) => Number(p.match(/^M0,([\d.]+)/)[1]);
        expect(top(loud)).toBeLessThan(top(quiet));
    });
});
