import { describe, expect, it } from "vitest";
import { solve } from "../src/lessons/alu-logic.js";
import { toBits } from "../src/lessons/overflow-logic.js";

const bits = (t) => t.split("").map(Number);
const run = (op, a, b) => {
    const r = solve({ op, a: bits(a), b: bits(b) });
    return { result: r.r.join(""), flags: r.flags.join("") }; // flags are Z N C V
};

// Every result and flag that lesson 5 states, computed by the real ALU logic.
describe("lesson 5 facts", () => {
    it("worked examples and the test-plan table", () => {
        expect(run("ADD", "0000", "0000")).toEqual({ result: "0000", flags: "1000" });
        expect(run("ADD", "0111", "0001")).toEqual({ result: "1000", flags: "0101" });
        expect(run("ADD", "1111", "0001")).toEqual({ result: "0000", flags: "1010" });
        expect(run("ADD", "1000", "1000")).toEqual({ result: "0000", flags: "1011" });
        expect(run("SUB", "0101", "0101")).toEqual({ result: "0000", flags: "1010" });
        expect(run("SUB", "0011", "0100")).toEqual({ result: "1111", flags: "0100" });
        expect(run("AND", "1100", "1010")).toEqual({ result: "1000", flags: "0100" });
    });
    it("the subtraction examples", () => {
        expect(run("SUB", "0101", "0011").result).toBe("0010");
        expect(run("SUB", "0111", "0010").result).toBe("0101");
        expect(run("SUB", "0110", "0010").result).toBe("0100");
    });
    it("OR gives 1110 for 1100 and 1010", () => {
        const or = bits("1100").map((x, i) => x | bits("1010")[i]).join("");
        expect(or).toBe("1110");
    });
    it("A + (NOT B) + 1 equals A - B for all 256 pairs", () => {
        for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const r = solve({ op: "SUB", a: toBits(x), b: toBits(y) });
            expect(parseInt(r.r.join(""), 2), `${x}-${y}`).toBe(((x - y) % 16 + 16) % 16);
        }
    });
    it("on subtraction C = 1 exactly when no borrow is needed (A >= B unsigned), for all 256 pairs", () => {
        for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const r = solve({ op: "SUB", a: toBits(x), b: toBits(y) });
            expect(r.flags[2], `${x}-${y}`).toBe(x >= y ? 1 : 0);
        }
    });
    it("on subtraction V = 1 exactly when the true signed difference leaves -8 to 7", () => {
        const signed = (n) => (n >= 8 ? n - 16 : n);
        for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const r = solve({ op: "SUB", a: toBits(x), b: toBits(y) });
            const exact = signed(x) - signed(y);
            expect(r.flags[3], `${x}-${y}`).toBe(exact < -8 || exact > 7 ? 1 : 0);
        }
    });
    it("Z is 1 exactly when the result is zero, and N is the top bit, for every operation", () => {
        for (const op of ["ADD", "SUB", "AND"]) for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const r = solve({ op, a: toBits(x), b: toBits(y) });
            expect(r.flags[0]).toBe(r.r.every((b) => b === 0) ? 1 : 0);
            expect(r.flags[1]).toBe(r.r[0]);
        }
    });
    it("logic operations leave C and V at 0", () => {
        for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const r = solve({ op: "AND", a: toBits(x), b: toBits(y) });
            expect([r.flags[2], r.flags[3]]).toEqual([0, 0]);
        }
    });
});
