import { describe, expect, it } from "vitest";
import { voltageCurrentAndResistance as lesson } from "../src/courses/intro-electronics/lessons/voltage-current-and-resistance.js";
import { current, divider, ledResistor, parallel, power, round, series } from "../src/sim/dc.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 5 lesson 1: every number checked", () => {
    it("ohm-trace: current in mA to one decimal", () => {
        for (const row of find("ohm-trace").rows) {
            expect(Number(answerOf(row[2])), `${row[0]} V over ${row[1]} ohms`).toBe(round(current(Number(row[0]), Number(row[1])) * 1000, 1));
        }
    });

    it("ma-to-a, doubling, power and rating claims", () => {
        expect(20 / 1000).toBe(Number(find("ma-to-a").answers[0]));
        expect(round(current(12, 6 / 0.002) * 1000, 6)).toBe(4); // 6 V and 2 mA is 3000 ohms; at 12 V it is 4 mA
        expect(power(0.1 * 100, 0.1)).toBeCloseTo(Number(find("power-r").answers[0]), 9); // 10 V x 0.1 A = 1 W
        expect(0.1 * 0.1 * 100).toBeCloseTo(1, 9);
        const p = power(12, current(12, 470));
        expect(round(p, 2)).toBe(0.31);
        expect(p).toBeGreaterThan(0.25);
        expect(p).toBeLessThan(0.5);
    });

    it("sp-trace: series and parallel totals", () => {
        const want = [series(100, 220, 330), parallel(100, 100), parallel(100, 300), parallel(60, 30)];
        find("sp-trace").rows.forEach((row, i) => expect(Number(answerOf(row[1])), row[0]).toBeCloseTo(want[i], 9));
        expect(parallel(100, 1000)).toBeLessThan(100);
        expect(Math.round(parallel(100, 1000))).toBe(91);
    });

    it("divider, current and the LED resistor", () => {
        expect(divider(9, 1000, 2000)).toBe(6);
        expect(current(9, 3000) * 1000).toBeCloseTo(3, 9);
        expect(9 - 6).toBe(3); // across R1
        expect(divider(12, 3000, 1000)).toBe(Number(find("divider-out").answers[0]));
        expect(ledResistor(5, 2, 0.02)).toBe(Number(find("led-r").answers[0]));
    });
});
