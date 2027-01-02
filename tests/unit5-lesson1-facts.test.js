import { describe, expect, it } from "vitest";
import { voltageCurrentAndResistance as lesson } from "../src/courses/intro-electronics/lessons/voltage-current-and-resistance.js";
import { current, divider, ledResistor, parallel, power, round, series } from "../src/sim/dc.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Unit 5 lesson 1: every number checked", () => {
    it("ohm-fill, power and the rating claim", () => {
        expect(round(current(12, 470) * 1000, 1)).toBe(Number(find("ohm-fill").answers[0]));
        const p = power(12, current(12, 470));
        expect(round(p, 2)).toBe(0.31);
        expect(p).toBeGreaterThan(0.25);
        expect(p).toBeLessThan(0.5);
    });

    it("parallel and series claims", () => {
        expect(parallel(100, 300)).toBeCloseTo(Number(find("parallel-fill").answers[0]), 9);
        expect(parallel(100, 1000)).toBeLessThan(100);
        expect(Math.round(parallel(100, 1000))).toBe(91);
        expect(parallel(1000, 1000)).toBe(500);
        expect(series(100, 220, 330)).toBe(650);
    });

    it("divider and LED resistor, including the quiz", () => {
        expect(divider(9, 1000, 2000)).toBe(6);
        expect(ledResistor(5, 2, 0.02)).toBe(Number(find("led-r").answers[0]));
        const quiz = JSON.stringify(lesson.quiz);
        expect(quiz).toContain("150 Ω");
        expect(quiz).toContain("500 Ω");
    });
});
