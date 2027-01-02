import { describe, expect, it } from "vitest";
import { acAndResonance as lesson } from "../src/courses/intro-electronics/lessons/ac-and-resonance.js";
import { cutoff, lowpassGain, magnitude, peakOfRms, period, reactanceC, reactanceL, resonance, rmsOfPeak, round } from "../src/sim/ac.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Unit 5 lesson 6 (AC and resonance): every number checked", () => {
    it("rms and the mains example", () => {
        expect(Math.round(peakOfRms(12))).toBe(Number(find("peak-of-rms").answers[0]));
        expect(round(rmsOfPeak(170))).toBe(120.2);
        expect(round(period(60) * 1000)).toBe(16.7);
    });

    it("impedance", () => {
        expect(Math.round(magnitude(1000, 1000))).toBe(Number(find("z-rc").answers[0]));
        expect(magnitude(300, 400)).toBe(500);
    });

    it("filter, cutoff and resonance, and the make and quiz numbers", () => {
        const fc = cutoff(1000, 100e-9);
        expect(Math.round(fc)).toBe(Number(find("cutoff").answers[0]));
        expect(round(lowpassGain(fc, 1000, 100e-9), 3)).toBe(0.707);
        expect(Math.round(cutoff(1000, 1e-6))).toBe(159);
        const f0 = resonance(0.01, 1e-6);
        expect(reactanceL(f0, 0.01)).toBeCloseTo(reactanceC(f0, 1e-6), 6);
        expect(Math.round(f0)).toBe(1592);
        expect(round(peakOfRms(12), 0)).toBe(17);
    });
});
