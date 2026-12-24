import { describe, expect, it } from "vitest";
import { START, check, effectiveHum, nextStep } from "../src/lessons/audio-logic.js";

describe("audio levels", () => {
    it("starts with every problem present", () => {
        const result = check(START);
        expect(result.passed).toBe(false);
        expect(result.messages).toHaveLength(3);
    });

    it("passes a clean mix", () => {
        expect(check({ voice: 72, music: 35, hum: 45, noiseRemoval: true }).passed).toBe(true);
    });

    it("reports clipping when the voice is too loud", () => {
        const result = check({ voice: 95, music: 40, hum: 0, noiseRemoval: false });
        expect(result.messages.join(" ")).toMatch(/clipping/);
    });

    it("lets noise removal cut the hum to a tenth", () => {
        expect(effectiveHum({ hum: 100, noiseRemoval: true })).toBe(10);
        expect(check({ voice: 70, music: 30, hum: 100, noiseRemoval: true }).passed).toBe(true);
        expect(check({ voice: 70, music: 30, hum: 100, noiseRemoval: false }).passed).toBe(false);
    });

    it("complains when the music is almost silent", () => {
        const result = check({ voice: 70, music: 5, hum: 0, noiseRemoval: false });
        expect(result.messages.join(" ")).toMatch(/vanished/);
    });
});

describe("nextStep", () => {
    function apply(mix, step) {
        return { ...mix, [step.control]: step.value };
    }

    it("leads the starting mix to a passing mix, from several starting points", () => {
        const starts = [START, { voice: 99, music: 98, hum: 100, noiseRemoval: false }, { voice: 70, music: 2, hum: 30, noiseRemoval: false }];
        for (const start of starts) {
            let mix = start;
            for (let i = 0; i < 6; i++) {
                const step = nextStep(mix);
                if (step.type === "check") {
                    break;
                }
                mix = apply(mix, step);
            }
            expect(check(mix).passed, JSON.stringify(start)).toBe(true);
        }
    });

    it("fixes the voice first", () => {
        expect(nextStep(START)).toMatchObject({ type: "set", control: "voice" });
    });
});
