import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { COURSES } from "../src/topics.js";
import { keyTermsOf, pickUnitReview } from "../src/unit-review.js";

const lesson = (slug, n) => ({ slug, title: slug, quiz: Array.from({ length: n }, (_, i) => ({ question: `${slug} q${i}`, choices: ["a", "b"], answer: 0, explanation: "x" })) });

describe("pickUnitReview", () => {
    it("takes questions from every lesson in the unit before repeating one", () => {
        const lessons = [lesson("a", 10), lesson("b", 10), lesson("c", 10)];
        const picked = pickUnitReview(lessons, 6);
        expect(picked).toHaveLength(6);
        for (const l of lessons) expect(picked.filter((q) => q.fromSlug === l.slug)).toHaveLength(2);
    });

    it("never repeats a question and never returns more than exist", () => {
        fc.assert(fc.property(fc.array(fc.integer({ min: 0, max: 12 }), { minLength: 1, maxLength: 6 }), fc.integer({ min: 1, max: 30 }), (sizes, count) => {
            const lessons = sizes.map((n, i) => lesson(`l${i}`, n));
            const picked = pickUnitReview(lessons, count);
            const total = sizes.reduce((a, b) => a + b, 0);
            expect(picked).toHaveLength(Math.min(count, total));
            expect(new Set(picked.map((q) => q.question)).size).toBe(picked.length);
            for (const q of picked) expect(q.fromSlug).toBeTruthy();
        }));
    });

    it("puts missed questions first, but leaves some fresh ones", () => {
        const lessons = [lesson("a", 10), lesson("b", 10)];
        const missed = (slug) => Array.from({ length: 10 }, (_, i) => `${slug} q${i}`);
        const picked = pickUnitReview(lessons, 9, missed);
        expect(picked).toHaveLength(9);
        expect(picked.slice(0, 6).every((q) => missed(q.fromSlug).includes(q.question))).toBe(true);
    });

    it("is the same every time for the same unit", () => {
        const lessons = [lesson("a", 9), lesson("b", 9), lesson("c", 9)];
        expect(pickUnitReview(lessons, 8)).toEqual(pickUnitReview(lessons, 8));
    });

    it("handles a unit with no questions", () => {
        expect(pickUnitReview([{ slug: "x", title: "x" }], 8)).toEqual([]);
    });
});

describe("key terms", () => {
    it("ignores malformed entries", () => {
        expect(keyTermsOf({ terms: [{ term: "a", definition: "b" }, { term: 1 }, null] })).toEqual([{ term: "a", definition: "b" }]);
        expect(keyTermsOf({})).toEqual([]);
    });

    it("every written term has a real definition, no repeats within a course, and appears in its unit's lessons", () => {
        for (const course of COURSES) {
            const seen = new Set();
            for (const unit of course.units ?? []) {
                const text = unit.lessons
                    .map((slug) => JSON.stringify(course.subtopics.find((l) => l.slug === slug)))
                    .join(" ")
                    .toLowerCase();
                for (const { term, definition } of keyTermsOf(unit)) {
                    expect(definition.length, `${course.id}: ${term}`).toBeGreaterThan(20);
                    expect(seen.has(term.toLowerCase()), `${course.id}: duplicate "${term}"`).toBe(false);
                    seen.add(term.toLowerCase());
                    expect(text.includes(term.toLowerCase()), `${course.id} "${term}" never appears in "${unit.title}"`).toBe(true);
                }
            }
        }
    });
});
