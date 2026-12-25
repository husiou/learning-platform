import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { solve } from "../src/lessons/alu-logic.js";

const nibble = fc.array(fc.constantFrom(0, 1), { minLength: 4, maxLength: 4 });
const num = (bits) => parseInt(bits.join(""), 2);
const signed = (bits) => num(bits) - (bits[0] ? 16 : 0);
const [Z, N, C, V] = [0, 1, 2, 3];

describe("alu-logic solve (properties)", () => {
    it("ADD gives the sum modulo 16, with Z, N and C from that sum", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const { r, flags } = solve({ op: "ADD", a, b });
            expect(num(r)).toBe((num(a) + num(b)) % 16);
            expect(flags[Z]).toBe(num(r) === 0 ? 1 : 0);
            expect(flags[N]).toBe(r[0]);
            expect(flags[C]).toBe(num(a) + num(b) > 15 ? 1 : 0);
        }));
    });

    it("ADD sets V exactly when the signed sum does not fit in -8..7", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const exact = signed(a) + signed(b);
            expect(solve({ op: "ADD", a, b }).flags[V]).toBe(exact < -8 || exact > 7 ? 1 : 0);
        }));
    });

    it("SUB gives the difference modulo 16", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            expect(num(solve({ op: "SUB", a, b }).r)).toBe(((num(a) - num(b)) % 16 + 16) % 16);
        }));
    });

    it("SUB sets V exactly when the signed difference does not fit in -8..7", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const exact = signed(a) - signed(b);
            expect(solve({ op: "SUB", a, b }).flags[V]).toBe(exact < -8 || exact > 7 ? 1 : 0);
        }));
    });

    it("SUB sets C to 1 exactly when there is no borrow (A >= B unsigned)", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            expect(solve({ op: "SUB", a, b }).flags[C]).toBe(num(a) >= num(b) ? 1 : 0);
        }));
    });

    it("SUB of a number from itself is zero with Z set and no overflow", () => {
        fc.assert(fc.property(nibble, (a) => {
            const { r, flags } = solve({ op: "SUB", a, b: a });
            expect(num(r)).toBe(0);
            expect(flags).toEqual([1, 0, 1, 0]);
        }));
    });

    it("AND is a bitwise and, and never sets C or V", () => {
        fc.assert(fc.property(nibble, nibble, (a, b) => {
            const { r, flags } = solve({ op: "AND", a, b });
            expect(num(r)).toBe(num(a) & num(b));
            expect([flags[C], flags[V]]).toEqual([0, 0]);
        }));
    });
});
