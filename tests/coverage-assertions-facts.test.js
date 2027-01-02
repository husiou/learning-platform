import { describe, expect, it } from "vitest";
import { exhaustiveCoverageAndAssertions as lesson } from "../src/courses/intro-electronics/lessons/exhaustive-coverage-and-assertions.js";
import { runCounter } from "../src/sim/tb.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const reset = { rst: 1, en: 0 };
const inc = { rst: 0, en: 1 };
const run = (edges, bug) => runCounter([reset, ...Array(edges).fill(inc)], bug);

describe("testbench lesson: the added numbers", () => {
    it("exhaustive test sizes and the 585-year figure", () => {
        expect(2 ** (4 + 4)).toBe(Number(find("exhaustive-adder").answers[0]));
        expect(2 ** 16).toBe(65536);
        expect(2 ** 64).toBeCloseTo(1.8447e19, -15);
        const years = 2 ** 64 / 1e9 / (365.25 * 24 * 3600);
        expect(Math.round(years)).toBe(585);
    });

    it("value coverage and whether the wrapping bug is visible, for 5, 15 and 16 edges", () => {
        const edges = [5, 15, 16];
        find("coverage-trace").rows.forEach((row, i) => {
            const good = run(edges[i], false);
            const bad = run(edges[i], true);
            const visited = new Set(good).size;
            expect(Number(answerOf(row[1]))).toBe(visited);
            expect(Number(answerOf(row[2]))).toBeCloseTo((visited / 16) * 100, 9);
            const detected = good.at(-1) !== bad.at(-1);
            expect(answerOf(row[3])).toBe(detected ? "yes" : "no");
        });
        // the key claim: full value coverage at 15 edges, yet the bug is invisible
        expect(new Set(run(15, true)).size).toBe(16);
        expect(run(15, true).at(-1)).toBe(run(15, false).at(-1));
    });

    it("the 'count never goes down' assertion first fails on edge 16 for the buggy counter, and never for the good one", () => {
        const firstDrop = (trace) => {
            for (let k = 2; k < trace.length; k++) if (trace[k] < trace[k - 1]) return k; // trace[0] is the reset, so index k is enabled edge k
            return null;
        };
        expect(firstDrop(run(30, true))).toBe(Number(find("assertion-edge").answers[0]));
        expect(firstDrop(run(30, false))).toBeNull();
    });
});
