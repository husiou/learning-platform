import { describe, expect, it } from "vitest";
import { GOALS, START, advance, check, isDone, nextStep, releaseBoth, toggle } from "../src/lessons/latch-logic.js";

describe("the latch lab", () => {
    it("sets, holds, resets and holds", () => {
        let s = toggle(START, "s");
        expect([s.q, s.qn]).toEqual([1, 0]);
        s = toggle(s, "s");
        expect([s.s, s.r, s.q]).toEqual([0, 0, 1]); // hold
        s = toggle(s, "r");
        expect(s.q).toBe(0);
        s = toggle(s, "r");
        expect([s.s, s.r, s.q]).toEqual([0, 0, 0]);
    });

    it("turning on both inputs makes both outputs 0", () => {
        const s = toggle(toggle(START, "s"), "r");
        expect([s.q, s.qn]).toEqual([0, 0]);
    });

    it("releasing both at once never settles", () => {
        const both = toggle(toggle(START, "s"), "r");
        const released = releaseBoth(both);
        expect(released.stable).toBe(false);
        expect(released.raced).toBe(true);
    });

    it("does not pass any goal on the start", () => {
        expect(check(START).passed).toBe(false);
    });

    it("finishes every goal when the coach is followed, from any starting input and latch value", () => {
        const starts = [];
        for (const q of [0, 1]) {
            starts.push({ ...START, q, qn: 1 - q });
        }
        starts.push({ ...START, s: 1, r: 0, q: 1, qn: 0 });
        starts.push({ ...START, s: 0, r: 1, q: 0, qn: 1 });
        starts.push({ ...START, s: 1, r: 1, q: 0, qn: 0 });
        for (const [i, start] of starts.entries()) {
            let state = start;
            let guard = 0;
            while (!isDone(state)) {
                const step = nextStep(state);
                if (step.type === "toggle") {
                    state = toggle(state, step.which);
                } else if (step.type === "release") {
                    state = releaseBoth(state);
                } else {
                    expect(check(state).passed, `start ${i} goal ${state.goal}`).toBe(true);
                    state = advance(state);
                }
                expect(++guard, `start ${i} did not finish`).toBeLessThan(40);
            }
            expect(state.goal).toBe(GOALS.length);
        }
    });
});
