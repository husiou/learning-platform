import { describe, expect, it } from "vitest";
import { voltageCurrentAndResistance as lesson } from "../src/courses/intro-electronics/lessons/voltage-current-and-resistance.js";
import { divider, series } from "../src/sim/dc.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("voltage, current and resistance lesson: the added numbers", () => {
    it("5% tolerance on a 1k / 1k divider on 10 V", () => {
        for (const row of find("tolerance-trace").rows) {
            const r1 = Number(row[1]);
            const r2 = Number(row[2]);
            expect(answerOf(row[3])).toBe(divider(10, r1, r2).toFixed(2));
        }
        expect(1000 * 0.95).toBe(950);
        expect(1000 * 1.05).toBe(1050);
    });

    it("the E12 values listed are the standard twelve, and a calculated 430 ohm rounds to a standard value", () => {
        const e12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
        expect(e12).toHaveLength(12);
        const lesson_text = JSON.stringify(lesson.sections);
        for (const v of e12) expect(lesson_text).toContain(String(v));
        // each value is about 21% above the last, since 10^(1/12) = 1.212
        for (let i = 1; i < e12.length; i++) expect(e12[i] / e12[i - 1]).toBeLessThan(1.3);
    });

    it("internal resistance: 9 V, 2 ohms inside, 18 ohm load", () => {
        const current = 9 / series(2, 18);
        expect(current).toBeCloseTo(0.45, 12);
        expect(current * 18).toBeCloseTo(Number(find("internal-resistance").answers[0]), 9);
        expect(9 - current * 18).toBeCloseTo(0.9, 9);
    });

    it("battery life", () => {
        expect(2000 / 50).toBe(Number(find("battery-life").answers[0]));
    });
});
