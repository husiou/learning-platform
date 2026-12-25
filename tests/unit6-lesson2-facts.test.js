import { describe, expect, it } from "vitest";
import { transistorSwitches as lesson } from "../src/courses/intro-electronics/lessons/transistor-switches.js";
import { baseCurrent, baseResistor, loadCurrent, partlyOn, power, round } from "../src/sim/bjt.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 6 lesson 2: every number checked", () => {
    it("rb-trace", () => {
        for (const row of find("rb-trace").rows) {
            const ib = baseCurrent(Number(row[0]) / 1000, 10);
            expect(Number(answerOf(row[1])), row[0]).toBe(round(ib * 1000, 0));
            expect(Number(answerOf(row[2])), row[0]).toBe(Math.round(baseResistor(5, ib)));
        }
        expect(baseCurrent(0.1, 10) * 1000).toBeCloseTo(Number(find("ib-100").answers[0]), 9);
        expect(Math.round(baseResistor(3.3, 0.01))).toBe(Number(find("rb-33").answers[0]));
    });

    it("standard value choice: 390 gives more base current, 470 gives less", () => {
        expect(round((5 - 0.7) / 390 * 1000)).toBe(11);
        expect(round((5 - 0.7) / 470 * 1000)).toBe(9.1);
        expect((5 - 0.7) / 390).toBeGreaterThan(0.01);
        expect((5 - 0.7) / 470).toBeLessThan(0.01);
    });

    it("switch-power", () => {
        const on = loadCurrent(12, 120);
        const rows = find("switch-power").rows;
        expect(Number(answerOf(rows[0][2]))).toBe(round(on * 1000));
        expect(Number(answerOf(rows[0][3]))).toBe(round(power(0.2, on) * 1000));
        const half = partlyOn(12, 120, 6);
        expect(Number(answerOf(rows[1][2]))).toBe(round(half.ic * 1000));
        expect(Number(answerOf(rows[1][3]))).toBe(Math.round(half.watts * 1000));
        expect(Math.round(on * 1000)).toBe(Number(find("lamp-current").answers[0]));
        expect(half.watts / power(0.2, on)).toBeGreaterThan(15); // "fifteen times more"
        expect(half.watts / power(0.2, on)).toBeLessThan(16);
    });

    it("diagram labels: base current 11 mA, lamp 98 mA, about 20 mW", () => {
        expect(Math.round((5 - 0.7) / 390 * 1000)).toBe(11);
        expect(Math.round(loadCurrent(12, 120) * 1000)).toBe(98);
        expect(Math.round(power(0.2, loadCurrent(12, 120)) * 1000)).toBe(20);
    });
});
