import { describe, expect, it } from "vitest";
import { bitOperationsInC as lesson } from "../src/courses/intro-electronics/lessons/bit-operations-in-c.js";
import * as b from "../src/sim/cbits.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((x) => x.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const A = 0b11001010;
const B = 0b10101100;

describe("Unit 4 lesson 3: every number checked", () => {
    it("ops-trace and the code block agree with the operators", () => {
        const want = [b.and(A, B), b.or(A, B), b.xor(A, B), b.not(A, 8), b.shl(A, 2, 8)].map((v) => b.binary(v, 8));
        find("ops-trace").rows.forEach((row, i) => expect(answerOf(row[1]), row[0]).toBe(want[i]));
        const text = blocks.find((x) => x.type === "code").text.replace(/\s+/g, " ");
        for (const v of [...want, b.binary(b.shr(A, 2), 8)]) expect(text, v).toContain(v);
        expect(b.shl(5, 3, 8)).toBe(Number(find("shift-value").answers[0]));
    });

    it("mask-trace: set, clear and toggle from 00010001", () => {
        const x = 0b00010001;
        const want = [b.setBit(x, 3), b.clearBit(x, 8, 0), b.toggleBit(x, 4)].map((v) => b.binary(v, 8));
        find("mask-trace").rows.forEach((row, i) => expect(answerOf(row[1]), row[0]).toBe(want[i]));
    });

    it("the four moves work for every bit position", () => {
        for (let i = 0; i < 8; i++) for (const x of [0, 0xff, 0b10110101]) {
            expect(b.testBit(b.setBit(x, i), i)).toBe(1);
            expect(b.testBit(b.clearBit(x, 8, i), i)).toBe(0);
            expect(b.toggleBit(b.toggleBit(x, i), i)).toBe(x);
            expect(b.setBit(x, i) & ~(1 << i) & 0xff).toBe(x & ~(1 << i) & 0xff);
        }
    });

    it("permissions and IP packing", () => {
        const mode = 0o754;
        expect(mode).toBe(492);
        expect(b.field(mode, 3, 3)).toBe(Number(find("group-perm").answers[0]));
        expect(mode & 7).toBe(4);
        expect(b.packIp(192, 168, 1, 10)).toBe(Number(find("ip-pack").answers[0]));
        expect(b.unpackIp(b.packIp(192, 168, 1, 10))).toEqual([192, 168, 1, 10]);
        expect(192 * 16777216 + 168 * 65536 + 256 + 10).toBe(3232235786);
    });

    it("the diagram example: x = 10110101, mask 0x38 keeps bits 5 to 3, and shifting gives 6", () => {
        const x = 0b10110101;
        expect(0x38).toBe(0b00111000);
        expect(b.binary(x & 0x38, 8)).toBe("00110000");
        expect(b.field(x, 3, 3)).toBe(6);
        expect(b.binary(b.shr(x & 0x38, 3), 8)).toBe("00000110");
    });
});
