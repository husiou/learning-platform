import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { shuffleChoices } from "../src/quiz/shuffle.js";

// Plain words only, so no generated choice can look like "all of the above" and be left unshuffled on purpose.
const word = fc.stringMatching(/^[a-z]{1,8}$/);
const item = fc
    .record({
        question: fc.string({ minLength: 1 }),
        choices: fc.uniqueArray(word, { minLength: 2, maxLength: 6 })
    })
    .chain((base) =>
        fc.nat({ max: base.choices.length - 1 }).map((answer) => ({
            ...base,
            answer,
            feedback: base.choices.map((_, i) => `feedback ${i}`)
        }))
    );

describe("shuffleChoices (properties)", () => {
    it("keeps the same set of choices", () => {
        fc.assert(
            fc.property(item, fc.string(), (it_, key) => {
                const out = shuffleChoices(it_, key);
                expect([...out.choices].sort()).toEqual([...it_.choices].sort());
            })
        );
    });

    it("the answer index still points at the right answer", () => {
        fc.assert(
            fc.property(item, fc.string(), (it_, key) => {
                const out = shuffleChoices(it_, key);
                expect(out.choices[out.answer]).toBe(it_.choices[it_.answer]);
            })
        );
    });

    it("each feedback line stays with its choice", () => {
        fc.assert(
            fc.property(item, fc.string(), (it_, key) => {
                const out = shuffleChoices(it_, key);
                out.choices.forEach((choice, i) => {
                    expect(out.feedback[i]).toBe(it_.feedback[it_.choices.indexOf(choice)]);
                });
            })
        );
    });

    it("gives the same order every time for the same question and key", () => {
        fc.assert(
            fc.property(item, fc.string(), (it_, key) => {
                expect(shuffleChoices(it_, key)).toEqual(shuffleChoices(it_, key));
            })
        );
    });

    it("does not change its input", () => {
        fc.assert(
            fc.property(item, fc.string(), (it_, key) => {
                const copy = structuredClone(it_);
                shuffleChoices(it_, key);
                expect(it_).toEqual(copy);
            })
        );
    });

    it("leaves a question alone when a choice points at the others", () => {
        const positional = { question: "q", choices: ["a", "All of the above", "b"], answer: 1 };
        expect(shuffleChoices(positional, "k")).toBe(positional);
    });
});
