import { describe, expect, it } from "vitest";
import { GOALS, N_VALUES, SIGNAL, START, advance, check, isDone, nextStep, outcome, step, waitOf } from "../src/lessons/debounce-lab-logic.js";

const at = (n, goal = 0) => ({ n: N_VALUES.indexOf(n), goal });

describe("Debounce lab logic", () => {
    it("starts at a wait of 5 samples with goal one", () => {
        expect(waitOf(START)).toBe(5);
        expect(START.goal).toBe(0);
    });

    it("the outcomes match what the lesson teaches", () => {
        expect(outcome(at(1)).presses).toBe(6);
        expect(outcome(at(2))).toMatchObject({ presses: 1, released: true });
        expect(outcome(at(10))).toMatchObject({ presses: 1, released: true });
        expect(outcome(at(30))).toMatchObject({ presses: 1, released: false });
        expect(outcome(at(45)).presses).toBe(0);
    });

    it("explains the two ends of the range with the signal's own numbers", () => {
        expect(SIGNAL.endsWith("1".repeat(20))).toBe(true); // 20 samples high after release: shorter than a wait of 30
        expect(SIGNAL).toContain("0".repeat(40));
        expect(SIGNAL).not.toContain("0".repeat(41));
    });

    it("only a wait of 2 is the smallest that works", () => {
        expect(GOALS[1].test(at(2, 1))).toBe(true);
        expect(GOALS[1].test(at(3, 1))).toBe(false);
        expect(GOALS[1].test(at(1, 1))).toBe(false);
    });

    it("clamps at both ends", () => {
        expect(step(at(1), -1).n).toBe(0);
        expect(step(at(45), 1).n).toBe(N_VALUES.length - 1);
    });

    it("following the coach finishes every goal", () => {
        let state = { ...START };
        for (let g = 0; g < GOALS.length; g++) {
            let moves = 0;
            while (nextStep(state).type === "press") {
                state = step(state, nextStep(state).direction);
                expect(++moves).toBeLessThan(12);
            }
            expect(check(state).passed, GOALS[g].id).toBe(true);
            state = advance(state);
        }
        expect(isDone(state)).toBe(true);
    });

    it("gives a reason when the answer is wrong", () => {
        expect(check(START).passed).toBe(false);
        expect(check(START).message).toContain("5");
    });
});
