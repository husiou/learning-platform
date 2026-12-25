import { describe, expect, it } from "vitest";
import { rcAndRlTransients as lesson } from "../src/courses/intro-electronics/lessons/rc-and-rl-transients.js";
import { fractionDone, response, round, tauRC, tauRL, timeToFraction } from "../src/sim/rc.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 5 lesson 3: every number checked", () => {
    it("tau values", () => {
        expect(tauRC(1000, 10e-6) * 1000).toBeCloseTo(10, 9);
        expect(tauRC(2000, 5e-6) * 1000).toBeCloseTo(Number(find("tau-calc").answers[0]), 9);
        expect(tauRL(0.01, 100) * 1e6).toBeCloseTo(Number(find("rl-tau").answers[0]), 6);
        expect((12 / 100) * 1000).toBe(Number(find("rl-final").answers[0]));
    });

    it("charge-trace: voltage at each time for tau = 10 ms and 5 V", () => {
        const tau = tauRC(1000, 10e-6);
        for (const row of find("charge-trace").rows) {
            const t = Number(row[0]) / 1000;
            expect(Number(row[1])).toBeCloseTo(t / tau, 9);
            expect(Number(answerOf(row[2])), `${row[0]} ms`).toBe(round(response(0, 5, tau, t)));
        }
    });

    it("percentages, discharge and times", () => {
        const tau = 0.01;
        expect(round(fractionDone(tau, tau) * 100, 1)).toBe(63.2);
        expect(round(fractionDone(tau, 2 * tau) * 100, 1)).toBe(86.5);
        expect(round(fractionDone(tau, 3 * tau) * 100, 1)).toBe(95);
        expect(round(fractionDone(tau, 5 * tau) * 100, 1)).toBe(99.3);
        expect(round(response(5, 0, tau, tau))).toBe(1.84);
        expect(round(response(5, 0, tau, 2 * tau))).toBe(0.68);
        expect(round(response(5, 0, tau, 5 * tau))).toBe(0.03);
        expect(Math.round(timeToFraction(tau, 0.9) * 1000)).toBe(Number(find("time-90").answers[0]));
        expect(5 * 10).toBe(Number(find("settle-time").answers[0]));
        expect(round(timeToFraction(1, 0.9), 1)).toBe(2.3);
        expect(response(5, 0, tau, tau)).toBeLessThan(2.5); // not half yet after one tau? it is 1.84, below half
        expect(round(timeToFraction(1, 0.5), 2)).toBe(0.69);
    });

    it("the diagram marks are the same values", () => {
        for (const [k, v] of [[1, 3.16], [2, 4.32], [3, 4.75], [5, 4.97]]) expect(round(response(0, 5, 1, k))).toBe(v);
    });
});
