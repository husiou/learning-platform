import { describe, expect, it } from "vitest";
import { GOALS, START, WEIGHTS, advance, bitsOf, check, flip, isDone, nextStep, toBinary, toHex, valueOf } from "../src/lessons/bits-logic.js";

describe("bit conversion", () => {
    it("adds up the weights of the bits that are 1", () => {
        expect(valueOf([0, 0, 1, 0, 0, 1, 0, 1])).toBe(37);
        expect(valueOf([1, 1, 1, 1, 1, 1, 1, 1])).toBe(255);
    });

    it("writes binary in two groups of four and hex in two digits", () => {
        expect(toBinary(bitsOf(0xb6))).toBe("1011 0110");
        expect(toHex(bitsOf(0xb6))).toBe("B6");
        expect(toHex(bitsOf(5))).toBe("05");
    });

    it("round-trips every byte", () => {
        for (let n = 0; n < 256; n++) {
            expect(valueOf(bitsOf(n))).toBe(n);
        }
    });

    it("has a weight for every bit", () => {
        expect(WEIGHTS).toHaveLength(8);
    });
});

describe("checking", () => {
    it("tells the learner when the number is too small or too big", () => {
        expect(check(flip(START, 7)).message).toMatch(/too small/);
        expect(check({ bits: [1, 1, 1, 1, 1, 1, 1, 1], goal: 0 }).message).toMatch(/too big/);
    });

    it("does not pass on the start", () => {
        expect(check(START).passed).toBe(false);
    });

    it("moves on to the next goal and leaves the bits alone", () => {
        const next = advance({ bits: bitsOf(37), goal: 0 });
        expect(next.goal).toBe(1);
        expect(valueOf(next.bits)).toBe(37);
    });
});

describe("the coach", () => {
    it("finishes all three goals from every one of the 256 starting patterns", () => {
        for (let n = 0; n < 256; n++) {
            let state = { bits: bitsOf(n), goal: 0 };
            let guard = 0;
            while (!isDone(state)) {
                const step = nextStep(state);
                if (step.type === "flip") {
                    state = flip(state, step.index);
                } else if (step.type === "check") {
                    const result = check(state);
                    expect(result.passed, `start ${n}, goal ${state.goal}`).toBe(true);
                    state = advance(state);
                }
                expect(++guard, `start ${n} did not finish`).toBeLessThan(40);
            }
            expect(GOALS).toHaveLength(3);
        }
    });

    it("flips the leftmost wrong bit first", () => {
        expect(nextStep(START)).toMatchObject({ type: "flip", index: 2, to: 1, weight: 32 });
    });
});
