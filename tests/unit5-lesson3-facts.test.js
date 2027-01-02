import { describe, expect, it } from "vitest";
import { rcAndRlTransients as lesson } from "../src/courses/intro-electronics/lessons/rc-and-rl-transients.js";
import { fractionDone, response, round, tauRC, tauRL } from "../src/sim/rc.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Unit 5 lesson 4 (RC and RL): every number checked", () => {
    it("tau values", () => {
        expect(tauRC(1000, 10e-6) * 1000).toBeCloseTo(10, 9);
        expect(tauRC(2000, 5e-6) * 1000).toBeCloseTo(Number(find("tau-calc").answers[0]), 9);
        expect(tauRL(0.01, 100) * 1e6).toBeCloseTo(Number(find("rl-tau").answers[0]), 6);
        expect((12 / 100) * 1000).toBe(120);
        expect(5 * 10).toBe(Number(find("settle-time").answers[0]));
    });

    it("percentages and discharge in the text", () => {
        const tau = 0.01;
        expect(round(fractionDone(tau, tau) * 100, 0)).toBe(63);
        expect(round(fractionDone(tau, 2 * tau) * 100, 0)).toBe(86);
        expect(round(response(5, 0, tau, tau))).toBe(1.84);
        expect(1.84 / 5).toBeCloseTo(0.37, 2);
    });

    it("the diagram marks are the same values", () => {
        for (const [k, v] of [[1, 3.16], [2, 4.32], [3, 4.75], [5, 4.97]]) expect(round(response(0, 5, 1, k))).toBe(v);
    });
});
