import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { bitsOf, flip, toBinary, toHex, valueOf } from "../src/lessons/bits-logic.js";

const byte = fc.integer({ min: 0, max: 255 });
const bits = fc.array(fc.constantFrom(0, 1), { minLength: 8, maxLength: 8 });

describe("bits-logic (properties)", () => {
    it("bitsOf and valueOf are inverses for every byte", () => {
        fc.assert(fc.property(byte, (n) => {
            expect(valueOf(bitsOf(n))).toBe(n);
        }));
    });

    it("valueOf and bitsOf are inverses for every bit pattern", () => {
        fc.assert(fc.property(bits, (b) => {
            expect(bitsOf(valueOf(b))).toEqual(b);
        }));
    });

    it("flipping a bit twice changes nothing", () => {
        fc.assert(fc.property(bits, fc.nat({ max: 7 }), (b, i) => {
            const state = { bits: b, goal: 0 };
            expect(flip(flip(state, i), i)).toEqual(state);
        }));
    });

    it("flipping bit i changes the value by exactly its weight", () => {
        fc.assert(fc.property(bits, fc.nat({ max: 7 }), (b, i) => {
            const before = valueOf(b);
            const after = valueOf(flip({ bits: b, goal: 0 }, i).bits);
            expect(Math.abs(after - before)).toBe(2 ** (7 - i));
        }));
    });

    it("the hex text parses back to the value, always two digits", () => {
        fc.assert(fc.property(bits, (b) => {
            expect(toHex(b)).toMatch(/^[0-9A-F]{2}$/);
            expect(parseInt(toHex(b), 16)).toBe(valueOf(b));
        }));
    });

    it("the binary text parses back to the value", () => {
        fc.assert(fc.property(bits, (b) => {
            expect(parseInt(toBinary(b).replace(" ", ""), 2)).toBe(valueOf(b));
        }));
    });
});
