import { describe, expect, it } from "vitest";
import { designAndBuildInIncrements as lesson } from "../src/courses/intro-electronics/lessons/design-and-build-in-increments.js";
import { averageMilliamps, batteryHours, days, loadPercent, round } from "../src/sim/budget.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const periodMs = (kmh) => Math.round((2.1 / (kmh / 3.6)) * 1000);

describe("Unit 8 lesson 3 (design and build): every number checked", () => {
    it("the pulse periods used in the table", () => {
        expect(periodMs(40)).toBe(189);
        expect(periodMs(20)).toBe(378);
        expect(periodMs(5)).toBe(1512);
        expect(periodMs(20)).toBe(Number(find("fake-pulse").answers[0]));
    });

    it("power-trace: load, current and battery life", () => {
        for (const row of find("power-trace").rows) {
            const p = Number(row[1]);
            expect(p).toBe(periodMs(Number(row[0])));
            const mcu = averageMilliamps(3, 20, 0.005, p);
            const total = mcu + 0.1;
            expect(Number(answerOf(row[2])), `load ${p}`).toBe(round(loadPercent(20, p)));
            expect(Number(answerOf(row[3])), `current ${p}`).toBe(round(total, 3));
            expect(Number(answerOf(row[4])), `days ${p}`).toBe(round(days(batteryHours(220, total))));
        }
        expect(round(loadPercent(20, 189))).toBe(Number(find("cpu-load").answers[0]));
    });

    it("the claim that the worst case is much shorter than the easy case", () => {
        const life = (p) => days(batteryHours(220, averageMilliamps(3, 20, 0.005, p) + 0.1));
        expect(life(189)).toBeLessThan(life(1512));
        expect(round(life(1512) / life(189), 1)).toBeCloseTo(2.9, 1);
    });
});
