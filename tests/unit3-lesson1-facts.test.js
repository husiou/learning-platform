import { describe, expect, it } from "vitest";
import { machineStateAndTheIsa as lesson } from "../src/courses/intro-electronics/machine-state-and-the-isa.js";
import { LOOP, START, STRAIGHT, describe as text, run, step } from "../src/sim/toycpu.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 3 lesson 1: every number checked against the toy processor", () => {
    it("the code blocks in the lesson are exactly the programs the simulator runs", () => {
        const listing = (program) => program.map((ins, i) => `${i}:  ${text(ins)}`);
        const code = blocks.filter((b) => b.type === "code").map((b) => b.text.split("\n").map((l) => l.replace(/\s+/g, " ").trim()));
        const normal = (lines) => lines.map((l) => l.replace(/\s+/g, " ").replace(/, /g, ", ").trim());
        expect(code.some((c) => JSON.stringify(c) === JSON.stringify(normal(listing(STRAIGHT))))).toBe(true);
        expect(code.some((c) => JSON.stringify(c) === JSON.stringify(normal(listing(LOOP))))).toBe(true);
    });

    it("straight-trace: PC, instruction text and registers after each step", () => {
        const { trace } = run(STRAIGHT);
        find("straight-trace").rows.forEach((row, i) => {
            expect(Number(row[0]), `row ${i} pc`).toBe(trace[i].before.pc);
            expect(row[1], `row ${i} instruction`).toBe(text(trace[i].ins));
            [1, 2, 3].forEach((r, k) => expect(Number(answerOf(row[2 + k])), `row ${i} r${r}`).toBe(trace[i].after.regs[r]));
        });
    });

    it("final r1 of the straight program, and its step count", () => {
        const { final, trace } = run(STRAIGHT);
        expect(final.regs[1]).toBe(Number(find("final-r1").answers[0]));
        expect(trace.length).toBe(5);
    });

    it("loop-trace: registers after each pass (after ADDI)", () => {
        const { trace } = run(LOOP);
        const afterAddi = trace.filter((t) => t.ins.op === "ADDI");
        find("loop-trace").rows.forEach((row, i) => {
            expect(Number(answerOf(row[1])), `pass ${i + 1} r1`).toBe(afterAddi[i].after.regs[1]);
            expect(Number(answerOf(row[2])), `pass ${i + 1} r2`).toBe(afterAddi[i].after.regs[2]);
        });
        expect(afterAddi.length).toBe(4);
    });

    it("the loop ends because BNEZ is not taken at r1 = 0, final r2 = 10, 15 steps", () => {
        const { trace, final } = run(LOOP);
        const last = trace.filter((t) => t.ins.op === "BNEZ").pop();
        expect(last.before.regs[1]).toBe(0);
        expect(last.after.pc).toBe(last.before.pc + 1);
        expect(final.regs[2]).toBe(10);
        expect(trace.length).toBe(Number(find("steps-count").answers[0]));
        expect(2 + 3 * 4 + 1).toBe(15);
    });

    it("simulator basics: ADD puts the sum in the first register, BNEZ branches only when non-zero", () => {
        const s = step({ ...START, regs: [0, 5, 3, 0] }, [{ op: "ADD", rd: 3, rs: 1, rt: 2 }]);
        expect(s.regs).toEqual([0, 5, 3, 8]);
        expect(step({ ...START, regs: [0, 0, 0, 0] }, [{ op: "BNEZ", rs: 1, target: 7 }]).pc).toBe(1);
        expect(step({ ...START, regs: [0, 2, 0, 0] }, [{ op: "BNEZ", rs: 1, target: 7 }]).pc).toBe(7);
    });
});
