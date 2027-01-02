import { describe, expect, it } from "vitest";
import { diodesAndDatasheets as lesson } from "../src/courses/intro-electronics/lessons/diodes-and-datasheets.js";
import { minResistor, round, seriesCurrent } from "../src/sim/diode.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 6 lesson 1 (diodes): every number checked", () => {
    it("minimum resistor, the datasheet example and the 1k example", () => {
        expect(round(minResistor(12, 0.2))).toBe(56.5);
        expect(find("min-r").answers.map(Number)).toContain(Math.round(minResistor(12, 0.2)));
        expect(Math.round(seriesCurrent(12, 100) * 1000)).toBe(Number(find("i-100").answers[0]));
        expect(Math.round(seriesCurrent(12, 47) * 1000)).toBe(240);
        expect(seriesCurrent(12, 47)).toBeGreaterThan(0.2);
        expect(seriesCurrent(12, 100)).toBeLessThan(0.2);
        expect(round(seriesCurrent(5, 1000) * 1000)).toBe(4.3);
    });

    it("the LED resistor: exact value, next standard value up, and the actual current", () => {
        const rows = find("led-trace").rows;
        const exact = (5 - 2) / 0.01;
        expect(Number(answerOf(rows[0][1]))).toBeCloseTo(exact, 6);
        const e12 = [220, 270, 330, 390, 470];
        const next = e12.find((r) => r >= exact);
        expect(Number(answerOf(rows[1][1]))).toBe(next);
        expect(Number(answerOf(rows[2][1]))).toBe(Number((((5 - 2) / next) * 1000).toFixed(1)));
        expect(((5 - 2) / 270) * 1000).toBeGreaterThan(10);
    });
});
