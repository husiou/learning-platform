import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { fieldsAndBitIdioms as lesson } from "../src/courses/intro-electronics/lessons/fields-and-bit-idioms.js";
import { binary, field, not } from "../src/sim/cbits.js";
import * as b from "../src/sim/cbits.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((x) => x.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const popcount = (x) => { let n = 0; for (; x; x &= x - 1) n++; return n; };

describe("Fields, idioms and registers lesson: every number checked", () => {
    it("permissions and IP packing, and the diagram example", () => {
        expect(b.field(0o754, 3, 3)).toBe(Number(find("group-perm").answers[0]));
        expect(b.packIp(192, 168, 1, 10)).toBe(Number(find("ip-pack").answers[0]));
        expect(b.unpackIp(b.packIp(192, 168, 1, 10))).toEqual([192, 168, 1, 10]);
        const x = 0b10110101;
        expect(b.binary(x & 0x38, 8)).toBe("00110000");
        expect(b.field(x, 3, 3)).toBe(6);
    });

    it("x & (x - 1) clears exactly the lowest 1 bit, and is zero only for powers of two (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 2 ** 30 }), (x) => {
            expect(x & (x - 1)).toBe(x - (x & -x));
            expect((x & (x - 1)) === 0).toBe(Number.isInteger(Math.log2(x)));
        }));
    });

    it("the popcount loop, rounding up, and two's complement", () => {
        expect(popcount(180)).toBe(Number(find("popcount").answers[0]));
        expect((17 + 7) & ~7).toBe(Number(find("round-up").answers[0]));
        expect((13 + 7) & ~7).toBe(16);
        fc.assert(fc.property(fc.integer({ min: 0, max: 100000 }), (x) => {
            const up = (x + 7) & ~7;
            expect(up % 8).toBe(0);
            expect(up - x).toBeLessThan(8);
        }));
        expect((not(5, 8) + 1) & 255).toBe(Number(find("negate-8bit").answers[0]));
        for (let x = 0; x < 256; x++) expect((not(x, 8) + 1) & 255).toBe((256 - x) & 255);
    });

    it("writing a field into a register, step by step, and it leaves other bits alone (property)", () => {
        const reg = 0xb5, low = 2, value = 0b010;
        const mask = 7 << low;
        const cleared = reg & ~mask & 0xff;
        const steps = find("field-write-trace").rows.map((r) => answerOf(r[1]));
        expect(field(reg, low, 3)).toBe(0b101);
        expect(steps[1]).toBe(binary(mask, 8));
        expect(steps[2]).toBe(binary(cleared, 8));
        expect(steps[3]).toBe(binary(value << low, 8));
        expect(steps[4]).toBe(binary(cleared | (value << low), 8));
        expect(cleared | (value << low)).toBe(0xa9);
        fc.assert(fc.property(fc.integer({ min: 0, max: 255 }), fc.integer({ min: 0, max: 7 }), fc.integer({ min: 0, max: 5 }), (r, v, l) => {
            const m = 7 << l;
            const out = ((r & ~m) | (v << l)) & 0xff;
            expect(field(out, l, 3)).toBe(v);
            expect(out & ~m & 0xff).toBe(r & ~m & 0xff);
        }));
    });
});
