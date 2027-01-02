import { describe, expect, it } from "vitest";
import { scopingAProject as lesson } from "../src/courses/intro-electronics/lessons/scoping-a-project.js";
import { errorPercent, maxTick, periodForSpeed, round, speedKmh } from "../src/sim/project.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 8 lesson 1 (scoping): every number checked", () => {
    it("period-trace", () => {
        for (const row of find("period-trace").rows) {
            const v = Number(row[0]);
            expect(Number(answerOf(row[1])), `m/s ${v}`).toBe(round(v / 3.6, 2));
            expect(Number(answerOf(row[2])), `s ${v}`).toBeCloseTo(periodForSpeed(2.1, v), 9);
        }
        expect(round(speedKmh(2.1, 0.378))).toBe(20);
        expect(round(2.1 / 0.378, 2)).toBe(5.56);
    });

    it("tick-trace and the largest tick", () => {
        const period = periodForSpeed(2.1, 40);
        for (const row of find("tick-trace").rows) {
            const tick = Number(row[0].split(" ")[0]) / 1000;
            const e = errorPercent(tick, period);
            expect(Number(answerOf(row[1])), row[0]).toBe(round(e, 2));
            expect(answerOf(row[2]), row[0]).toBe(e <= 1 ? "yes" : "no");
        }
        expect(round(maxTick(period, 1) * 1000, 2)).toBe(Number(find("max-tick").answers[0]));
        // the shortest period gives the largest error
        expect(errorPercent(0.001, periodForSpeed(2.1, 40))).toBeGreaterThan(errorPercent(0.001, periodForSpeed(2.1, 5)));
    });
});
