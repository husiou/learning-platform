import { describe, expect, it } from "vitest";
import { C_VALUES, GOALS, R_VALUES, START, advance, check, curvePoints, isDone, nextStep, settleMs, step, t90Ms, tauMs } from "../src/lessons/rc-lab-logic.js";

describe("RC lab logic", () => {
    it("starts at 1 ms and none of the goals", () => {
        expect(tauMs(START)).toBeCloseTo(1, 9);
        expect(START.goal).toBe(0);
    });

    it("computes tau, the 90% time and the settle time", () => {
        const s = { r: R_VALUES.indexOf(1000), c: C_VALUES.indexOf(10), goal: 0 };
        expect(tauMs(s)).toBeCloseTo(10, 9);
        expect(t90Ms(s)).toBeCloseTo(23.03, 2);
        expect(settleMs(s)).toBeCloseTo(50, 9);
    });

    it("clamps at the ends of the parts lists", () => {
        expect(step({ ...START, r: 0 }, "r", -1).r).toBe(0);
        expect(step({ ...START, c: C_VALUES.length - 1 }, "c", 1).c).toBe(C_VALUES.length - 1);
    });

    it("every goal can be reached by following the coach, and only the product matters for goal 1", () => {
        let state = { ...START };
        for (let goal = 0; goal < GOALS.length; goal++) {
            let moves = 0;
            while (nextStep(state).type === "press") {
                const move = nextStep(state);
                state = step(state, move.which, move.direction);
                expect(++moves).toBeLessThan(12);
            }
            expect(check(state).passed, GOALS[goal].id).toBe(true);
            state = advance(state);
        }
        expect(isDone(state)).toBe(true);
        for (const [r, c] of [[1000, 10], [10000, 1], [100, 100]]) {
            expect(tauMs({ r: R_VALUES.indexOf(r), c: C_VALUES.indexOf(c) })).toBeCloseTo(10, 9);
        }
    });

    it("says why a wrong circuit fails", () => {
        expect(check(START).passed).toBe(false);
        expect(check(START).message).toContain("1 ms");
    });

    it("draws a curve from 0 V toward 5 V that is 63% of the way after one tau", () => {
        const points = curvePoints(10);
        expect(points[0].v).toBe(0);
        expect(points.at(-1).t).toBe(100);
        expect(points.find((p) => p.t >= 10 - 1e-9).v).toBeCloseTo(5 * 0.6321, 1);
        expect(points.at(-1).v).toBeGreaterThan(4.99);
    });
});
