import { describe, expect, it } from "vitest";
import { verilogRtlBasics as lesson } from "../src/courses/intro-electronics/lessons/verilog-rtl-basics.js";
import { chainBlocking, chainNonblocking, decadeCounter, edgeDetector } from "../src/sim/rtl.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const D = [1, 0, 1, 1, 0];

describe("Unit 7 lesson 4: every number checked against the RTL models", () => {
    it("chain-trace (nonblocking) and blocking-trace", () => {
        const nb = chainNonblocking(D);
        find("chain-trace").rows.forEach((row, i) => {
            expect(Number(row[1])).toBe(D[i]);
            expect(Number(answerOf(row[2])), `q1 edge ${i + 1}`).toBe(nb[i].q1);
            expect(Number(answerOf(row[3])), `q2 edge ${i + 1}`).toBe(nb[i].q2);
        });
        const bl = chainBlocking(D);
        find("blocking-trace").rows.forEach((row, i) => {
            expect(Number(row[1])).toBe(D[i]);
            expect(Number(answerOf(row[2])), `q2 edge ${i + 1}`).toBe(bl[i].q2);
        });
        // a value captured at edge n is in q1 after edge n and in q2 after edge n + 1
        expect(nb.map((x) => x.q2).slice(1)).toEqual(D.slice(0, 4));
        expect(nb.map((x) => x.q1)).toEqual(D);
    });

    it("decade-trace, wrap and width", () => {
        const rows = find("decade-trace").rows;
        const steps = rows.map((r) => ({ rst: Number(r[1]), en: Number(r[2]) }));
        const sim = decadeCounter(steps);
        rows.forEach((row, i) => expect(Number(answerOf(row[3])), `edge ${i + 1}`).toBe(sim[i].count));
        expect(decadeCounter([{ rst: 0, en: 1 }], 9)[0].count).toBe(Number(find("wrap").answers[0]));
        expect(decadeCounter(Array(3).fill({ rst: 0, en: 1 }), 8).map((x) => x.count)).toEqual([9, 0, 1]);
        expect(2 ** 3).toBeLessThan(10);
        expect(2 ** Number(find("bits-needed").answers[0])).toBeGreaterThanOrEqual(10);
    });

    it("edge-trace", () => {
        const rows = find("edge-trace").rows;
        const sim = edgeDetector(rows.map((r) => Number(r[1])));
        rows.forEach((row, i) => expect(Number(answerOf(row[3])), `cycle ${i + 1}`).toBe(sim[i].pulse));
        let prev = 0;
        rows.forEach((row) => { expect(Number(row[2])).toBe(prev); prev = Number(row[1]); });
    });
});
