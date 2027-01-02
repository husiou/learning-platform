import { describe, expect, it } from "vitest";
import { testbenchesAndVerification as lesson } from "../src/courses/intro-electronics/lessons/testbenches-and-verification.js";
import { TESTS, finalValue, passes, runCounter, simTimeNs } from "../src/sim/tb.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 7 lesson 9 (testbenches): every number checked against the counter models", () => {
    it("tests-trace: results and which tests catch the bug", () => {
        const rows = find("tests-trace").rows;
        expect(rows.length).toBe(TESTS.length);
        rows.forEach((row, i) => {
            const t = TESTS[i];
            expect(Number(row[1]), t.name).toBe(t.expected);
            expect(Number(answerOf(row[2])), `${t.name} correct`).toBe(finalValue(t.steps, false));
            expect(Number(answerOf(row[3])), `${t.name} buggy`).toBe(finalValue(t.steps, true));
            expect(answerOf(row[4]), t.name).toBe(!passes(t, true) ? "yes" : "no");
            expect(passes(t, false), `${t.name} passes on the correct design`).toBe(true);
        });
        const lazy = TESTS.slice(0, 3);
        expect(lazy.every((t) => passes(t, true))).toBe(true); // the easy tests all pass the buggy design
    });

    it("the waveform: saturates at 15 versus wraps to 0 then 1", () => {
        const steps = TESTS.find((t) => t.name === "seventeen counts").steps;
        const good = runCounter(steps, false), bad = runCounter(steps, true);
        expect(good.slice(-3)).toEqual([15, 15, 15]);
        expect(bad.slice(-3)).toEqual([15, 0, 1]);
        expect(steps.length).toBe(18);
    });

    it("clock and simulated time", () => {
        expect(1000 / (2 * 5)).toBe(Number(find("clock-mhz").answers[0])); // 10 ns period is 100 MHz
        expect(simTimeNs(TESTS.find((t) => t.name === "seventeen counts").steps)).toBe(Number(find("sim-time").answers[0]));
        expect(runCounter([{ rst: 0, en: 1 }, { rst: 0, en: 1 }])).toEqual([null, null]); // x without reset
    });
});
