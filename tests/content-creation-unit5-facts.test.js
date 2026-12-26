import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { layersAndPictureInPicture as layers } from "../src/courses/content-creation/layers-and-picture-in-picture.js";
import { opacityAndBlendModes as blend } from "../src/courses/content-creation/opacity-and-blend-modes.js";
import { stickersAndShapes as stickers } from "../src/courses/content-creation/stickers-and-shapes.js";
import { lowerThirdsAndWatermarks as lower } from "../src/courses/content-creation/lower-thirds-and-watermarks.js";

const find = (lesson, id) => lesson.sections.flatMap((s) => s.blocks).find((b) => b && b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const quiz = (lesson, text) => lesson.quiz.find((q) => q.question.includes(text));
const right = (q) => q.choices[q.answer];
const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;

const mix = (top, bottom, alpha) => alpha * top + (1 - alpha) * bottom;
const multiply = (a, b) => a * b;
const screen = (a, b) => 1 - (1 - a) * (1 - b);
const unit = fc.double({ min: 0, max: 1, noNaN: true });

describe("layers lesson: the numbers", () => {
    it("scaled sizes", () => {
        for (const row of find(layers, "scale-trace").rows) {
            const s = Number(row[0]) / 100;
            expect(near(1920 * s, Number(answerOf(row[1])))).toBe(true);
            expect(near(1080 * s, Number(answerOf(row[2])))).toBe(true);
        }
        expect(near(1920 * 0.3, Number(find(layers, "pip-width").answers[0]))).toBe(true);
        expect(1080 * 0.3).toBeCloseTo(324, 9);
        expect(right(quiz(layers, "25 percent in a 1920"))).toBe(`${1920 * 0.25}`);
    });

    it("area share is the square of the scale", () => {
        expect(near(0.25 * 0.25 * 100, Number(find(layers, "area-share").answers[0]))).toBe(true);
        expect(right(quiz(layers, "at 50 percent scale"))).toBe("25 percent");
        expect(right(quiz(layers, "20 percent scale"))).toBe(`${Math.round(0.2 * 0.2 * 100)} percent`);
        fc.assert(fc.property(fc.double({ min: 0.01, max: 1, noNaN: true }), (s) => {
            expect(near((1920 * s * 1080 * s) / (1920 * 1080), s * s, 1e-9)).toBe(true);
            expect(s * s).toBeLessThanOrEqual(s + 1e-12);
        }));
    });
});

describe("blend lesson: the numbers", () => {
    it("opacity table and fill", () => {
        for (const row of find(blend, "alpha-trace").rows) {
            expect(near(mix(Number(row[0]), Number(row[1]), Number(row[2])), Number(answerOf(row[3])))).toBe(true);
        }
        expect(near(mix(0.9, 0.3, 0.1), Number(find(blend, "alpha-fill").answers[0]))).toBe(true);
        expect(right(quiz(blend, "0.8 at 0.25 opacity"))).toBe(`${mix(0.8, 0.4, 0.25)}`);
    });

    it("Multiply and Screen table and quiz", () => {
        for (const row of find(blend, "blend-trace").rows) {
            expect(near(multiply(Number(row[0]), Number(row[1])), Number(answerOf(row[2])))).toBe(true);
            expect(near(screen(Number(row[0]), Number(row[1])), Number(answerOf(row[3])))).toBe(true);
        }
        expect(right(quiz(blend, "Multiply of 0.5 and 0.8"))).toBe(`${multiply(0.5, 0.8)}`);
        expect(right(quiz(blend, "Screen of 0.5 and 0.8"))).toBe(`${screen(0.5, 0.8)}`);
    });

    it("mixing stays between the two layers, and Multiply never brightens while Screen never darkens (property)", () => {
        fc.assert(fc.property(unit, unit, unit, (a, b, alpha) => {
            const m = mix(a, b, alpha);
            expect(m).toBeGreaterThanOrEqual(Math.min(a, b) - 1e-12);
            expect(m).toBeLessThanOrEqual(Math.max(a, b) + 1e-12);
            expect(multiply(a, b)).toBeLessThanOrEqual(Math.min(a, b) + 1e-12);
            expect(screen(a, b)).toBeGreaterThanOrEqual(Math.max(a, b) - 1e-12);
            expect(screen(a, b)).toBeLessThanOrEqual(1 + 1e-12);
        }));
    });

    it("white and black behave as the lesson says", () => {
        fc.assert(fc.property(unit, (b) => {
            expect(near(multiply(1, b), b)).toBe(true);
            expect(multiply(0, b)).toBe(0);
            expect(near(screen(0, b), b)).toBe(true);
            expect(near(screen(1, b), 1)).toBe(true);
        }));
    });
});

describe("stickers lesson: the numbers", () => {
    it("scale factor and real-detail share", () => {
        for (const row of find(stickers, "sticker-trace").rows) {
            const factor = Number(row[1]) / Number(row[0]);
            expect(near(factor, Number(answerOf(row[2])))).toBe(true);
            const detail = Math.min(100, 100 / factor ** 2);
            expect(Math.abs(detail - Number(answerOf(row[3])))).toBeLessThan(0.05);
        }
        expect(1000 / 400).toBe(Number(find(stickers, "scale-fill").answers[0]));
        expect(Math.round(100 / 2.5 ** 2)).toBe(16);
        expect(right(quiz(stickers, "300-pixel sticker"))).toBe("2");
        expect(right(quiz(stickers, "100-pixel sticker"))).toBe(`${100 / 4 ** 2} percent`);
    });

    it("real detail is the inverse square of the factor and never exceeds 100 (property)", () => {
        fc.assert(fc.property(fc.double({ min: 1, max: 10, noNaN: true }), (f) => {
            expect(near(f * f * (100 / f ** 2), 100, 1e-9)).toBe(true);
            expect(100 / f ** 2).toBeLessThanOrEqual(100 + 1e-9);
        }));
    });
});

describe("lower thirds lesson: the numbers", () => {
    it("10 percent margins on a 1920 x 1080 frame", () => {
        const rows = find(lower, "safe-trace").rows;
        expect(1920 * 0.1).toBe(Number(rows[0][1]));
        expect(near(1080 * 0.1, Number(answerOf(rows[1][1])))).toBe(true);
        expect(near(1920 - 2 * 192, Number(answerOf(rows[2][1])))).toBe(true);
        expect(near(1080 - 2 * 108, Number(answerOf(rows[3][1])))).toBe(true);
        expect(Math.round(((1536 * 864) / (1920 * 1080)) * 100)).toBe(Number(find(lower, "safe-share").answers[0]));
        expect(right(quiz(lower, "1920-pixel-wide frame"))).toBe("1536 pixels");
    });

    it("watermark visibility: the shift is alpha x (logo - background)", () => {
        expect(near(mix(1, 0.2, 0.5), Number(find(lower, "wm-dark").answers[0]))).toBe(true);
        expect(near(mix(1, 0.9, 0.5) - 0.9, 0.05)).toBe(true);
        expect(near(mix(1, 0.2, 0.5) - 0.2, 0.4)).toBe(true);
        expect(near(0.4 / 0.05, 8)).toBe(true);
        expect(right(quiz(lower, "50 percent opacity sits over a background of 0.9"))).toBe(`${mix(1, 0.9, 0.5)}`);
        fc.assert(fc.property(unit, unit, unit, (logo, bg, alpha) => {
            expect(near(mix(logo, bg, alpha) - bg, alpha * (logo - bg), 1e-9)).toBe(true);
        }));
    });

    it("a margin on every side leaves (1 - 2m)^2 of the area (property)", () => {
        fc.assert(fc.property(fc.double({ min: 0, max: 0.49, noNaN: true }), (m) => {
            const kept = (1920 * (1 - 2 * m) * 1080 * (1 - 2 * m)) / (1920 * 1080);
            expect(near(kept, (1 - 2 * m) ** 2, 1e-9)).toBe(true);
        }));
        expect(near((1 - 0.2) ** 2, 0.64)).toBe(true);
    });
});
