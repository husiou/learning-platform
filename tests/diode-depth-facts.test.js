import { describe, expect, it } from "vitest";
import { diodesAndDatasheets as lesson } from "../src/courses/intro-electronics/lessons/diodes-and-datasheets.js";
import { shockley } from "../src/sim/diode.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("diodes lesson: the added numbers", () => {
    it("120 mV more voltage is about 100 times the current (ideal diode, n = 1)", () => {
        const ratio = shockley(0.72, 1e-12, 1) / shockley(0.6, 1e-12, 1);
        expect(ratio).toBeGreaterThan(80);
        expect(ratio).toBeLessThan(130);
        expect(Number(find("diode-exponential").answers[0])).toBe(100);
        // a factor of 10 needs 25.85 mV x ln 10, about 60 mV
        expect(0.02585 * Math.LN10 * 1000).toBeCloseTo(59.5, 1);
    });

    it("the LED resistor: exact value, next standard value up, and the actual current", () => {
        const rows = find("led-trace").rows;
        const exact = (5 - 2) / 0.01;
        expect(Number(answerOf(rows[0][1]))).toBeCloseTo(exact, 6);
        const e12 = [220, 270, 330, 390, 470];
        const next = e12.find((r) => r >= exact);
        expect(Number(answerOf(rows[1][1]))).toBe(next);
        expect(Number(answerOf(rows[2][1]))).toBe(Number((((5 - 2) / next) * 1000).toFixed(1)));
        expect(((5 - 2) / 270) * 1000).toBeGreaterThan(10); // rounding down would exceed the target
    });

    it("the Zener resistor, and the Zener power with the load unplugged", () => {
        const r = (9 - 5.1) / (0.01 + 0.005);
        expect(Math.round(r)).toBe(Number(find("zener-resistor").answers[0]));
        expect(5.1 * 0.015 * 1000).toBeCloseTo(76.5, 6);
    });

    it("ripple = I / (f x C) for each capacitor, and a bridge doubles f", () => {
        for (const row of find("ripple-trace").rows) {
            const c = Number(row[0].split(" ")[0]) * 1e-6;
            expect(Number(answerOf(row[1]))).toBe(Number((0.1 / (120 * c)).toFixed(2)));
        }
        expect(0.1 / (240 * 1e-3)).toBeCloseTo(0.1 / (120 * 1e-3) / 2, 12);
    });
});
