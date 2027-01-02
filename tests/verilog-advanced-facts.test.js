import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { verilogEdgesWidthsAndStateMachines as lesson } from "../src/courses/intro-electronics/lessons/verilog-edges-widths-and-state-machines.js";
import { edgeDetector } from "../src/sim/rtl.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

// An independent model of the lesson's det11 module, written from the code in the lesson text.
const detStep = (state, d) => {
    const next = { 0: d ? 1 : 0, 1: d ? 2 : 0, 2: d ? 2 : 0 }[state];
    return next === undefined ? 0 : next;
};

describe("Verilog edges, widths and state machines lesson: every number checked", () => {
    it("edge-trace", () => {
        const rows = find("edge-trace").rows;
        const sim = edgeDetector(rows.map((r) => Number(r[1])));
        rows.forEach((row, i) => expect(Number(answerOf(row[3])), `cycle ${i + 1}`).toBe(sim[i].pulse));
        let prev = 0;
        rows.forEach((row) => { expect(Number(row[2])).toBe(prev); prev = Number(row[1]); });
    });

    it("4-bit and 5-bit addition, and concatenation", () => {
        const [narrow, whole, carry, concat] = find("width-trace").rows.map((r) => Number(answerOf(r[1])));
        expect(narrow).toBe((9 + 9) & 0xf);
        expect(whole).toBe(9 + 9);
        expect(carry).toBe((9 + 9) >> 4);
        expect(concat).toBe((0b1010 << 4) | 0b0011);
        expect(concat).toBe(0xa3);
    });

    it("{carry, sum} = a + b is lossless for every pair of 4-bit values (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 15 }), fc.integer({ min: 0, max: 15 }), (a, b) => {
            const total = a + b;
            const carry = total >> 4, sum = total & 0xf;
            expect((carry << 4) | sum).toBe(total);
            expect(carry).toBe(total > 15 ? 1 : 0);
        }));
    });

    it("a once-per-second tick from 50 MHz needs a 26-bit counter", () => {
        expect(Math.ceil(Math.log2(50e6))).toBe(Number(find("clock-divider-bits").answers[0]));
        expect(2 ** 25).toBeLessThan(50e6);
        expect(2 ** 26).toBeGreaterThanOrEqual(50e6);
    });

    it("the shift register fills with the bits in arrival order", () => {
        let sr = 0;
        const out = [];
        for (const d of [1, 0, 1, 1]) { sr = ((sr << 1) | d) & 0xf; out.push(sr.toString(2).padStart(4, "0")); }
        expect(find("shift-trace").rows.map((r) => answerOf(r[2]))).toEqual(out);
        expect(sr).toBe(11);
    });

    it("the det11 trace matches the state machine, and out means at least two 1s in a row (property)", () => {
        let state = 0;
        const names = ["S0", "S1", "S2"];
        const inputs = [1, 1, 1, 0, 1, 1];
        find("det-trace").rows.forEach((row, i) => {
            state = detStep(state, inputs[i]);
            expect(Number(row[1])).toBe(inputs[i]);
            expect(answerOf(row[2])).toBe(names[state]);
            expect(answerOf(row[3])).toBe(state === 2 ? "1" : "0");
        });
        fc.assert(fc.property(fc.array(fc.integer({ min: 0, max: 1 }), { minLength: 1, maxLength: 40 }), (bits) => {
            let st = 0;
            bits.forEach((d, i) => {
                st = detStep(st, d);
                expect(st === 2).toBe(i >= 1 && bits[i] === 1 && bits[i - 1] === 1);
            });
        }));
        expect(detStep(3, 1)).toBe(0);
    });
});
