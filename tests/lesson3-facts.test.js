import { describe, expect, it } from "vitest";

// Every identity and simplification lesson 3 states, checked over all inputs.
const bit = [0, 1];
const not = (x) => 1 - x;
const and = (...xs) => xs.reduce((a, b) => a & b, 1);
const or = (...xs) => xs.reduce((a, b) => a | b, 0);
const xor = (a, b) => a ^ b;
const all2 = (fn) => bit.every((a) => bit.every((b) => fn(a, b)));
const all3 = (fn) => bit.every((a) => bit.every((b) => bit.every((c) => fn(a, b, c))));
const rows3 = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [(n >> 2) & 1, (n >> 1) & 1, n & 1]);

describe("lesson 3 facts", () => {
    it("XOR is A'B + AB', and A·B + A'B' is the opposite (XNOR)", () => {
        expect(all2((a, b) => xor(a, b) === or(and(not(a), b), and(a, not(b))))).toBe(true);
        expect(all2((a, b) => or(and(a, b), and(not(a), not(b))) === not(xor(a, b)))).toBe(true);
    });
    it("lists the truth tables stated in the lesson", () => {
        const table = (fn) => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => fn(a, b));
        expect(table((a, b) => and(a, not(b)))).toEqual([0, 0, 1, 0]);
        expect(table((a, b) => 1 - and(a, b))).toEqual([1, 1, 1, 0]); // NAND
        expect(table((a, b) => 1 - or(a, b))).toEqual([1, 0, 0, 0]); // NOR
        expect(table(xor)).toEqual([0, 1, 1, 0]);
    });
    it("holds the identities in the list", () => {
        expect(all2((a) => and(a, 1) === a && or(a, 0) === a && and(a, 0) === 0 && or(a, 1) === 1 && and(a, not(a)) === 0 && or(a, not(a)) === 1)).toBe(true);
        expect(all3((a, b, c) => and(a, or(b, c)) === or(and(a, b), and(a, c)))).toBe(true);
        expect(all2((a, b) => or(a, and(a, b)) === a)).toBe(true);
    });
    it("simplifies as stated", () => {
        expect(all2((a, b) => or(and(a, b), and(a, not(b))) === a)).toBe(true);
        expect(all2((a, b) => or(a, and(not(a), b)) === or(a, b))).toBe(true);
    });
    it("De Morgan's laws hold, and the worked example (A·B')' = A' + B", () => {
        expect(all2((a, b) => not(and(a, b)) === or(not(a), not(b)))).toBe(true);
        expect(all2((a, b) => not(or(a, b)) === and(not(a), not(b)))).toBe(true);
        expect(all2((a, b) => not(and(a, not(b))) === or(not(a), b))).toBe(true);
    });
    it("the wrong version of De Morgan's fails at A = 1, B = 0", () => {
        expect(not(and(1, 0))).toBe(1);
        expect(and(not(1), not(0))).toBe(0);
    });
    it("precedence: A + B·C differs from (A + B)·C somewhere", () => {
        expect(all3((a, b, c) => or(a, and(b, c)) === and(or(a, b), c))).toBe(false);
    });
    it("K-map examples", () => {
        // F = C is 1 in rows 1, 3, 5, 7
        const ones = rows3.map(([a, b, c], n) => (c ? n : -1)).filter((n) => n >= 0);
        expect(ones).toEqual([1, 3, 5, 7]);
        // rows 3 and 7 give B·C
        expect(rows3.filter(([a, b, c]) => and(b, c)).map(([a, b, c]) => a * 4 + b * 2 + c)).toEqual([3, 7]);
        // rows 0 and 1 give A'·B'
        expect(rows3.filter(([a, b]) => and(not(a), not(b))).map(([a, b, c]) => a * 4 + b * 2 + c)).toEqual([0, 1]);
        // the column order 00, 01, 11, 10 changes one bit at a time, including wrapping around
        const order = ["00", "01", "11", "10"];
        order.forEach((code, i) => {
            const next = order[(i + 1) % 4];
            const diff = [0, 1].filter((k) => code[k] !== next[k]).length;
            expect(diff).toBe(1);
        });
    });
});
