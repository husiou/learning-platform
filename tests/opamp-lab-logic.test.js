import { describe, expect, it } from "vitest";
import { GOALS, MODES, RF_VALUES, START, VIN_VALUES, advance, bandwidthHz, check, clipped, gain, isDone, nextStep, out, step } from "../src/lessons/opamp-lab-logic.js";

const at = (m, rf, v, goal = 0) => ({ m, f: RF_VALUES.indexOf(rf), v: VIN_VALUES.indexOf(v), goal });

describe("Op-amp lab logic", () => {
    it("matches the lesson's numbers", () => {
        expect(gain(at(1, 10000, 0.5))).toBe(11);
        expect(out(at(1, 10000, 0.5))).toBeCloseTo(5.5, 9);
        expect(out(at(1, 10000, 1.5))).toBe(10.5);
        expect(clipped(at(1, 10000, 1.5))).toBe(true);
        expect(out(at(0, 10000, -1))).toBeCloseTo(10, 9);
        expect(bandwidthHz(at(1, 10000, 0.5))).toBeCloseTo(90909.09, 1);
        expect(bandwidthHz(at(0, 100000, 0.5))).toBeCloseTo(1e6 / 101, 6); // inverting: divide by 1 + Rf / Rg
        expect(bandwidthHz(at(0, 10000, 0.5))).toBeCloseTo(bandwidthHz(at(1, 10000, 0.5)), 6);
    });

    it("the widest-bandwidth goal has exactly the answers the lesson implies", () => {
        const hits = [];
        for (const m of [0, 1]) for (const rf of RF_VALUES) if (GOALS[3].test(at(m, rf, 0.5, 3))) hits.push([MODES[m], rf]);
        expect(hits).toEqual([["Inverting", 10000], ["Non-inverting", 10000]]);
    });

    it("clamps at the ends", () => {
        expect(step(at(0, 1000, -1.5), "v", -1).v).toBe(0);
        expect(step(at(1, 100000, 2), "m", 1).m).toBe(1);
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

    it("explains a wrong build with the player's numbers", () => {
        expect(check(START).message).toContain("-1");
    });
});
