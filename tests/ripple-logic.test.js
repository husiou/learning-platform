import { describe, expect, it } from "vitest";
import { PROBLEMS, START, advance, carryIn, check, flip, isDone, nextStep, solve } from "../src/lessons/ripple-logic.js";

const value = (bits) => bits.reduce((n, bit) => n * 2 + bit, 0);

describe("solving the additions", () => {
    it("gives the same answer as real addition", () => {
        for (const problem of PROBLEMS) {
            const { sum, carry } = solve(problem);
            expect(value(sum) + (carry[0] ? 16 : 0)).toBe(value(problem.a) + value(problem.b));
        }
    });

    it("carries from the right through every column in the last problem", () => {
        expect(solve(PROBLEMS[2])).toEqual({ sum: [0, 0, 0, 0], carry: [1, 1, 1, 1] });
    });

    it("passes the carry from one column to the one on its left", () => {
        expect(carryIn({ carry: [0, 0, 1, 0] }, 1)).toBe(1);
        expect(carryIn({ carry: [1, 1, 1, 1] }, 3)).toBe(0);
    });
});

describe("checking", () => {
    it("does not pass on the start and points at the rightmost wrong column", () => {
        const result = check(START);
        expect(result.passed).toBe(false);
        expect(result.message).toMatch(/column for bit 0/);
    });
});

describe("the coach", () => {
    it("finishes every problem from any starting pattern of the eight cells", () => {
        for (let mask = 0; mask < 256; mask++) {
            let state = { ...START, sum: [0, 1, 2, 3].map((i) => (mask >> i) & 1), carry: [0, 1, 2, 3].map((i) => (mask >> (i + 4)) & 1) };
            let guard = 0;
            while (!isDone(state)) {
                const step = nextStep(state);
                if (step.type === "flip") {
                    state = flip(state, step.kind, step.col);
                } else {
                    expect(check(state).passed, `mask ${mask} problem ${state.problem}`).toBe(true);
                    state = advance(state);
                }
                expect(++guard, `mask ${mask} did not finish`).toBeLessThan(60);
            }
        }
    });
});
