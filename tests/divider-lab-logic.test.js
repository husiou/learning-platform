import { describe, expect, it } from "vitest";
import { GOALS, LOADS, R2_VALUES, START, advance, check, isDone, nextStep, outVolts, sagPercent, sourceAmps, sourceWatts, step, unloadedVolts } from "../src/lessons/divider-lab-logic.js";
import { LOADED, solve } from "../src/sim/nodal.js";

const at = (r2, load, goal = 0) => ({ r: R2_VALUES.indexOf(r2), l: LOADS.indexOf(load), goal });

describe("Divider lab logic", () => {
    it("starts with R2 = 470 ohms and no load", () => {
        expect(unloadedVolts(START)).toBeCloseTo(10 * 470 / 1470, 9);
    });

    it("agrees with the lesson's loaded and unloaded divider", () => {
        expect(unloadedVolts(at(2000, Infinity))).toBeCloseTo(6.6667, 3);
        expect(outVolts(at(2000, 2000))).toBeCloseTo(5, 9);
        expect(sourceAmps(at(2000, 2000))).toBeCloseTo(0.005, 9);
        expect(sourceWatts(at(2000, 2000))).toBeCloseTo(0.05, 9);
    });

    it("agrees with the nodal solver for the lesson's loaded divider", () => {
        const result = solve(LOADED);
        const volts = result.A ?? result.volts?.A ?? result.v?.A;
        expect(volts).toBeCloseTo(outVolts(at(2000, 2000)), 6);
    });

    it("a load ten times R2 sags the output by less than 5%", () => {
        expect(sagPercent(at(1000, 10000))).toBeCloseTo(4.76, 2);
        expect(sagPercent(at(1000, 4700))).toBeGreaterThan(5);
    });

    it("half of 5 V needs R2 = 1 kΩ with a 500 Ω load, and nothing else in the lists", () => {
        const hits = [];
        for (const r of R2_VALUES) for (const l of LOADS) if (GOALS[3].test(at(r, l, 3))) hits.push([r, l]);
        expect(hits).toEqual([[1000, 500]]);
    });

    it("the heavy-load goal only works with some R2 values", () => {
        expect(GOALS[2].test(at(1000, 2000, 2))).toBe(false);
        expect(GOALS[2].test(at(2000, 2000, 2))).toBe(true);
    });

    it("clamps at the ends", () => {
        expect(step(at(220, Infinity), "r", -1).r).toBe(0);
        expect(step(at(10000, 220), "l", 1).l).toBe(LOADS.length - 1);
    });

    it("following the coach finishes every goal", () => {
        let state = { ...START };
        for (let g = 0; g < GOALS.length; g++) {
            let moves = 0;
            while (nextStep(state).type === "press") {
                const m = nextStep(state);
                state = step(state, m.which, m.direction);
                expect(++moves).toBeLessThan(20);
            }
            expect(check(state).passed, GOALS[g].id).toBe(true);
            state = advance(state);
        }
        expect(isDone(state)).toBe(true);
    });
});
