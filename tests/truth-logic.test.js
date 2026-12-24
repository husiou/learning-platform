import { describe, expect, it } from "vitest";
import { GOALS, START, advance, check, expected, flip, isDone, nextStep, rowsOf } from "../src/lessons/truth-logic.js";

describe("truth tables", () => {
    it("lists inputs in counting order", () => {
        expect(rowsOf(GOALS[0])).toEqual([[0, 0], [0, 1], [1, 0], [1, 1]]);
        expect(rowsOf(GOALS[2])).toHaveLength(8);
        expect(rowsOf(GOALS[2])[5]).toEqual([1, 0, 1]);
    });

    it("computes the three expressions", () => {
        expect(expected(0)).toEqual([0, 1, 1, 0]);
        expect(expected(1)).toEqual([1, 1, 1, 0]);
        expect(expected(2)).toEqual([0, 1, 0, 1, 0, 1, 1, 1]);
    });

    it("does not pass on the start, and says where to look", () => {
        const result = check(START);
        expect(result.passed).toBe(false);
        expect(result.message).toMatch(/2 rows are wrong/);
        expect(result.message).toMatch(/A=0, B=1/);
    });

    it("gives the next table the right number of rows", () => {
        expect(advance(START).out).toHaveLength(4);
        expect(advance(advance(START)).out).toHaveLength(8);
        expect(isDone(advance(advance(advance(START))))).toBe(true);
    });
});

describe("the coach", () => {
    it("fills every table from any starting column of outputs", () => {
        for (let mask = 0; mask < 256; mask++) {
            let state = { goal: 0, out: Array.from({ length: 4 }, (_, i) => (mask >> i) & 1) };
            let guard = 0;
            while (!isDone(state)) {
                const step = nextStep(state);
                if (step.type === "flip") {
                    state = flip(state, step.row);
                } else {
                    expect(check(state).passed, `mask ${mask} goal ${state.goal}`).toBe(true);
                    state = advance(state);
                    if (!isDone(state) && state.out.length === 8) {
                        state = { ...state, out: Array.from({ length: 8 }, (_, i) => (mask >> i) & 1) };
                    }
                }
                expect(++guard, `mask ${mask} did not finish`).toBeLessThan(60);
            }
        }
    });
});
