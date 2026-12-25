import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { add4, signed, toBits } from "../src/lessons/overflow-logic.js";

const nibble = fc.array(fc.constantFrom(0, 1), { minLength: 4, maxLength: 4 });

describe("overflow-logic add4 (properties)", () => {
    it("the sum is the true sum modulo 16", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const unsigned = (x) => parseInt(x.join(""), 2);
            expect(unsigned(add4(a, b).sum)).toBe((unsigned(a) + unsigned(b)) % 16);
        }));
    });

    it("carry means the unsigned sum does not fit in four bits", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const unsigned = (x) => parseInt(x.join(""), 2);
            expect(add4(a, b).carry).toBe(unsigned(a) + unsigned(b) > 15);
        }));
    });

    it("overflow means the signed sum does not fit in -8..7", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const exact = signed(a) + signed(b);
            expect(add4(a, b).overflow).toBe(exact < -8 || exact > 7);
        }));
    });

    it("overflow never happens when the operands have different signs", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            fc.pre(a[0] !== b[0]);
            expect(add4(a, b).overflow).toBe(false);
        }));
    });

    it("without overflow the signed result is the exact signed sum", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const r = add4(a, b);
            fc.pre(!r.overflow);
            expect(signed(r.sum)).toBe(signed(a) + signed(b));
        }));
    });

    it("addition is commutative", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            expect(add4(a, b)).toEqual(add4(b, a));
        }));
    });

    it("signed and toBits agree on every value from -8 to 7", () => {
        fc.assert(fc.property(fc.integer({ min: -8, max: 7 }), (n) => {
            expect(signed(toBits(n))).toBe(n);
        }));
    });
});
