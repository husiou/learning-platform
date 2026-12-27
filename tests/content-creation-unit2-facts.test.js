import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { whereToCut as cuts } from "../src/courses/content-creation/where-to-cut.js";
import { jumpCutsAndBRoll as jump } from "../src/courses/content-creation/jump-cuts-and-b-roll.js";
import { transitionsAndWhenToSkipThem as trans } from "../src/courses/content-creation/transitions-and-when-to-skip-them.js";

const find = (lesson, id) => lesson.sections.flatMap((s) => s.blocks).find((b) => b && b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const quiz = (lesson, text) => lesson.quiz.find((q) => q.question.includes(text));
const right = (q) => q.choices[q.answer];
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

describe("where to cut: the numbers", () => {
    const weights = [51, 23, 10, 7, 5, 4];
    it("Murch's weights add up to 100 and are in decreasing order", () => {
        expect(sum(weights)).toBe(Number(find(cuts, "murch-sum").answers[0]));
        expect([...weights].sort((a, b) => b - a)).toEqual(weights);
        expect(right(quiz(cuts, "emotion, story and rhythm"))).toBe(`${sum(weights.slice(0, 3))}`);
        expect(100 - sum(weights.slice(0, 3))).toBe(16);
        expect(sum(weights.slice(3))).toBe(16);
    });

    it("frame gaps: 6 frames at 30 fps is 0.2 s, 12 at 24 fps is 0.5 s", () => {
        expect(6 / 30).toBe(Number(find(cuts, "gap-seconds").answers[0]));
        expect(6 / 24).toBe(0.25);
        expect(right(quiz(cuts, "12 frames"))).toBe(`${12 / 24} seconds`);
    });

    it("filler removal", () => {
        expect(Math.round((180 - 10 * 0.4) * 1000) / 1000).toBe(Number(find(cuts, "um-math").answers[0]));
        expect(right(quiz(cuts, "15 fillers"))).toBe(`${Math.round(15 * 0.3 * 10) / 10} seconds`);
    });
});

describe("jump cuts lesson: the numbers", () => {
    it("a 120% punch-in leaves 1600 of 1920 pixels, 83% of each side and about 69% of the area", () => {
        expect(1920 / 1.2).toBe(Number(find(jump, "punch-width").answers[0]));
        expect(1080 / 1.2).toBe(900);
        expect(Math.round((1 / 1.2) * 100)).toBe(83);
        expect(Math.round((1 / 1.2 ** 2) * 100)).toBe(Number(find(jump, "punch-area").answers[0]));
        expect(right(quiz(jump, "scaled to 150%"))).toBe(`${1920 / 1.5} pixels`);
    });

    it("a punch-in's visible area is the inverse square of the scale, and never grows (property)", () => {
        fc.assert(fc.property(fc.double({ min: 1, max: 4, noNaN: true }), (scale) => {
            const area = 1 / scale ** 2;
            expect(area).toBeLessThanOrEqual(1);
            expect(area).toBeCloseTo((1 / scale) * (1 / scale), 12);
        }));
    });

    it("B-roll coverage numbers", () => {
        const rows = find(jump, "cover-trace").rows;
        const covered = 3 * 3;
        expect(covered).toBe(Number(answerOf(rows[1][1])));
        expect((covered / Number(rows[0][1])) * 100).toBe(Number(answerOf(rows[2][1])));
        expect(4 - 3).toBe(Number(answerOf(rows[3][1])));
        expect(right(quiz(jump, "B-roll clips of 4, 3 and 5"))).toBe(`${((4 + 3 + 5) / 30) * 100}%`);
    });
});

describe("transitions lesson: handles", () => {
    it("a centered dissolve needs half its length on each side, and both sides add up to the dissolve (property)", () => {
        const rows = find(trans, "handle-trace").rows;
        // Each row's dissolve length is the first cell of the row.
        expect(rows.map((r) => Number(r[0]))).toEqual([1, 0.5, 2]);
        const lengths = [1, 0.5, 2];
        lengths.forEach((d, i) => {
            expect(d / 2).toBe(Number(answerOf(rows[i][1])));
            expect((d / 2) * 2).toBe(Number(answerOf(rows[i][2])));
        });
        fc.assert(fc.property(fc.integer({ min: 2, max: 120 }), (frames) => {
            fc.pre(frames % 2 === 0);
            expect(frames / 2 + frames / 2).toBe(frames);
        }));
        expect(20 / 2).toBe(Number(find(trans, "handle-frames").answers[0]));
        expect(right(quiz(trans, "1.5 seconds"))).toBe(`${1.5 / 2} seconds`);
        expect(right(quiz(trans, "30 frames long"))).toBe(`${30 / 2}`);
    });
});
