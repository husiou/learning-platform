import { describe, expect, it } from "vitest";
import { opAmpCircuits as lesson } from "../src/courses/intro-electronics/lessons/op-amp-circuits.js";
import { bandwidth, inputCurrent, invertingGain, nonInvertingGain, output, round } from "../src/sim/opamp.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 6 lesson 7 (op-amp circuits): every number checked", () => {
    it("gains", () => {
        expect(nonInvertingGain(10000, 1000)).toBe(Number(find("gain-ni").answers[0]));
        expect(round(invertingGain(47000, 10000))).toBe(-4.7);
        expect(invertingGain(20000, 10000)).toBe(-2);
        expect(nonInvertingGain(0, Infinity)).toBe(1);
    });

    it("inv-trace", () => {
        const g = invertingGain(47000, 10000);
        for (const row of find("inv-trace").rows) {
            const v = Number(row[0]);
            expect(Number(answerOf(row[1])), `I ${v}`).toBeCloseTo(inputCurrent(v, 10000) * 1e6, 9);
            expect(Number(answerOf(row[2])), `out ${v}`).toBeCloseTo(v * g, 9);
        }
    });

    it("clip-trace and the largest input", () => {
        const g = nonInvertingGain(10000, 1000);
        for (const row of find("clip-trace").rows) {
            const v = Number(row[0]);
            expect(Number(answerOf(row[1])), `ideal ${v}`).toBeCloseTo(v * g, 9);
            expect(Number(answerOf(row[2])), `actual ${v}`).toBeCloseTo(output(v, g), 9);
        }
        expect(round(10.5 / g, 2)).toBe(Number(find("max-input").answers[0]));
    });

    it("bw-trace with a 1 MHz GBW", () => {
        for (const row of find("bw-trace").rows) {
            expect(Number(answerOf(row[1])), `gain ${row[0]}`).toBe(round(bandwidth(1e6, Number(row[0])) / 1000));
        }
        expect(bandwidth(1e6, 1)).toBe(1e6);
    });
});
