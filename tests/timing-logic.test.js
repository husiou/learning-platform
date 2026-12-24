import { describe, expect, it } from "vitest";
import { DESIGNS, START, advance, check, holdOk, isDone, nextStep, slack, stepDelay, stepPeriod, tMin } from "../src/lessons/timing-logic.js";

function follow(start) {
    let s = start;
    for (let guard = 0; !isDone(s); guard++) {
        expect(guard).toBeLessThan(80);
        const step = nextStep(s);
        if (step.type === "period") s = stepPeriod(s, step.by);
        else if (step.type === "delay") s = stepDelay(s, step.by);
        else {
            expect(check(s).passed).toBe(true);
            s = advance(s);
        }
    }
    return s;
}

describe("the timing budget lab", () => {
    it("the smallest passing periods are 9 ns and 12 ns", () => {
        expect(tMin(DESIGNS[0])).toBe(9);
        expect(tMin(DESIGNS[1])).toBe(12);
    });

    it("too short fails, too long wastes slack, exactly right passes", () => {
        let s = { ...START, period: 8 };
        expect(slack(s)).toBe(-1);
        expect(check(s).passed).toBe(false);
        s = { ...START, period: 12 };
        expect(check(s).message).toMatch(/3 ns of slack/);
        s = { ...START, period: 9 };
        expect(check(s).passed).toBe(true);
    });

    it("hold ignores the clock period and is fixed by delay on the fast path", () => {
        const base = { ...START, goal: 2 };
        for (const period of [1, 5, 10, 20]) expect(holdOk({ ...base, period })).toBe(false);
        expect(holdOk(stepDelay(base, 1))).toBe(false);
        expect(holdOk(stepDelay(base, 2))).toBe(true);
        expect(holdOk({ ...stepDelay(base, 2), period: 3 })).toBe(true);
    });

    it("hold goal needs the learner to try the period first", () => {
        const fixed = stepDelay({ ...START, goal: 2 }, 2);
        expect(check(fixed).passed).toBe(false);
        expect(check(stepPeriod(fixed, -1)).passed).toBe(true);
    });

    it("keeps the period in range", () => {
        expect(stepPeriod({ ...START, period: 1 }, -1).period).toBe(1);
        expect(stepPeriod({ ...START, period: 20 }, 1).period).toBe(20);
    });

    it("the coach finishes all three goals, from every starting period and delay", () => {
        for (let period = 1; period <= 20; period++) for (const delay of [0, 1, 4]) {
            expect(follow({ ...START, period, delay }).goal).toBe(3);
        }
    });
});
