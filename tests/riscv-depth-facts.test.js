import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { riscVAssemblyBasics as lesson } from "../src/courses/intro-electronics/risc-v-assembly-basics.js";
import { init, run } from "../src/sim/riscv.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

const SUM_LOOP = [
    { op: "lw", rd: 5, rs1: 10, imm: 0 },
    { op: "add", rd: 12, rs1: 12, rs2: 5 },
    { op: "addi", rd: 10, rs1: 10, imm: 4 },
    { op: "bne", rs1: 10, rs2: 11, target: 0 },
    { op: "halt" }
];
const start = () => init({ 10: 0, 11: 16 }, { 0: 3, 4: 5, 8: 2, 12: 6 });

describe("RISC-V lesson: the added programs", () => {
    it("the array sum loop: per-pass pointer and sum, the total and the instruction count", () => {
        const { trace, final } = run(SUM_LOOP, start());
        const atBranch = trace.filter((t) => t.ins.op === "bne").map((t) => [t.after.regs[10], t.after.regs[12]]);
        find("loop-array-trace").rows.forEach((row, i) => {
            expect(Number(answerOf(row[1]))).toBe(atBranch[i][0]);
            expect(Number(answerOf(row[2]))).toBe(atBranch[i][1]);
        });
        expect(final.regs[12]).toBe(16);
        expect(trace.length - 1).toBe(Number(find("loop-instructions").answers[0])); // everything before the halt
    });

    it("the loop sums any four words (property)", () => {
        fc.assert(fc.property(fc.array(fc.integer({ min: -1000, max: 1000 }), { minLength: 4, maxLength: 4 }), (words) => {
            const mem = Object.fromEntries(words.map((w, i) => [i * 4, w]));
            const { final } = run(SUM_LOOP, init({ 10: 0, 11: 16 }, mem));
            expect(final.regs[12]).toBe(words.reduce((a, b) => a + b, 0));
        }));
    });

    it("shift-and-add multiplies by ten for any value, and two shifts do times six", () => {
        const times10 = [
            { op: "slli", rd: 6, rs1: 5, imm: 3 },
            { op: "slli", rd: 7, rs1: 5, imm: 1 },
            { op: "add", rd: 8, rs1: 6, rs2: 7 },
            { op: "halt" }
        ];
        expect(run(times10, init({ 5: 7 })).final.regs[8]).toBe(Number(find("times-ten").answers[0]));
        fc.assert(fc.property(fc.integer({ min: -100000, max: 100000 }), (x) => {
            expect(run(times10, init({ 5: x })).final.regs[8]).toBe(x * 10);
        }));
        const ones = (6).toString(2).split("").filter((c) => c === "1").length;
        expect(ones).toBe(Number(find("times-six-shifts").answers[0]));
        const times6 = [
            { op: "slli", rd: 6, rs1: 5, imm: 2 },
            { op: "slli", rd: 7, rs1: 5, imm: 1 },
            { op: "add", rd: 8, rs1: 6, rs2: 7 },
            { op: "halt" }
        ];
        expect(run(times6, init({ 5: 9 })).final.regs[8]).toBe(54);
    });

    it("the pseudo-instruction expansions behave as the lesson says", () => {
        const neg = [{ op: "sub", rd: 7, rs1: 0, rs2: 5 }, { op: "halt" }];
        expect(run(neg, init({ 5: 42 })).final.regs[7]).toBe(-42);
        expect(find("neg-expansion").answers).toContain("x0");
        const nop = [{ op: "addi", rd: 0, rs1: 0, imm: 0 }, { op: "halt" }];
        const before = init({ 5: 1, 6: 2 });
        expect(run(nop, before).final.regs).toEqual(before.regs);
        const mv = [{ op: "addi", rd: 6, rs1: 5, imm: 0 }, { op: "halt" }];
        expect(run(mv, init({ 5: 77 })).final.regs[6]).toBe(77);
        const li = [{ op: "addi", rd: 5, rs1: 0, imm: 7 }, { op: "halt" }];
        expect(run(li, init()).final.regs[5]).toBe(7);
    });
});
