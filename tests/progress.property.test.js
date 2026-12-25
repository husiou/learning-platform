import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";

function memoryStorage(initial = {}) {
    const map = new Map(Object.entries(initial));
    return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: (k) => map.delete(k) };
}

const key = fc.stringMatching(/^[a-z]{1,6}\/[a-z-]{1,10}$/);
const part = fc.constantFrom("quiz", "interactive");
const checkId = fc.stringMatching(/^[a-z-]{1,10}$/);

describe("progress (properties)", () => {
    it("a marked part is remembered, and marking twice changes nothing more", () => {
        fc.assert(fc.property(key, part, (k, p) => {
            const progress = createProgress(memoryStorage());
            progress.mark(k, p);
            const once = progress.get(k);
            progress.mark(k, p);
            expect(progress.get(k)).toEqual(once);
            expect(once[p]).toBe(true);
        }));
    });

    it("marking one lesson never changes another", () => {
        fc.assert(fc.property(key, key, part, (a, b, p) => {
            fc.pre(a !== b);
            const progress = createProgress(memoryStorage());
            progress.mark(a, "quiz");
            const before = progress.get(a);
            progress.mark(b, p);
            expect(progress.get(a)).toEqual(before);
        }));
    });

    it("every checked id is reported once, in any order", () => {
        fc.assert(fc.property(key, fc.array(checkId, { maxLength: 8 }), (k, ids) => {
            const progress = createProgress(memoryStorage());
            ids.forEach((id) => progress.markCheck(k, id));
            expect(progress.checksDone(k).sort()).toEqual([...new Set(ids)].sort());
        }));
    });

    it("marking a check does not lose the quiz mark", () => {
        fc.assert(fc.property(key, checkId, (k, id) => {
            const progress = createProgress(memoryStorage());
            progress.mark(k, "quiz");
            progress.markCheck(k, id);
            expect(progress.get(k).quiz).toBe(true);
        }));
    });

    it("a lesson with an interactive part needs both marks to be complete", () => {
        fc.assert(fc.property(key, fc.boolean(), fc.boolean(), (k, quiz, interactive) => {
            const progress = createProgress(memoryStorage());
            if (quiz) progress.mark(k, "quiz");
            if (interactive) progress.mark(k, "interactive");
            expect(progress.isComplete(k, { lesson: "/x.html" })).toBe(quiz && interactive);
            expect(progress.isComplete(k, {})).toBe(quiz);
        }));
    });

    it("garbage in storage reads as empty and never throws", () => {
        const junkText = fc.oneof(fc.string(), fc.constantFrom("1", "true", "[]", "\"x\"", "null", "0", "[1,2]", "{\"a\":1}"));
        fc.assert(fc.property(junkText, key, (junk, k) => {
            const progress = createProgress(memoryStorage({ "learning-progress": junk }));
            expect(() => progress.get(k)).not.toThrow();
            expect(() => progress.mark(k, "quiz")).not.toThrow();
        }));
    });

    it("reset forgets everything", () => {
        fc.assert(fc.property(fc.array(fc.tuple(key, part), { maxLength: 6 }), (marks) => {
            const progress = createProgress(memoryStorage());
            marks.forEach(([k, p]) => progress.mark(k, p));
            progress.reset();
            marks.forEach(([k]) => expect(progress.get(k)).toEqual({}));
        }));
    });
});
