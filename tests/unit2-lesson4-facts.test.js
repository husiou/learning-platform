import { describe, expect, it } from "vitest";
import { timingAndAsynchronousInputs as lesson } from "../src/courses/intro-electronics/timing-and-asynchronous-inputs.js";
import { holdMet, maxFrequencyMHz, minClockPeriod } from "../src/sim/sequential.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 2 lesson 4: every worked number checked against the timing functions", () => {
    it("period-trace: T min and f max", () => {
        for (const row of find("period-trace").rows) {
            const t = { clkToQ: Number(row[1]), logic: Number(row[2]), setup: Number(row[3]) };
            expect(Number(answerOf(row[4])), `T ${row[0]}`).toBe(minClockPeriod(t));
            expect(Number(answerOf(row[5])), `f ${row[0]}`).toBeCloseTo(maxFrequencyMHz(t), 6);
        }
    });

    it("hold-trace", () => {
        for (const row of find("hold-trace").rows) {
            const ok = holdMet({ clkToQMin: Number(row[1]), logicMin: Number(row[2]), hold: Number(row[3]) });
            expect(answerOf(row[4]), `hold ${row[0]}`).toBe(ok ? "yes" : "no");
        }
    });

    it("typed answers and quiz numbers", () => {
        expect(minClockPeriod({ clkToQ: 2, logic: 12, setup: 1 })).toBe(Number(find("fmax-fill").answers[0]));
        expect(maxFrequencyMHz({ clkToQ: 2, logic: 12, setup: 1 })).toBeCloseTo(66.7, 1);
        expect(minClockPeriod({ clkToQ: 1, logic: 4, setup: 1 })).toBe(Number(find("mistake-t").answers[0]));
        expect(minClockPeriod({ clkToQ: 1, logic: 8, setup: 1 })).toBe(10);
        expect(maxFrequencyMHz({ clkToQ: 1, logic: 8, setup: 1 })).toBe(100);
        expect(holdMet({ clkToQMin: 1, logicMin: 1, hold: 3 })).toBe(false);
    });

    it("hold does not depend on the clock period", () => {
        const args = { clkToQMin: 1, logicMin: 1, hold: 3 };
        expect(holdMet(args)).toBe(false);
        expect(holdMet.length).toBeLessThanOrEqual(1); // takes only the delay numbers, no period
    });
});
