import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { IMM_MAX, IMM_MIN, init, run, step } from "../src/sim/riscv.js";

const reg = fc.integer({ min: 1, max: 31 });
const small = fc.integer({ min: -100000, max: 100000 });
const imm = fc.integer({ min: IMM_MIN, max: IMM_MAX });
const halt = { op: "halt" };

describe("RISC-V simulator (properties)", () => {
    it("x0 always reads 0, whatever is written to it", () => {
        fc.assert(fc.property(small, small, imm, (a, b, i) => {
            const program = [{ op: "addi", rd: 0, rs1: 0, imm: i }, { op: "add", rd: 0, rs1: 5, rs2: 6 }, halt];
            const { final } = run(program, init({ 5: a, 6: b }));
            expect(final.regs[0]).toBe(0);
        }));
    });

    it("add then sub of the same register gets back the start", () => {
        fc.assert(fc.property(small, small, reg, reg, (a, b, rd1, rd2) => {
            fc.pre(rd1 !== rd2 && ![5, 6].includes(rd1) && ![5, 6].includes(rd2));
            const program = [
                { op: "add", rd: rd1, rs1: 5, rs2: 6 },
                { op: "sub", rd: rd2, rs1: rd1, rs2: 6 },
                halt
            ];
            const { final } = run(program, init({ 5: a, 6: b }));
            expect(final.regs[rd2]).toBe(a);
        }));
    });

    it("addi adds the immediate, and an immediate outside 12 bits is refused", () => {
        fc.assert(fc.property(small, imm, (a, i) => {
            const { final } = run([{ op: "addi", rd: 7, rs1: 5, imm: i }, halt], init({ 5: a }));
            expect(final.regs[7]).toBe((a + i) | 0);
        }));
        fc.assert(fc.property(fc.integer({ min: IMM_MAX + 1, max: IMM_MAX + 5000 }), (i) => {
            expect(() => step(init(), [{ op: "addi", rd: 7, rs1: 0, imm: i }])).toThrow();
        }));
    });

    it("slli by n multiplies by 2^n", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 1000 }), fc.integer({ min: 0, max: 10 }), (a, n) => {
            const { final } = run([{ op: "slli", rd: 7, rs1: 5, imm: n }, halt], init({ 5: a }));
            expect(final.regs[7]).toBe(a * 2 ** n);
        }));
    });

    it("a stored word loads back, and no other address changes", () => {
        fc.assert(fc.property(small, fc.integer({ min: 0, max: 100 }), fc.integer({ min: 0, max: 100 }), (v, a, b) => {
            fc.pre(a !== b);
            const program = [
                { op: "sw", rs2: 5, rs1: 0, imm: a * 4 },
                { op: "lw", rd: 7, rs1: 0, imm: a * 4 },
                { op: "lw", rd: 8, rs1: 0, imm: b * 4 },
                halt
            ];
            const { final } = run(program, init({ 5: v }));
            expect(final.regs[7]).toBe(v);
            expect(final.regs[8]).toBe(0);
        }));
    });

    it("a word access at an address that is not a multiple of 4 is refused", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 100 }), fc.constantFrom(1, 2, 3), (k, off) => {
            expect(() => step(init({ 10: 0 }), [{ op: "lw", rd: 5, rs1: 10, imm: k * 4 + off }])).toThrow(/misaligned/);
        }));
    });

    it("branches go to the target exactly when their condition holds", () => {
        fc.assert(fc.property(small, small, (a, b) => {
            const taken = (op) => step(init({ 5: a, 6: b }), [{ op, rs1: 5, rs2: 6, target: 9 }]).pc === 9;
            expect(taken("beq")).toBe(a === b);
            expect(taken("bne")).toBe(a !== b);
            expect(taken("blt")).toBe(a < b);
        }));
    });

    it("stepping never changes the state it was given", () => {
        fc.assert(fc.property(small, small, (a, b) => {
            const start = init({ 5: a, 6: b }, { 0: 7 });
            const copy = structuredClone(start);
            step(start, [{ op: "add", rd: 7, rs1: 5, rs2: 6 }]);
            expect(start).toEqual(copy);
        }));
    });

    it("the program counter moves on by one unless a branch is taken", () => {
        fc.assert(fc.property(small, small, (a, b) => {
            expect(step(init({ 5: a, 6: b }), [{ op: "add", rd: 7, rs1: 5, rs2: 6 }]).pc).toBe(1);
        }));
    });

    it("a counting loop runs exactly n times", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 40 }), (n) => {
            // x5 counts up from 0 until it equals x6 = n; x7 counts how many passes happened.
            const program = [
                { op: "beq", rs1: 5, rs2: 6, target: 4 },
                { op: "addi", rd: 5, rs1: 5, imm: 1 },
                { op: "addi", rd: 7, rs1: 7, imm: 1 },
                { op: "beq", rs1: 0, rs2: 0, target: 0 },
                halt
            ];
            const { final } = run(program, init({ 6: n }));
            expect(final.regs[7]).toBe(n);
            expect(final.halted).toBe(true);
        }));
    });
});
