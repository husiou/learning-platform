import { describe, expect, it } from "vitest";
import { add4, toBits } from "../src/lessons/overflow-logic.js";

// The blocks from lesson 4, built from gates the way the lesson describes them.
const mux2 = (s, a, b) => (s ? b : a);
const mux4 = (s1, s0, inputs) => inputs[s1 * 2 + s0];
const decode3 = (a2, a1, a0) => Array.from({ length: 8 }, (_, i) => (i === a2 * 4 + a1 * 2 + a0 ? 1 : 0));
const halfAdder = (a, b) => ({ sum: a ^ b, carry: a & b });
const fullAdder = (a, b, cin) => {
    const h1 = halfAdder(a, b);
    const h2 = halfAdder(h1.sum, cin);
    return { sum: h2.sum, cout: h1.carry | h2.carry };
};
// bits are listed left to right, so the last entry is bit 0
function ripple(a, b) {
    const sum = [0, 0, 0, 0];
    const carryIn = [0, 0, 0, 0];
    let carry = 0;
    for (let i = 3; i >= 0; i--) {
        carryIn[i] = carry;
        const r = fullAdder(a[i], b[i], carry);
        sum[i] = r.sum;
        carry = r.cout;
    }
    return { sum, cout: carry, cinTop: carryIn[0] };
}

describe("lesson 4 facts", () => {
    it("the 2-to-1 mux matches Y = S'·A + S·B", () => {
        for (const s of [0, 1]) for (const a of [0, 1]) for (const b of [0, 1]) {
            expect(mux2(s, a, b)).toBe(((1 - s) & a) | (s & b));
        }
    });
    it("a 4-to-1 mux with S1S0 = 10 passes input 2, and 11 passes input 3", () => {
        expect(mux4(1, 0, [1, 0, 0, 1])).toBe(0);
        expect(mux4(1, 1, [9, 9, 9, 7])).toBe(7);
    });
    it("a mux with constants is a lookup table: 0,1,1,0 is XOR and 0,0,0,1 is AND", () => {
        for (const a of [0, 1]) for (const b of [0, 1]) {
            expect(mux4(a, b, [0, 1, 1, 0])).toBe(a ^ b);
            expect(mux4(a, b, [0, 0, 0, 1])).toBe(a & b);
        }
    });
    it("the 3-to-8 decoder turns 101 into output 5 and 110 into output 6, one-hot", () => {
        expect(decode3(1, 0, 1)[5]).toBe(1);
        expect(decode3(1, 1, 0).indexOf(1)).toBe(6);
        for (let n = 0; n < 8; n++) {
            expect(decode3((n >> 2) & 1, (n >> 1) & 1, n & 1).reduce((a, b) => a + b, 0)).toBe(1);
        }
    });
    it("the half adder table: 1 + 1 gives sum 0 carry 1, and 1 + 0 gives carry 0", () => {
        expect(halfAdder(1, 1)).toEqual({ sum: 0, carry: 1 });
        expect(halfAdder(1, 0)).toEqual({ sum: 1, carry: 0 });
    });
    it("the full adder gives (carry-out, sum) as the binary of A + B + Cin, for all 8 rows", () => {
        for (const a of [0, 1]) for (const b of [0, 1]) for (const c of [0, 1]) {
            const r = fullAdder(a, b, c);
            expect(r.cout * 2 + r.sum).toBe(a + b + c);
            expect(r.sum).toBe(a ^ b ^ c);
            expect(r.cout).toBe(a + b + c >= 2 ? 1 : 0);
        }
        expect(fullAdder(1, 1, 1)).toEqual({ sum: 1, cout: 1 });
        expect(fullAdder(1, 0, 1)).toEqual({ sum: 0, cout: 1 });
        expect(fullAdder(0, 0, 1)).toEqual({ sum: 1, cout: 0 });
    });
    it("0110 + 0011 on the ripple adder gives 1001, as in the worked example", () => {
        expect(ripple([0, 1, 1, 0], [0, 0, 1, 1]).sum.join("")).toBe("1001");
    });
    it("the ripple adder equals real addition for all 256 inputs", () => {
        for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const r = ripple(toBits(x), toBits(y));
            expect(r.cout * 16 + parseInt(r.sum.join(""), 2), `${x}+${y}`).toBe(x + y);
        }
    });
    it("signed overflow equals the carry into the top bit XOR the carry out of it, for all 256 inputs", () => {
        for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
            const a = toBits(x);
            const b = toBits(y);
            const r = ripple(a, b);
            expect(r.cinTop ^ r.cout, `${x}+${y}`).toBe(add4(a, b).overflow ? 1 : 0);
        }
    });
    it("the worked overflow examples: 0101 + 0011 has carries 1 then 0, and 1100 + 1101 has 1 then 1", () => {
        const r = ripple([0, 1, 0, 1], [0, 0, 1, 1]);
        expect([r.cinTop, r.cout]).toEqual([1, 0]);
        const s = ripple([1, 1, 0, 0], [1, 1, 0, 1]);
        expect([s.cinTop, s.cout]).toEqual([1, 1]);
        const t = ripple([0, 1, 1, 1], [0, 0, 0, 1]);
        expect(t.sum.join("")).toBe("1000");
        expect([t.cinTop, t.cout]).toEqual([1, 0]);
    });
});

describe("lesson 4 trace", () => {
    it("the ripple-trace answers match the real adder for 0111 + 0001", async () => {
        const { combinationalBuildingBlocks } = await import("../src/courses/intro-electronics/combinational-building-blocks.js");
        const block = combinationalBuildingBlocks.sections.flatMap((s) => s.blocks).find((b) => b.id === "ripple-trace");
        const r = ripple([0, 1, 1, 1], [0, 0, 0, 1]);
        // rows run from bit 3 down to bit 0; ripple() lists bits left to right, so row i is bit (3 - i)
        const carryOuts = [];
        let carry = 0;
        for (let i = 3; i >= 0; i--) {
            const f = fullAdder([0, 1, 1, 1][i], [0, 0, 0, 1][i], carry);
            carryOuts[i] = f.cout;
            carry = f.cout;
        }
        block.rows.forEach((row, i) => {
            const bit = 3 - i;
            const cin = bit === 0 ? 0 : carryOuts[i + 1];
            const answer = (cell) => (typeof cell === "object" ? cell.answer : cell);
            expect(Number(answer(row[3])), `carry in, bit ${bit}`).toBe(cin);
            expect(Number(answer(row[4])), `sum, bit ${bit}`).toBe(r.sum[i]);
            expect(Number(answer(row[5])), `carry out, bit ${bit}`).toBe(carryOuts[i]);
        });
    });
});
