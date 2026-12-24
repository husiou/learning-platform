import { describe, expect, it } from "vitest";
import { add4, signed } from "../src/lessons/overflow-logic.js";

const bits = (text) => text.split("").map(Number);
const run = (a, b) => {
    const r = add4(bits(a), bits(b));
    return { sum: r.sum.join(""), carry: r.carry, overflow: r.overflow };
};

// Every addition that lesson 2 states as a fact, computed by the real adder logic.
describe("lesson 2 facts", () => {
    it("1111 + 0001 gives 0000 with a carry-out and no overflow", () => {
        expect(run("1111", "0001")).toEqual({ sum: "0000", carry: true, overflow: false });
    });
    it("0101 + 0011 gives 1000 with overflow and no carry-out", () => {
        expect(run("0101", "0011")).toEqual({ sum: "1000", carry: false, overflow: true });
    });
    it("1100 + 1101 gives 1001 with a carry-out and no overflow", () => {
        expect(run("1100", "1101")).toEqual({ sum: "1001", carry: true, overflow: false });
        expect(signed(bits("1001"))).toBe(-7);
    });
    it("0110 + 0110 gives 1100 with overflow and no carry-out", () => {
        expect(run("0110", "0110")).toEqual({ sum: "1100", carry: false, overflow: true });
    });
    it("1000 + 1111 gives 0111 with both flags", () => {
        expect(run("1000", "1111")).toEqual({ sum: "0111", carry: true, overflow: true });
    });
    it("0011 + 1101 gives 0000 with a carry-out and no overflow", () => {
        expect(run("0011", "1101")).toEqual({ sum: "0000", carry: true, overflow: false });
    });
    it("1001 + 0111 gives 0000 with a carry-out", () => {
        expect(run("1001", "0111").sum).toBe("0000");
        expect(run("1001", "0111").carry).toBe(true);
    });
    it("0111 + 0010 gives 1001 with overflow only", () => {
        expect(run("0111", "0010")).toEqual({ sum: "1001", carry: false, overflow: true });
    });
    it("1011 + 1100 gives 0111 with both flags", () => {
        expect(run("1011", "1100")).toEqual({ sum: "0111", carry: true, overflow: true });
    });
    it("reads the signed examples", () => {
        expect(signed(bits("1011"))).toBe(-5);
        expect(signed(bits("1100"))).toBe(-4);
        expect(signed(bits("1110"))).toBe(-2);
        expect(signed(bits("1010"))).toBe(-6);
        expect(signed(bits("1000"))).toBe(-8);
    });
    it("negates by inverting and adding 1", () => {
        const negate = (text) => add4(bits(text).map((b) => 1 - b), bits("0001")).sum.join("");
        expect(negate("0011")).toBe("1101");
        expect(negate("0101")).toBe("1011");
        expect(negate("0110")).toBe("1010");
        expect(negate("0001")).toBe("1111");
        expect(negate("1000")).toBe("1000");
    });
    it("different-sign additions never overflow, across all 256 pairs", () => {
        for (let x = 0; x < 16; x++) {
            for (let y = 0; y < 16; y++) {
                const a = [8, 4, 2, 1].map((w) => (x & w ? 1 : 0));
                const b = [8, 4, 2, 1].map((w) => (y & w ? 1 : 0));
                if (a[0] !== b[0]) {
                    expect(add4(a, b).overflow, `${x}+${y}`).toBe(false);
                }
            }
        }
    });
});
