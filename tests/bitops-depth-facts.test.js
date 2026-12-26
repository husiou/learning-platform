import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { bitOperationsInC as lesson } from "../src/courses/intro-electronics/lessons/bit-operations-in-c.js";
import { binary, field, not } from "../src/sim/cbits.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const popcount = (x) => { let n = 0; for (; x; x &= x - 1) n++; return n; };

describe("bit operations lesson: the added idioms", () => {
    it("x & (x - 1) clears exactly the lowest 1 bit, and is zero only for powers of two (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 2 ** 30 }), (x) => {
            const lowest = x & -x;
            expect(x & (x - 1)).toBe(x - lowest);
            expect((x & (x - 1)) === 0).toBe(Number.isInteger(Math.log2(x)));
        }));
    });

    it("the popcount loop runs once per 1 bit", () => {
        expect(popcount(180)).toBe(Number(find("popcount").answers[0]));
        fc.assert(fc.property(fc.integer({ min: 0, max: 2 ** 30 }), (x) => {
            expect(popcount(x)).toBe(x.toString(2).split("").filter((c) => c === "1").length);
        }));
    });

    it("rounding up to a multiple of 8 and the idiom table", () => {
        const [a, b, c, d] = find("idiom-trace").rows.map((r) => Number(answerOf(r[2])));
        expect([96 & 95, 64 & 63, (13 + 7) & ~7, (17 + 7) & ~7]).toEqual([a, b, c, d]);
        fc.assert(fc.property(fc.integer({ min: 0, max: 100000 }), (x) => {
            const up = (x + 7) & ~7;
            expect(up % 8).toBe(0);
            expect(up).toBeGreaterThanOrEqual(x);
            expect(up - x).toBeLessThan(8);
        }));
    });

    it("8-bit two's complement: ~5 + 1 is 251, and -x equals ~x + 1 for every byte", () => {
        expect((not(5, 8) + 1) & 255).toBe(Number(find("negate-8bit").answers[0]));
        for (let x = 0; x < 256; x++) expect((not(x, 8) + 1) & 255).toBe((256 - x) & 255);
    });

    it("the == versus & precedence trap, and clearing a flag", () => {
        const READ = 1, WRITE = 2, EXEC = 4;
        const flags = READ | EXEC;
        expect(flags & (EXEC === 0 ? 1 : 0)).toBe(0); // how C parses flags & EXEC == 0
        expect((flags & EXEC) === 0).toBe(false);
        expect(flags & WRITE).toBe(0);
        expect(flags & ~EXEC).toBe(Number(find("flags-after-clear").answers[0]));
    });

    it("writing a field into a register, step by step", () => {
        const reg = 0xb5, low = 2, width = 3, value = 0b010;
        const mask = ((1 << width) - 1) << low;
        const cleared = reg & ~mask & 0xff;
        const steps = find("field-write-trace").rows.map((r) => answerOf(r[1]));
        expect(field(reg, low, width)).toBe(0b101);
        expect(steps[1]).toBe(binary(mask, 8));
        expect(steps[2]).toBe(binary(cleared, 8));
        expect(steps[3]).toBe(binary(value << low, 8));
        expect(steps[4]).toBe(binary(cleared | (value << low), 8));
        expect(cleared | (value << low)).toBe(0xa9);
    });

    it("field write leaves other bits alone and reads back the value (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 255 }), fc.integer({ min: 0, max: 7 }), fc.integer({ min: 0, max: 5 }), (reg, v, low) => {
            const mask = 7 << low;
            const out = ((reg & ~mask) | (v << low)) & 0xff;
            expect(field(out, low, 3)).toBe(v);
            expect(out & ~mask & 0xff).toBe(reg & ~mask & 0xff);
        }));
    });
});
