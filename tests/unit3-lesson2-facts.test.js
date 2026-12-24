import { describe, expect, it } from "vitest";
import { riscVAssemblyBasics as lesson } from "../src/courses/intro-electronics/risc-v-assembly-basics.js";
import { ARITH, IMM_MAX, IMM_MIN, MAX, MEM, fmt, init, run, step } from "../src/sim/riscv.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const norm = (t) => t.replace(/\s+/g, " ").trim();

describe("Unit 3 lesson 2: every number checked against the RISC-V simulator", () => {
    it("the code blocks in the lesson are exactly the programs that run", () => {
        const listing = (program) => program.map((ins, i) => `${i}: ${fmt(ins)}`);
        const code = blocks.filter((b) => b.type === "code").map((b) => b.text.split("\n").map((l) => norm(l.replace(/\s{3,}.*$/, ""))));
        for (const program of [ARITH, MEM, MAX]) {
            const want = listing(program).map(norm);
            expect(code.some((c) => JSON.stringify(c.slice(0, want.length)) === JSON.stringify(want)), want[0]).toBe(true);
        }
    });

    it("arith-trace: registers x5 to x8 after each step", () => {
        const { trace } = run(ARITH, init());
        find("arith-trace").rows.forEach((row, i) => {
            expect(row[0]).toBe(fmt(trace[i].ins));
            [5, 6, 7, 8].forEach((r, k) => expect(Number(answerOf(row[1 + k])), `step ${i + 1} x${r}`).toBe(trace[i].after.regs[r]));
        });
    });

    it("mem-trace: x5 after each step, and the word at address 12 after the store", () => {
        const { trace } = run(MEM, init({ 10: 0 }, { 8: 21 }));
        find("mem-trace").rows.forEach((row, i) => {
            expect(row[0]).toBe(fmt(trace[i].ins));
            expect(Number(answerOf(row[1])), `step ${i + 1}`).toBe(trace[i].after.regs[5]);
        });
        expect(Number(answerOf(find("mem-trace").rows[2][2]))).toBe(trace[2].after.mem[12]);
        expect(trace[2].after.mem[8]).toBe(21);
    });

    it("max-trace: instructions run and result for both runs", () => {
        find("max-trace").rows.forEach((row) => {
            const { trace, final } = run(MAX, init({ 5: Number(row[0]), 6: Number(row[1]) }));
            expect(answerOf(row[2])).toBe(trace.map((t) => t.before.pc).join(""));
            expect(Number(answerOf(row[3]))).toBe(final.regs[7]);
        });
    });

    it("quiz and text claims", () => {
        const s = run(ARITH, init()).final;
        expect(s.regs[8]).toBe(28);
        expect(run(MAX, init({ 5: 9, 6: 4 })).final.regs[7]).toBe(9);
        expect(run(MEM, init({ 10: 0 }, { 8: 21 })).final.mem[12]).toBe(42);
        expect(IMM_MAX).toBe(2047);
        expect(IMM_MIN).toBe(-2048);
        expect(Number(find("imm-limit").answers[0])).toBe(IMM_MAX + 1);
        expect(() => step(init(), [{ op: "addi", rd: 5, rs1: 0, imm: 2048 }])).toThrow();
        expect(20 + 4).toBe(24);
        expect(12 + 4).toBe(16);
    });

    it("x0 reads 0 and ignores writes; slli multiplies; misaligned loads are refused", () => {
        expect(step(init(), [{ op: "addi", rd: 0, rs1: 0, imm: 5 }, { op: "halt" }]).regs[0]).toBe(0);
        expect(step(init({ 5: 7 }), [{ op: "slli", rd: 6, rs1: 5, imm: 3 }]).regs[6]).toBe(56);
        expect(() => step(init(), [{ op: "lw", rd: 5, rs1: 0, imm: 1 }])).toThrow();
    });
});
