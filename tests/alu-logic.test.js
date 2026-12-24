import { describe, expect, it } from "vitest";
import { PROBLEMS, START, advance, check, flip, isDone, nextStep, solve } from "../src/lessons/alu-logic.js";

describe("the ALU", () => {
    it("adds 7 + 1 and flags the signed overflow", () => {
        expect(solve(PROBLEMS[0])).toEqual({ r: [1, 0, 0, 0], flags: [0, 1, 0, 1] });
    });

    it("subtracts equal numbers to zero, with C set meaning no borrow", () => {
        expect(solve(PROBLEMS[1])).toEqual({ r: [0, 0, 0, 0], flags: [1, 0, 1, 0] });
    });

    it("keeps C and V at 0 for AND", () => {
        expect(solve(PROBLEMS[2])).toEqual({ r: [1, 0, 0, 0], flags: [0, 1, 0, 0] });
    });

    it("subtracts 3 - 4 to -1 and borrows (C = 0)", () => {
        expect(solve(PROBLEMS[3])).toEqual({ r: [1, 1, 1, 1], flags: [0, 1, 0, 0] });
    });

    it("never says N and Z at the same time", () => {
        for (const problem of PROBLEMS) {
            const [z, n] = solve(problem).flags;
            expect(z && n).toBe(0);
        }
    });
});

describe("checking", () => {
    it("does not pass on the start", () => {
        expect(check(START).passed).toBe(false);
    });
});

describe("the coach", () => {
    it("finishes every problem from any starting pattern of the eight cells", () => {
        for (let mask = 0; mask < 256; mask++) {
            let state = { ...START, r: [0, 1, 2, 3].map((i) => (mask >> i) & 1), flags: [0, 1, 2, 3].map((i) => (mask >> (i + 4)) & 1) };
            let guard = 0;
            while (!isDone(state)) {
                const step = nextStep(state);
                if (step.type === "flip") {
                    state = flip(state, step.kind, step.index);
                } else {
                    expect(check(state).passed, `mask ${mask} problem ${state.problem}`).toBe(true);
                    state = advance(state);
                }
                expect(++guard, `mask ${mask} did not finish`).toBeLessThan(80);
            }
        }
    });
});
