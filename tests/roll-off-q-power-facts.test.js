import { describe, expect, it } from "vitest";
import { rollOffQAndAcPower as lesson } from "../src/courses/intro-electronics/lessons/roll-off-q-and-ac-power.js";
import { magnitude, phaseDeg, reactanceC, reactanceL, resonance } from "../src/sim/ac.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const gain = (f, fc) => 1 / Math.sqrt(1 + (f / fc) ** 2);
const db = (g) => 20 * Math.log10(g);

describe("Roll-off, Q and AC power lesson: every number checked", () => {
    it("low-pass roll-off: about -20 dB a decade past the cutoff, -3 dB at it", () => {
        expect(Math.round(db(gain(10000, 1000)))).toBe(Number(find("rolloff-db").answers[0]));
        expect(db(gain(1e5, 1000)) - db(gain(1e4, 1000))).toBeCloseTo(-20, 0);
        expect(db(gain(1000, 1000))).toBeCloseTo(-3.01, 2);
    });

    it("series RLC: f0, reactances, Q, bandwidth and the capacitor voltage", () => {
        const f0 = resonance(0.01, 1e-6);
        expect(f0).toBeCloseTo(1591.55, 2);
        expect(reactanceL(f0, 0.01)).toBeCloseTo(100, 6);
        expect(reactanceC(f0, 1e-6)).toBeCloseTo(100, 6);
        expect(100 / 10).toBe(10);
        expect(f0 / 10).toBeCloseTo(159.2, 1);
        expect(100 / 5).toBe(Number(find("q-factor").answers[0]));
        expect((1 / 10) * reactanceC(f0, 1e-6)).toBeCloseTo(10, 6);
    });

    it("AC power: a 3-4-5 circuit on 10 V RMS", () => {
        const z = magnitude(30, 40);
        const i = 10 / z;
        const p = i * i * 30;
        const s = 10 * i;
        expect([z, i, p, s]).toEqual([50, 0.2, expect.closeTo(1.2, 12), 2]);
        expect(p / s).toBeCloseTo(Number(find("power-factor").answers[0]), 12);
        expect(Math.cos((phaseDeg(30, 40) * Math.PI) / 180)).toBeCloseTo(0.6, 12);
        expect(p ** 2 + (i * i * 40) ** 2).toBeCloseTo(s ** 2, 12);
    });
});
