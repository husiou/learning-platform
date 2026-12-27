import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { STEP, buildClip } from "../src/lessons/clip-generator.js";
import * as cut from "../src/lessons/video-cut-logic.js";
import * as pacing from "../src/lessons/pacing-logic.js";
import * as recipe from "../src/lessons/recipe-logic.js";
import * as t from "../src/lessons/timeline-logic.js";
import { envelope, kindOf } from "../src/lessons/waveform.js";

const kinds = { "video cut": cut, pacing, recipe };

// The coach's own plan, run to the end: the best possible learner. If this cannot pass, the clip is unfair.
function solve(config) {
    let clips = t.initialClips(config.length);
    for (let i = 0; i < 30; i++) {
        const step = t.nextStep(clips, config);
        if (step.type === "split") clips = t.split(clips, step.time);
        else if (step.type === "delete") clips = t.deleteClip(clips, step.clipId);
        else break;
    }
    return clips;
}

describe("seed 0 is the original clip", () => {
    it("returns exactly the fixed configuration for each task", () => {
        for (const [name, m] of Object.entries(kinds)) expect(m.generate(0), name).toBe(m.config);
    });
});

for (const [name, m] of Object.entries(kinds)) {
    describe(`random ${name} clips`, () => {
        it("are the same for the same seed, and differ between seeds", () => {
            const plain = ({ scenes, rules }) => ({ scenes, rules }); // the success message is a new function each time
            expect(plain(m.generate(7))).toEqual(plain(m.generate(7)));
            const distinct = new Set(Array.from({ length: 40 }, (_, i) => JSON.stringify(m.generate(i + 1).scenes)));
            expect(distinct.size, "clips should vary").toBeGreaterThan(8);
        });

        it("always fit exactly, on half-second boundaries, in order with no gaps (property)", () => {
            fc.assert(fc.property(fc.integer({ min: 1, max: 1_000_000 }), (seed) => {
                const { length, scenes } = m.generate(seed);
                let at = 0;
                for (const s of scenes) {
                    expect(s.start).toBe(at);
                    expect(s.start % STEP).toBe(0);
                    expect(s.end).toBeGreaterThan(s.start);
                    at = s.end;
                }
                expect(at).toBe(length);
            }), { numRuns: 500 });
        });

        it("always have rules that name a real scene, with a message that matches it (property)", () => {
            fc.assert(fc.property(fc.integer({ min: 1, max: 1_000_000 }), (seed) => {
                const { scenes, rules } = m.generate(seed);
                for (const rule of rules) {
                    const scene = scenes.find((s) => s.start === rule.start && s.end === rule.end);
                    expect(scene, rule.name).toBeDefined();
                    expect(kindOf(scene) === "speech", `${rule.name} (${rule.kind})`).toBe(rule.kind === "keep");
                    expect(rule.message.length).toBeGreaterThan(10);
                }
                // A message that gives a time must give the real one.
                for (const rule of rules.filter((r) => /source\)/.test(r.message))) {
                    expect(rule.message).toContain(`${rule.start / 10}s to ${rule.end / 10}s`);
                }
            }), { numRuns: 500 });
        });

        it("are never already solved, and the coach's plan always solves them, keeping every kept word (property)", () => {
            fc.assert(fc.property(fc.integer({ min: 1, max: 1_000_000 }), (seed) => {
                const config = m.generate(seed);
                expect(t.check(t.initialClips(config.length), config).passed).toBe(false);
                const clips = solve(config);
                expect(t.check(clips, config).passed, `seed ${seed}`).toBe(true);
                const removed = config.rules.filter((r) => r.kind === "remove").reduce((n, r) => n + (r.end - r.start), 0);
                expect(t.totalLength(clips)).toBe(config.length - removed);
                expect(config.success(t.totalLength(clips))).toContain((t.totalLength(clips) / 10).toFixed(1));
            }), { numRuns: 500 });
        });

        it("show every removable scene as quiet or broken on the waveform, and every kept scene as speech", () => {
            fc.assert(fc.property(fc.integer({ min: 1, max: 5000 }), (seed) => {
                const config = m.generate(seed);
                const wave = envelope(config.scenes, config.length);
                const mean = (a, b) => wave.slice(a, b).reduce((x, y) => x + y, 0) / (b - a);
                for (const r of config.rules) {
                    if (r.kind === "keep") expect(mean(r.start, r.end)).toBeGreaterThan(0.25);
                    else expect(mean(r.start, r.end)).toBeLessThan(0.5);
                }
            }), { numRuns: 200 });
        });
    });
}

describe("buildClip", () => {
    it("refuses a spec that cannot fit rather than making a broken clip", () => {
        const spec = [{ label: "A", sound: "silent", role: "remove", min: 300, max: 300, name: "a", message: () => "x" }, { label: "B", sound: "speech", role: "keep", min: 10, name: "b", message: () => "y" }];
        expect(() => buildClip(1, spec)).toThrow();
    });
});
