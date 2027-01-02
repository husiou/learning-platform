import { describe, expect, it } from "vitest";
import { rectifiersZenersAndSmoothing as lesson } from "../src/courses/intro-electronics/lessons/rectifiers-zeners-and-smoothing.js";
import { VF, peakOfRms, rectifiedPeak, round, shockley } from "../src/sim/diode.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Rectifiers, Zeners and smoothing lesson: every number checked", () => {
    it("rectifier peaks", () => {
        expect(Math.round(peakOfRms(12))).toBe(17);
        expect(round(rectifiedPeak(12, 1))).toBe(16.3);
        expect(round(rectifiedPeak(12, 2))).toBe(15.6);
        expect(VF * 2).toBeCloseTo(1.4, 9);
    });

    it("ripple = I / (f x C) for the values in the text, and a bridge doubles f", () => {
        expect((0.1 / (120 * 470e-6)).toFixed(2)).toBe("1.77");
        expect((0.1 / (120 * 1e-3)).toFixed(2)).toBe(find("ripple-fill").answers[0]);
        expect((0.1 / (120 * 4.7e-3)).toFixed(2)).toBe("0.18");
        expect(0.1 / (240 * 1e-3)).toBeCloseTo(0.1 / (120 * 1e-3) / 2, 12);
    });

    it("120 mV more voltage is about 100 times the current (ideal diode, n = 1)", () => {
        const ratio = shockley(0.72, 1e-12, 1) / shockley(0.6, 1e-12, 1);
        expect(ratio).toBeGreaterThan(80);
        expect(ratio).toBeLessThan(130);
        expect(Number(find("diode-exponential").answers[0])).toBe(100);
        expect(0.02585 * Math.LN10 * 1000).toBeCloseTo(59.5, 1);
    });

    it("the Zener resistor, and the Zener power with the load unplugged", () => {
        const r = (9 - 5.1) / (0.01 + 0.005);
        expect(Math.round(r)).toBe(Number(find("zener-resistor").answers[0]));
        expect(5.1 * 0.015 * 1000).toBeCloseTo(76.5, 6);
    });
});
