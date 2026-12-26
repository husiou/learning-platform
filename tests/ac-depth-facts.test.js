import { describe, expect, it } from "vitest";
import { acAndResonance as lesson } from "../src/courses/intro-electronics/lessons/ac-and-resonance.js";
import { magnitude, phaseDeg, reactanceC, reactanceL, resonance } from "../src/sim/ac.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const gain = (f, fc) => 1 / Math.sqrt(1 + (f / fc) ** 2);
const db = (g) => 20 * Math.log10(g);

describe("AC lesson: the added numbers", () => {
    it("low-pass roll-off at 500 Hz, 2 kHz and 10 kHz for fc = 1 kHz", () => {
        const freqs = [500, 2000, 10000];
        find("rolloff-trace").rows.forEach((row, i) => {
            expect(Number(row[1])).toBeCloseTo(gain(freqs[i], 1000), 3);
            expect(answerOf(row[2])).toBe(db(gain(freqs[i], 1000)).toFixed(1));
        });
        // 20 dB per decade far from the cutoff
        expect(db(gain(1e5, 1000)) - db(gain(1e4, 1000))).toBeCloseTo(-20, 0);
        expect(db(gain(1000, 1000))).toBeCloseTo(-3.01, 2);
    });

    it("series RLC: f0, reactances, Q, bandwidth and the capacitor voltage", () => {
        const f0 = resonance(0.01, 1e-6);
        expect(f0).toBeCloseTo(1591.55, 2);
        expect(reactanceL(f0, 0.01)).toBeCloseTo(100, 6);
        expect(reactanceC(f0, 1e-6)).toBeCloseTo(100, 6);
        const q = 100 / 10;
        expect(q).toBe(10);
        expect(f0 / q).toBeCloseTo(159.2, 1);
        expect(Math.round(1592 / 10)).toBe(Number(find("bandwidth").answers[0]));
        expect(100 / 5).toBe(Number(find("q-factor").answers[0]));
        const i = 1 / 10; // at resonance the 1 V is all across the 10 ohm resistance
        expect(i * reactanceC(f0, 1e-6)).toBeCloseTo(10, 6);
    });

    it("AC power: a 3-4-5 circuit on 10 V RMS", () => {
        const z = magnitude(30, 40);
        const i = 10 / z;
        const p = i * i * 30;
        const s = 10 * i;
        expect(z).toBe(50);
        const [, current, real, apparent] = find("power-trace").rows.map((r) => answerOf(r[1]));
        expect([Number(current), Number(real), Number(apparent)]).toEqual([i, p, s].map((x) => Number(x.toFixed(2))));
        expect(p / s).toBeCloseTo(Number(find("power-factor").answers[0]), 12);
        expect(Math.cos((phaseDeg(30, 40) * Math.PI) / 180)).toBeCloseTo(0.6, 12);
        const q = i * i * 40;
        expect(q).toBeCloseTo(1.6, 12);
        expect(p ** 2 + q ** 2).toBeCloseTo(s ** 2, 12); // S squared = P squared + Q squared
    });
});
