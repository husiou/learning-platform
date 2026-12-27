import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { filtersAndPresets as presets } from "../src/courses/content-creation/filters-and-presets.js";
import { basicColorCorrection as correction } from "../src/courses/content-creation/basic-color-correction.js";
import { colorConsistency as consistency } from "../src/courses/content-creation/color-consistency.js";
import { photoEditing as photo } from "../src/courses/content-creation/photo-editing.js";

const find = (lesson, id) => lesson.sections.flatMap((s) => s.blocks).find((b) => b && b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const quiz = (lesson, text) => lesson.quiz.find((q) => q.question.includes(text));
const right = (q) => q.choices[q.answer];
const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;
const mix = (graded, original, s) => s * graded + (1 - s) * original;
const levels = (v, b, w) => Math.min(1, Math.max(0, (v - b) / (w - b)));
const unit = fc.double({ min: 0, max: 1, noNaN: true });

describe("presets lesson: strength is a mix", () => {
    it("table and fill", () => {
        for (const row of find(presets, "strength-trace").rows) {
            expect(near(mix(0.8, 0.4, Number(row[0]) / 100), Number(answerOf(row[1])))).toBe(true);
        }
        expect(near(mix(0.8, 0.5, 0.6), Number(find(presets, "strength-fill").answers[0]))).toBe(true);
        expect(near(Number(right(quiz(presets, "0.2 and the graded one is 0.6"))), mix(0.6, 0.2, 0.5))).toBe(true);
        expect(near(Number(right(quiz(presets, "0.4 and the graded one is 0.9"))), mix(0.9, 0.4, 0.2))).toBe(true);
    });

    it("strength 0 gives the original, 1 gives the graded, and the result is monotonic in strength (property)", () => {
        fc.assert(fc.property(unit, unit, unit, unit, (g, o, s1, s2) => {
            expect(near(mix(g, o, 0), o)).toBe(true);
            expect(near(mix(g, o, 1), g)).toBe(true);
            const [lo, hi] = s1 < s2 ? [s1, s2] : [s2, s1];
            if (g >= o) expect(mix(g, o, lo)).toBeLessThanOrEqual(mix(g, o, hi) + 1e-12);
            else expect(mix(g, o, lo)).toBeGreaterThanOrEqual(mix(g, o, hi) - 1e-12);
        }));
    });
});

describe("colour correction lesson: the numbers", () => {
    it("levels stretch", () => {
        for (const row of find(correction, "levels-trace").rows) {
            expect(near(levels(Number(row[0]), 0.1, 0.9), Number(answerOf(row[1])))).toBe(true);
        }
        expect(near(levels(0.35, 0.2, 0.8), Number(find(correction, "levels-fill").answers[0]))).toBe(true);
        expect(near(Number(right(quiz(correction, "Black point 0.1, white point 0.9"))), levels(0.5, 0.1, 0.9))).toBe(true);
        expect(near(Number(right(quiz(correction, "Black point 0.2, white point 0.6"))), levels(0.4, 0.2, 0.6))).toBe(true);
    });

    it("levels output is in [0, 1], monotonic, and the points map to 0 and 1 (property)", () => {
        fc.assert(fc.property(fc.double({ min: 0, max: 0.4, noNaN: true }), fc.double({ min: 0.6, max: 1, noNaN: true }), unit, unit, (b, w, v1, v2) => {
            expect(levels(b, b, w)).toBe(0);
            expect(near(levels(w, b, w), 1)).toBe(true);
            const out = levels(v1, b, w);
            expect(out).toBeGreaterThanOrEqual(0);
            expect(out).toBeLessThanOrEqual(1);
            if (v1 <= v2) expect(levels(v1, b, w)).toBeLessThanOrEqual(levels(v2, b, w) + 1e-12);
        }));
    });

    it("white balance gains make the grey card neutral", () => {
        const rows = find(correction, "wb-trace").rows;
        const reading = { Green: 0.5, Red: 0.6, Blue: 0.4 };
        for (const row of rows) {
            const gain = 0.5 / reading[row[0]];
            expect(Math.abs(gain - Number(answerOf(row[2])))).toBeLessThan(0.005);
            expect(near(reading[row[0]] * gain, 0.5)).toBe(true);
            expect(near(reading[row[0]] * gain, Number(answerOf(row[3])))).toBe(true);
        }
        expect(near(Number(right(quiz(correction, "red 0.8"))), 0.5 / 0.8)).toBe(true);
    });
});

describe("consistency lesson: the numbers", () => {
    it("gain = target / current", () => {
        for (const row of find(consistency, "gain-trace").rows) {
            expect(near(0.5 / Number(row[1]), Number(answerOf(row[2])))).toBe(true);
        }
        expect(Math.round((0.6 / 0.45) * 100) / 100).toBe(Number(find(consistency, "gain-fill").answers[0]));
        expect(near(Number(right(quiz(consistency, "averages 0.4"))), 0.5 / 0.4)).toBe(true);
        expect(near(Number(right(quiz(consistency, "averages 0.8"))), 0.5 / 0.8)).toBe(true);
    });

    it("applying the gain brings any average to the target (property)", () => {
        fc.assert(fc.property(fc.double({ min: 0.05, max: 1, noNaN: true }), fc.double({ min: 0.05, max: 1, noNaN: true }), (avg, target) => {
            expect(near(avg * (target / avg), target, 1e-9)).toBe(true);
            expect(target / avg > 1).toBe(target > avg);
        }));
    });
});

describe("photo lesson: the numbers", () => {
    it("crop pixel counts", () => {
        const total = 4000 * 3000;
        const rows = find(photo, "crop-trace").rows;
        expect(total).toBe(Number(rows[0][2]));
        expect(3000 * 3000).toBe(Number(answerOf(rows[1][2])));
        expect(Math.round((3000 * 3000 / total) * 100)).toBe(Number(answerOf(rows[1][3])));
        expect(2400 * 3000).toBe(Number(answerOf(rows[2][2])));
        expect(Math.round((2400 * 3000 / total) * 100)).toBe(Number(answerOf(rows[2][3])));
        expect((3000 * 4) / 5).toBe(Number(find(photo, "crop-width").answers[0]));
        expect(right(quiz(photo, "3000 x 3000 square"))).toBe("75 percent");
    });

    it("a crop of a given aspect ratio never has more pixels than the original (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 4000 }), fc.integer({ min: 1, max: 3000 }), (w, h) => {
            const cropW = Math.min(4000, w), cropH = Math.min(3000, h);
            expect(cropW * cropH).toBeLessThanOrEqual(4000 * 3000);
        }));
    });

    it("stops are powers of two", () => {
        expect(2 ** 3).toBe(Number(find(photo, "stops-fill").answers[0]));
        expect(2 ** -2).toBe(0.25);
        expect(right(quiz(photo, "+2 stops"))).toBe(`${2 ** 2}`);
        fc.assert(fc.property(fc.integer({ min: -6, max: 6 }), fc.integer({ min: -6, max: 6 }), (a, b) => {
            expect(near(2 ** a * 2 ** b, 2 ** (a + b))).toBe(true);
        }));
    });
});
