import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { textStylingAndLegibility as text } from "../src/courses/content-creation/text-styling-and-legibility.js";
import { safeZonesForVerticalVideo as safe } from "../src/courses/content-creation/safe-zones-for-vertical-video.js";
import { captionsAutoFixingAndTiming as timing } from "../src/courses/content-creation/captions-auto-fixing-and-timing.js";

const find = (lesson, id) => lesson.sections.flatMap((s) => s.blocks).find((b) => b && b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const quiz = (lesson, text2) => lesson.quiz.find((q) => q.question.includes(text2));
const right = (q) => q.choices[q.answer];
const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;

// WCAG 2.x definitions, written independently of the lesson text.
const channel = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};
const ratio = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

describe("text lesson: contrast", () => {
    it("the contrast table follows (L1 + 0.05) / (L2 + 0.05)", () => {
        for (const row of find(text, "contrast-trace").rows) {
            expect(near(ratio(Number(row[0]), Number(row[1])), Number(answerOf(row[2])))).toBe(true);
        }
    });

    it("black on white is 21 and identical colours are 1, using real hex luminance", () => {
        expect(near(ratio(luminance("#ffffff"), luminance("#000000")), 21)).toBe(true);
        expect(near(ratio(luminance("#336699"), luminance("#336699")), 1)).toBe(true);
        expect(right(quiz(text, "black text on a white"))).toBe("21 to 1");
    });

    it("the 4.5 target: three ratios of 4.2, 11 and 7 give two passes", () => {
        const passes = [4.2, 11, 7].filter((r) => r >= 4.5).length;
        expect(passes).toBe(Number(find(text, "pass-ratio").answers[0]));
        expect(near(ratio(1, 0.2), 4.2)).toBe(true);
        expect(ratio(1, 0.2)).toBeLessThan(4.5);
    });

    it("a ratio is always between 1 and 21, and swapping the colours changes nothing (property)", () => {
        const hex = fc.integer({ min: 0, max: 0xffffff }).map((n) => `#${n.toString(16).padStart(6, "0")}`);
        fc.assert(fc.property(hex, hex, (a, b) => {
            const r = ratio(luminance(a), luminance(b));
            expect(r).toBeGreaterThanOrEqual(1 - 1e-12);
            expect(r).toBeLessThanOrEqual(21 + 1e-9);
            expect(r).toBe(ratio(luminance(b), luminance(a)));
        }));
    });

    it("a black outline on white text gives 21 to 1 whatever is behind (the edge pixels compare with the outline)", () => {
        expect(near(ratio(1, 0), 21)).toBe(true);
    });
});

describe("safe zones lesson: the numbers", () => {
    const frameW = 1080, frameH = 1920, boxW = 900, boxH = 1400;
    it("areas, margins and share", () => {
        const rows = find(safe, "area-trace").rows;
        expect(frameW * frameH).toBe(Number(rows[0][1]));
        expect(boxW * boxH).toBe(Number(answerOf(rows[1][1])));
        expect((frameW - boxW) / 2).toBe(Number(answerOf(rows[2][1])));
        expect(Math.round(((boxW * boxH) / (frameW * frameH)) * 100)).toBe(Number(answerOf(rows[3][1])));
        expect((frameH - boxH) / 2).toBe(Number(find(safe, "vertical-margin").answers[0]));
    });

    it("quiz answers", () => {
        expect(right(quiz(safe, "side margin"))).toBe("90 pixels");
        expect(right(quiz(safe, "area of a 900"))).toBe("1,260,000 pixels");
        expect(right(quiz(safe, "share of a 1080"))).toBe(`Around ${Math.round(((boxW * boxH) / (frameW * frameH)) * 100)} percent`);
        expect(right(quiz(safe, "left above it"))).toBe(`${(frameH - boxH) / 2} pixels`);
    });

    it("a centred box leaves equal margins that add up to the leftover, and a box never exceeds the frame (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 1080 }), fc.integer({ min: 1, max: 1920 }), (w, h) => {
            expect(((frameW - w) / 2) * 2 + w).toBe(frameW);
            expect((w * h) / (frameW * frameH)).toBeLessThanOrEqual(1);
        }));
    });
});

describe("captions lesson: the numbers", () => {
    const cps = 20;
    it("max characters in a two-line caption", () => {
        expect(42 * 2).toBe(Number(find(timing, "max-chars").answers[0]));
    });

    it("time needed is characters over reading speed, and frames at 30 fps", () => {
        for (const row of find(timing, "time-trace").rows) {
            const chars = Number(row[0]);
            expect(near(chars / cps, Number(answerOf(row[1])))).toBe(true);
            expect(near((chars / cps) * 30, Number(answerOf(row[2])))).toBe(true);
        }
    });

    it("learner speed and the too-fast example", () => {
        expect(60 / 15).toBe(Number(find(timing, "slower-read").answers[0]));
        expect(120 / cps).toBe(6);
        expect(right(quiz(timing, "50-character"))).toBe(`${50 / cps} seconds`);
        expect(right(quiz(timing, "2.1 seconds at 30"))).toBe(`${Math.round(2.1 * 30)}`);
        expect(right(quiz(timing, "60-character caption must stay up"))).toBe("20 characters per second");
        expect(60 / 3).toBe(20);
    });

    it("a slower reader always needs at least as long, and time scales linearly with characters (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 84 }), fc.integer({ min: 5, max: 30 }), fc.integer({ min: 5, max: 30 }), (chars, a, b) => {
            const [slow, fast] = a < b ? [a, b] : [b, a];
            expect(chars / slow).toBeGreaterThanOrEqual(chars / fast);
            expect(near((2 * chars) / fast, 2 * (chars / fast))).toBe(true);
        }));
    });
});
