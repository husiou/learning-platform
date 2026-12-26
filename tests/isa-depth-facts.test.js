import { describe, expect, it } from "vitest";
import { machineStateAndTheIsa as lesson } from "../src/courses/intro-electronics/machine-state-and-the-isa.js";
import { LOOP } from "../src/sim/toycpu.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const bits = (n) => Math.ceil(Math.log2(n));

// Pack the fields of a RISC-V R-type instruction.
const rtype = ({ funct7, rs2, rs1, funct3, rd, opcode }) =>
    ((funct7 << 25) | (rs2 << 20) | (rs1 << 15) | (funct3 << 12) | (rd << 7) | opcode) >>> 0;
const itype = ({ imm, rs1, funct3, rd, opcode }) => (((imm & 0xfff) << 20) | (rs1 << 15) | (funct3 << 12) | (rd << 7) | opcode) >>> 0;

describe("ISA lesson: the added encodings", () => {
    it("the toy machine's field widths", () => {
        expect(bits(6)).toBe(3);
        expect(bits(4)).toBe(2);
        expect(bits(6) + 3 * bits(4)).toBe(9);
        expect(bits(32)).toBe(5);
        expect(bits(20)).toBe(Number(find("opcode-bits").answers[0]));
        expect(2 ** 4).toBeLessThan(20);
    });

    it("the RISC-V R-type widths add to 32 bits, and add x3, x1, x2 is 0x002081B3", () => {
        expect(7 + 5 + 5 + 3 + 5 + 7).toBe(32);
        const word = rtype({ funct7: 0, rs2: 2, rs1: 1, funct3: 0, rd: 3, opcode: 0b0110011 });
        expect(word).toBe(0x002081b3);
        const field = (w, low, width) => (w >>> low) & (2 ** width - 1);
        const [opcode, rd, rs1, rs2] = find("field-trace").rows.map((r) => Number(answerOf(r[2])));
        expect([field(word, 0, 7), field(word, 7, 5), field(word, 15, 5), field(word, 20, 5)]).toEqual([opcode, rd, rs1, rs2]);
        expect(word.toString(2).padStart(32, "0")).toBe("00000000001000001000000110110011");
    });

    it("doubling the registers costs one bit per register field, three in an R-type instruction", () => {
        expect(bits(64) - bits(32)).toBe(1);
        expect(3 * (bits(64) - bits(32))).toBe(3);
    });

    it("addi x5, x0, 7 encodes as 0x00700293, and the 12-bit signed immediate range", () => {
        expect(itype({ imm: 7, rs1: 0, funct3: 0, rd: 5, opcode: 0b0010011 })).toBe(0x00700293);
        expect(2 ** 11 - 1).toBe(Number(find("imm-max").answers[0]));
        expect(-(2 ** 11)).toBe(-2048);
        // 100,000 does not fit, so it needs the upper 20 bits plus a lower 12-bit part
        expect(100000).toBeGreaterThan(2047);
        const upper = (100000 + 0x800) >> 12; // the rounding that makes the signed lower part work
        const lower = 100000 - (upper << 12);
        expect(lower).toBeGreaterThanOrEqual(-2048);
        expect(lower).toBeLessThanOrEqual(2047);
        expect((upper << 12) + lower).toBe(100000);
    });

    it("the loop program takes 24 bytes in RISC-V and its last instruction is at 0x14", () => {
        expect(LOOP.length).toBe(6);
        expect(LOOP.length * 4).toBe(Number(find("program-bytes").answers[0]));
        expect((LOOP.length - 1) * 4).toBe(0x14);
    });
});
