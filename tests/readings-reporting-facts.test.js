import { describe, expect, it } from "vitest";
import { readingsTraceabilityAndReporting as lesson } from "../src/courses/intro-electronics/lessons/readings-traceability-and-reporting.js";
import { sum } from "../src/sim/project.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("readings, traceability and reporting lesson: every number checked", () => {
    const readings = [20.0, 20.1, 19.9, 20.0, 20.1];

    it("the five readings: mean, worst deviation and worst error", () => {
        const mean = sum(readings) / readings.length;
        const worst = Math.max(...readings.map((r) => Math.abs(r - 20)));
        const rows = find("repeat-trace").rows;
        expect(Number(rows[0][1])).toBe(readings.length);
        expect(answerOf(rows[1][1])).toBe(mean.toFixed(2));
        expect(Number(answerOf(rows[2][1]))).toBeCloseTo(worst, 9);
        expect(Number(answerOf(rows[3][1]))).toBeCloseTo((worst / 20) * 100, 9);
        expect((worst / 20) * 100).toBeLessThan(1); // inside the 1% criterion
    });

    it("the traceability table: two of four criteria have no test", () => {
        const criteria = ["C1", "C2", "C3", "C4"];
        const covered = new Set(find("trace-matrix").rows.map((r) => answerOf(r[1])));
        const untested = criteria.filter((c) => !covered.has(c));
        expect(untested).toEqual(["C2", "C4"]);
        expect(untested.length).toBe(Number(find("untested-criteria").answers[0]));
        expect(covered.size / criteria.length).toBe(0.5);
    });

    it("eight of nine tests is 89 percent", () => {
        expect(Math.round((8 / 9) * 100)).toBe(Number(find("pass-rate").answers[0]));
    });

    it("slides that fit in a 10-minute slot with 2 minutes of questions", () => {
        expect(Math.floor((10 - 2) / 1.5)).toBe(Number(find("slide-count").answers[0]));
    });
});
