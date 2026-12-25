import { describe, expect, it } from "vitest";
import { acAndResonance as lesson } from "../src/courses/intro-electronics/lessons/ac-and-resonance.js";
import { cutoff, lowpassGain, magnitude, peakOfRms, period, phaseDeg, reactanceC, reactanceL, resonance, rmsOfPeak, round } from "../src/sim/ac.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 5 lesson 4: every number checked", () => {
    it("rms-trace", () => {
        for (const row of find("rms-trace").rows) {
            expect(Number(answerOf(row[1])), `peak ${row[0]}`).toBe(round(rmsOfPeak(Number(row[0]))));
            expect(Number(answerOf(row[3])), `f ${row[2]}`).toBe(round(period(Number(row[2])) * 1000));
        }
        expect(Math.round(peakOfRms(12))).toBe(Number(find("peak-of-rms").answers[0]));
    });

    it("reactance-trace", () => {
        for (const row of find("reactance-trace").rows) {
            const f = Number(row[1]);
            const x = row[0].includes("µF") ? reactanceC(f, 1e-6) : reactanceL(f, 0.01);
            expect(Number(answerOf(row[2])), row[0] + " " + f).toBe(round(x));
        }
    });

    it("impedance and phase", () => {
        expect(Math.round(magnitude(1000, 1000))).toBe(Number(find("z-rc").answers[0]));
        expect(Math.round(phaseDeg(1000, 1000))).toBe(Number(find("phase-rc").answers[0]));
        expect(magnitude(300, 400)).toBe(500);
    });

    it("filter, cutoff and resonance", () => {
        const fc = cutoff(1000, 100e-9);
        expect(round(fc)).toBe(1591.5);
        expect(Math.round(fc)).toBe(Number(find("cutoff").answers[0]));
        for (const row of find("filter-trace").rows) {
            expect(Number(answerOf(row[1])), row[0]).toBe(round(lowpassGain(Number(row[0]), 1000, 100e-9), 3));
        }
        expect(round(lowpassGain(fc, 1000, 100e-9), 3)).toBe(0.707);
        const f0 = resonance(0.01, 1e-6);
        expect(Math.round(f0)).toBe(Number(find("f0").answers[0]));
        expect(reactanceL(f0, 0.01)).toBeCloseTo(reactanceC(f0, 1e-6), 6);
        expect(Math.round(reactanceL(f0, 0.01))).toBe(100);
    });

    it("mains: 170 V peak is about 120 V RMS, 16.7 ms at 60 Hz", () => {
        expect(round(rmsOfPeak(170))).toBe(120.2);
        expect(round(period(60) * 1000)).toBe(16.7);
    });
});
