import { describe, expect, it } from "vitest";
import { bitOperationsInC as lesson } from "../src/courses/intro-electronics/lessons/bit-operations-in-c.js";
import * as b from "../src/sim/cbits.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((x) => x.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const A = 0b11001010;
const B = 0b10101100;

describe("Unit 4 lesson 5 (bit operations): every number checked", () => {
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
        }
    });

    it("the == versus & precedence trap, and clearing a flag", () => {
        const READ = 1, WRITE = 2, EXEC = 4;
        const flags = READ | EXEC;
        expect(flags & (EXEC === 0 ? 1 : 0)).toBe(0);
        expect((flags & EXEC) === 0).toBe(false);
        expect(flags & WRITE).toBe(0);
        expect(flags & ~EXEC).toBe(Number(find("flags-after-clear").answers[0]));
        expect(1 << 4).toBe(16);
    });
});
