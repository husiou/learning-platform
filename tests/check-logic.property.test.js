import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { normalise, sameAnswer } from "../src/quiz/check-logic.js";

const text = fc.string({ maxLength: 20 });

describe("normalise and sameAnswer (properties)", () => {
    it("normalise is idempotent", () => {
        fc.assert(fc.property(text, (t) => {
            expect(normalise(normalise(t))).toBe(normalise(t));
        }));
    });

    it("ignores case and surrounding or inner spaces", () => {
        fc.assert(
            fc.property(text, (t) => {
                expect(sameAnswer(`  ${t.toUpperCase()} `, t.toLowerCase())).toBe(true);
            })
        );
    });

    it("an answer always matches itself", () => {
        fc.assert(fc.property(text, (t) => {
            expect(sameAnswer(t, t)).toBe(true);
        }));
    });

    it("is symmetric", () => {
        fc.assert(fc.property(text, text, (a, b) => {
            expect(sameAnswer(a, b)).toBe(sameAnswer(b, a));
        }));
    });

    it("a decimal matches the same number with trailing zeros", () => {
        fc.assert(
            fc.property(fc.integer({ min: -1000, max: 1000 }), fc.integer({ min: 1, max: 5 }), (n, zeros) => {
                expect(sameAnswer(`${n}.${"0".repeat(zeros)}`, String(n))).toBe(true);
                expect(sameAnswer(String(n), `${n}.${"0".repeat(zeros)}`)).toBe(true);
            })
        );
    });

    it("whole numbers with different digits never match, even when equal in value", () => {
        fc.assert(
            fc.property(fc.integer({ min: 0, max: 255 }), fc.integer({ min: 1, max: 4 }), (n, pad) => {
                // "0101" and "101" are different bit patterns, not the same number.
                expect(sameAnswer("0".repeat(pad) + n, String(n))).toBe(false);
            })
        );
    });
});
