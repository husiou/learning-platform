import { describe, expect, it } from "vitest";
import { diodesAndDatasheets as lesson } from "../src/courses/intro-electronics/lessons/diodes-and-datasheets.js";
import { VF, diodePower, minResistor, peakOfRms, rectifiedPeak, resistorPower, round, seriesCurrent } from "../src/sim/diode.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 6 lesson 1: every number checked", () => {
    it("series-trace", () => {
        for (const row of find("series-trace").rows) {
            const r = Number(row[0]);
            const i = seriesCurrent(5, r);
            expect(Number(answerOf(row[1])), `${r} mA`).toBe(round(i * 1000));
            expect(Number(answerOf(row[2])), `${r} resistor mW`).toBe(round(resistorPower(i, r) * 1000));
            expect(Number(answerOf(row[3])), `${r} diode mW`).toBe(round(diodePower(i) * 1000));
        }
    });

    it("minimum resistor and datasheet example", () => {
        expect(round(minResistor(12, 0.2))).toBe(56.5);
        expect(find("min-r").answers.map(Number)).toContain(Math.round(minResistor(12, 0.2)));
        expect(Math.round(seriesCurrent(12, 47) * 1000)).toBe(Number(find("i-47").answers[0]));
        expect(Math.round(seriesCurrent(12, 100) * 1000)).toBe(Number(find("i-100").answers[0]));
        expect(seriesCurrent(12, 47)).toBeGreaterThan(0.2);
        expect(seriesCurrent(12, 100)).toBeLessThan(0.2);
        expect(round(seriesCurrent(5, 330) * 1000)).toBe(13);
        expect(5 / 330 * 1000).toBeGreaterThan(15); // without the diode drop it would be 15.2 mA
    });

    it("rectifier peaks", () => {
        const rows = find("rectifier-trace").rows;
        expect(Number(answerOf(rows[0][2]))).toBe(Math.round(peakOfRms(12)));
        expect(Number(answerOf(rows[1][2]))).toBe(round(rectifiedPeak(12, 1)));
        expect(Number(answerOf(rows[2][2]))).toBe(round(rectifiedPeak(12, 2)));
        expect(VF * 2).toBeCloseTo(1.4, 9);
    });
});
