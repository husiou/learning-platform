import { describe, expect, it } from "vitest";
import { testingAndPresenting as lesson } from "../src/courses/intro-electronics/lessons/testing-and-presenting.js";
import { displayed, errorPct, minReadable, periodS, round, withinCriterion } from "../src/sim/verify.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 8 lesson 3: every number checked", () => {
    it("results-trace", () => {
        for (const row of find("results-trace").rows) {
            const v = Number(row[0]);
            expect(Number(row[1]), `period ${v}`).toBe(round(periodS(v) * 1000, 2));
            expect(Number(answerOf(row[2])), `shown ${v}`).toBe(round(displayed(v), 2));
            expect(Number(answerOf(row[3])), `error ${v}`).toBe(round(errorPct(v), 2));
            expect(answerOf(row[4]), `pass ${v}`).toBe(withinCriterion(v) ? "yes" : "no");
        }
    });

    it("timeout and the slowest readable speed", () => {
        expect(round(minReadable(), 2)).toBe(Number(find("min-readable").answers[0]));
        for (const row of find("timeout-trace").rows) {
            const v = Number(row[0]);
            expect(Number(row[1]), `period ${v}`).toBe(Math.round(periodS(v) * 1000));
            expect(Number(answerOf(row[2])), `shown ${v}`).toBe(round(displayed(v), 1));
        }
        expect(periodS(2.5)).toBeGreaterThan(3);
        expect(periodS(2.6)).toBeLessThan(3);
    });

    it("every plotted speed is inside the criterion, and 37 km/h is the quoted example", () => {
        for (const v of [5, 10, 13, 20, 25, 30, 37, 40, 43]) {
            expect(withinCriterion(v), `${v}`).toBe(true);
            expect(Math.abs(errorPct(v))).toBeLessThan(0.2 + 1e-9);
        }
        expect(round(errorPct(37), 2)).toBe(0.16);
    });

    it("test classification counts and pass rate", () => {
        const kinds = find("kinds-trace").rows.map((r) => answerOf(r[1]));
        expect(kinds.filter((k) => k === "boundary").length).toBe(Number(find("boundary-count").answers[0]));
        expect(new Set(kinds)).toEqual(new Set(["normal", "boundary", "startup", "failure"]));
        expect(Math.round((8 / 9) * 100)).toBe(Number(find("pass-rate").answers[0]));
    });
});
