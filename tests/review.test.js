import { describe, expect, it } from "vitest";
import { pickReview } from "../src/review.js";

const lesson = (slug, n) => ({ slug, title: slug.toUpperCase(), quiz: Array.from({ length: n }, (_, i) => ({ question: `${slug} q${i}`, choices: ["a", "b"], answer: 0, explanation: "x" })) });
const course = { subtopics: [lesson("a", 5), lesson("b", 5), lesson("c", 5), lesson("d", 5), lesson("e", 5)] };

describe("review questions", () => {
    it("has none for the first lesson", () => {
        expect(pickReview(course, course.subtopics[0])).toEqual([]);
    });

    it("only uses earlier lessons and says where each question came from", () => {
        const picked = pickReview(course, course.subtopics[3]);
        expect(picked.length).toBeGreaterThan(0);
        for (const q of picked) {
            expect(["A", "B", "C"]).toContain(q.from);
            expect(q.question.startsWith(q.from.toLowerCase())).toBe(true);
        }
    });

    it("spreads questions across the earlier lessons, with no repeats", () => {
        const picked = pickReview(course, course.subtopics[4], 4);
        expect(new Set(picked.map((q) => q.question)).size).toBe(picked.length);
        expect(new Set(picked.map((q) => q.from)).size).toBe(4);
    });

    it("gives the same review every time, and a different one for different lessons", () => {
        expect(pickReview(course, course.subtopics[3])).toEqual(pickReview(course, course.subtopics[3]));
        expect(pickReview(course, course.subtopics[3]).map((q) => q.question)).not.toEqual(pickReview(course, course.subtopics[4]).map((q) => q.question));
    });

    it("still works with only one earlier lesson, using different questions from it", () => {
        const c = { subtopics: [lesson("a", 6), lesson("b", 3)] };
        const picked = pickReview(c, c.subtopics[1], 3);
        expect(picked).toHaveLength(3);
        expect(new Set(picked.map((q) => q.question)).size).toBe(3);
        expect(picked.every((q) => q.from === "A")).toBe(true);
    });

    it("uses what exists when a lesson has few questions", () => {
        const c = { subtopics: [lesson("a", 2), lesson("b", 3)] };
        const picked = pickReview(c, c.subtopics[1], 4);
        expect(picked.length).toBeGreaterThan(0);
        expect(picked.length).toBeLessThanOrEqual(2);
    });
});
