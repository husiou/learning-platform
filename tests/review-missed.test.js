import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { pickReview } from "../src/review.js";

const lesson = (slug, n) => ({ slug, title: slug.toUpperCase(), quiz: Array.from({ length: n }, (_, i) => ({ question: `${slug} q${i}`, choices: ["a", "b"], answer: 0, explanation: "x" })) });
const course = { subtopics: [lesson("a", 5), lesson("b", 5), lesson("c", 5), lesson("d", 5), lesson("e", 5)] };
const target = course.subtopics[4];
const memory = () => {
    const map = new Map();
    return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: (k) => map.delete(k) };
};

describe("review with missed questions", () => {
    it("is unchanged when nothing was missed", () => {
        expect(pickReview(course, target, 4, () => [])).toEqual(pickReview(course, target));
    });

    it("puts a missed question into the review", () => {
        const missed = (slug) => (slug === "b" ? ["b q3"] : []);
        const picked = pickReview(course, target, 4, missed);
        expect(picked.map((q) => q.question)).toContain("b q3");
        expect(picked[0].question).toBe("b q3");
    });

    it("still has no repeats and the usual number of questions", () => {
        const missed = (slug) => (slug === "a" ? ["a q0", "a q1"] : slug === "c" ? ["c q2"] : []);
        const picked = pickReview(course, target, 4, missed);
        expect(picked).toHaveLength(4);
        expect(new Set(picked.map((q) => q.question)).size).toBe(4);
    });

    it("brings back at most count - 1 missed questions, so something new is always mixed in", () => {
        const missed = (slug) => (slug === "a" ? Array.from({ length: 5 }, (_, i) => `a q${i}`) : []);
        const picked = pickReview(course, target, 4, missed);
        expect(picked).toHaveLength(4);
        expect(picked.slice(0, 3).every((q) => q.fromSlug === "a")).toBe(true);
        expect(picked[3].question).not.toBe(picked[0].question);
    });

    it("ignores a missed question that no longer exists", () => {
        const picked = pickReview(course, target, 4, () => ["a question that was deleted"]);
        expect(picked).toEqual(pickReview(course, target));
    });

    it("says which lesson each question came from", () => {
        for (const q of pickReview(course, target, 4, (slug) => (slug === "b" ? ["b q1"] : []))) {
            expect(q.question.startsWith(q.fromSlug)).toBe(true);
        }
    });

    it("never repeats a question or returns more than asked, for any set of misses", () => {
        fc.assert(fc.property(fc.array(fc.tuple(fc.constantFrom("a", "b", "c", "d"), fc.nat({ max: 6 })), { maxLength: 12 }), fc.integer({ min: 1, max: 8 }), (misses, count) => {
            const missed = (slug) => misses.filter(([s]) => s === slug).map(([s, i]) => `${s} q${i}`);
            const picked = pickReview(course, target, count, missed);
            expect(picked.length).toBeLessThanOrEqual(count);
            expect(new Set(picked.map((q) => q.question)).size).toBe(picked.length);
        }));
    });
});

describe("remembering missed questions", () => {
    it("a miss is remembered until the question is answered correctly", () => {
        const p = createProgress(memory());
        p.setMissed("net/a", "q1", true);
        p.setMissed("net/a", "q2", true);
        expect(p.missedQuestions("net/a").sort()).toEqual(["q1", "q2"]);
        p.setMissed("net/a", "q1", false);
        expect(p.missedQuestions("net/a")).toEqual(["q2"]);
    });

    it("missing a question does not disturb the quiz or check marks", () => {
        const p = createProgress(memory());
        p.mark("net/a", "quiz");
        p.markCheck("net/a", "c1");
        p.setMissed("net/a", "q1", true);
        expect(p.get("net/a").quiz).toBe(true);
        expect(p.checksDone("net/a")).toEqual(["c1"]);
    });

    it("setting the same state twice is the same as once", () => {
        fc.assert(fc.property(fc.string({ minLength: 1, maxLength: 12 }), fc.boolean(), (q, missed) => {
            const p = createProgress(memory());
            p.setMissed("k/l", q, missed);
            const once = p.missedQuestions("k/l");
            p.setMissed("k/l", q, missed);
            expect(p.missedQuestions("k/l")).toEqual(once);
        }));
    });
});
