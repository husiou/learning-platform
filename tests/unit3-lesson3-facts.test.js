import { describe, expect, it } from "vitest";
import { datapathAndControl as lesson } from "../src/courses/intro-electronics/datapath-and-control.js";
import { init, step } from "../src/sim/riscv.js";
import { CONTROL, STATIONS, STATION_PS, clockPeriodPs, frequencyGhz, pathPs } from "../src/sim/datapath.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

// Sample instructions, set up so that any effect is visible.
const SAMPLE = {
    add: { ins: { op: "add", rd: 6, rs1: 5, rs2: 4 }, regs: { 5: 3, 4: 4 }, mem: {} },
    addi: { ins: { op: "addi", rd: 6, rs1: 5, imm: 1 }, regs: { 5: 3 }, mem: {} },
    lw: { ins: { op: "lw", rd: 5, rs1: 10, imm: 8 }, regs: { 10: 0 }, mem: { 8: 21 } },
    sw: { ins: { op: "sw", rs2: 5, rs1: 10, imm: 12 }, regs: { 5: 9, 10: 0 }, mem: {} },
    beq: { ins: { op: "beq", rs1: 5, rs2: 6, target: 7 }, regs: { 5: 2, 6: 2 }, mem: {} }
};

describe("Unit 3 lesson 3: control signals and timing checked", () => {
    it("RegWrite, MemWrite and Branch match what the RISC-V simulator really does", () => {
        for (const [op, { ins, regs, mem }] of Object.entries(SAMPLE)) {
            const before = init(regs, mem);
            const after = step(before, [ins, { op: "halt" }]);
            expect(Boolean(CONTROL[op].regWrite), `${op} RegWrite`).toBe(after.regs.some((v, i) => v !== before.regs[i]));
            expect(Boolean(CONTROL[op].memWrite), `${op} MemWrite`).toBe(JSON.stringify(after.mem) !== JSON.stringify(before.mem));
            expect(Boolean(CONTROL[op].branch), `${op} Branch (taken in this sample)`).toBe(after.pc !== before.pc + 1);
        }
    });

    it("ALUSrc is 1 exactly when the instruction has a constant; MemRead and MemToReg only for a load", () => {
        for (const [op, { ins }] of Object.entries(SAMPLE)) {
            expect(CONTROL[op].aluSrc, op).toBe("imm" in ins ? 1 : 0);
            expect(CONTROL[op].memRead, op).toBe(op === "lw" ? 1 : 0);
            expect(CONTROL[op].memToReg, op).toBe(op === "lw" ? 1 : 0);
        }
    });

    it("control-trace: every cell equals the CONTROL table", () => {
        const keys = ["regWrite", "aluSrc", "memRead", "memWrite", "memToReg", "branch"];
        const opOf = (text) => text.split(" ")[0];
        for (const row of find("control-trace").rows) {
            keys.forEach((k, i) => expect(Number(answerOf(row[1 + i])), `${row[0]} ${k}`).toBe(CONTROL[opOf(row[0])][k]));
        }
    });

    it("path-trace: totals equal the sum of the stations, and the station names in the lesson match", () => {
        const rows = find("path-trace").rows;
        rows.forEach((row) => expect(Number(answerOf(row[2])), row[0]).toBe(pathPs(row[0])));
        expect(STATIONS.lw).toHaveLength(5);
        expect(STATIONS.add).not.toContain("dataMem");
        expect(STATIONS.sw).not.toContain("regWrite");
    });

    it("clock period and frequency", () => {
        expect(clockPeriodPs()).toBe(Number(find("slowest").answers[0]));
        expect(frequencyGhz(clockPeriodPs())).toBe(Number(find("freq").answers[0]));
        expect(pathPs("lw")).toBe(Math.max(...["add", "addi", "lw", "sw", "beq"].map(pathPs)));
        expect(STATION_PS).toEqual({ fetch: 200, regRead: 100, alu: 200, dataMem: 200, regWrite: 100 });
    });

    it("the station times listed in the lesson's code block match STATION_PS", () => {
        const text = blocks.find((b) => b.type === "code").text;
        const nums = [...text.matchAll(/(\d+) ps/g)].map((m) => Number(m[1]));
        expect(nums).toEqual([200, 100, 200, 200, 100]);
    });
});
