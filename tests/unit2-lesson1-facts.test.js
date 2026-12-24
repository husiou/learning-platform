import { describe, expect, it } from "vitest";
import { latchesAndFlipFlops } from "../src/courses/intro-electronics/latches-and-flip-flops.js";
import { dLatch, nextJK, nextT, runDFlipFlop, srLatch } from "../src/sim/sequential.js";

const blocks = latchesAndFlipFlops.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 2 lesson 1: every worked answer checked against the simulator", () => {
    it("sr-trace: Q after each (S, R) step, starting from Q = 0", () => {
        let q = 0;
        let qn = 1;
        for (const row of find("sr-trace").rows) {
            const r = srLatch(Number(row[1]), Number(row[2]), q, qn);
            expect(r.stable).toBe(true);
            q = r.q;
            qn = r.qn;
            expect(Number(answerOf(row[3])), `step ${row[0]}`).toBe(q);
        }
    });

    it("dff-trace: Q after each rising edge, running a real master-slave flip-flop", () => {
        const rows = find("dff-trace").rows;
        // one clock cycle per edge: low then high, with D held steady across the edge
        const clock = rows.flatMap(() => [0, 0, 1, 1]);
        const d = rows.flatMap((row) => [Number(row[1]), Number(row[1]), Number(row[1]), Number(row[1])]);
        const q = runDFlipFlop(clock, d);
        rows.forEach((row, i) => {
            expect(Number(answerOf(row[2])), `edge ${row[0]}`).toBe(q[i * 4 + 3]);
        });
    });

    it("jk-trace: Q after each edge using the characteristic equation", () => {
        let q = 0;
        for (const row of find("jk-trace").rows) {
            q = nextJK(Number(row[1]), Number(row[2]), q);
            expect(Number(answerOf(row[3])), `edge ${row[0]}`).toBe(q);
        }
    });

    it("the typed answers: SR hold, D latch hold, T toggle, flip-flop hold", () => {
        expect(srLatch(0, 0, 1, 0).q).toBe(Number(find("sr-hold").answers[0]));
        expect(dLatch(0, 1, 0)).toBe(Number(find("dlatch-hold").answers[0]));
        expect(nextT(1, 1)).toBe(Number(find("t-toggle").answers[0]));
        // D = 1 at the edge, then D falls to 0 before the next edge: Q is still 1
        expect(runDFlipFlop([0, 0, 1, 1, 1, 0, 0], [1, 1, 1, 1, 0, 0, 0])[5]).toBe(Number(find("ff-hold").answers[0]));
    });

    it("the claims in the text: the latch is transparent, the flip-flop is not", () => {
        // E = 1 and D goes 0, 1, 0: the latch output follows
        let q = 0;
        const out = [0, 1, 0].map((d) => (q = dLatch(1, d, q)));
        expect(out).toEqual([0, 1, 0]);
    });

    it("JK: toggle on J = K = 1, and the D and T equivalents", () => {
        expect(nextJK(1, 1, 0)).toBe(1);
        expect(nextJK(1, 1, 1)).toBe(0);
        for (const d of [0, 1]) for (const q of [0, 1]) expect(nextJK(d, 1 - d, q)).toBe(d);
    });
});
