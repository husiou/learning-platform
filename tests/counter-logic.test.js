import { describe, expect, it } from "vitest";
import { GOALS, MAX, START, clock, isDone, nextStep, nextValue, predict, setSwitch } from "../src/lessons/counter-logic.js";

describe("the counter bench", () => {
    it("makes the learner predict before clocking", () => {
        const s = clock(START);
        expect(s.value).toBe(0);
        expect(s.total).toBe(0);
        expect(s.note).toMatch(/Predict/);
    });

    it("counts, holds, resets and rolls over like a 3-bit counter", () => {
        let s = START;
        for (let i = 1; i <= 8; i++) {
            s = clock(predict(s, nextValue(s)));
            expect(s.value).toBe(i % 8);
        }
        s = clock(predict(setSwitch(s, "enable", 0), s.value));
        expect(s.value).toBe(0);
        s = clock(predict(setSwitch(setSwitch(START, "enable", 1), "reset", 1), 0));
        expect(s.value).toBe(0);
    });

    it("scores right and wrong predictions", () => {
        let s = clock(predict(START, 1)); // 0 -> 1, right
        s = clock(predict(s, 5)); // 1 -> 2, wrong
        expect([s.right, s.total]).toEqual([1, 2]);
        expect(s.last).toMatchObject({ predicted: 5, after: 2, correct: false });
    });

    it("advances a goal only when the clock edge meets it", () => {
        // reset goal: clocking with reset off does not meet it
        expect(clock(predict(START, 1)).goal).toBe(0);
        expect(clock(predict(setSwitch(START, "reset", 1), 0)).goal).toBe(1);
    });

    it("the hold goal needs a non-zero count, so holding at 0 does not count", () => {
        const at0 = { ...START, goal: 2, enable: 0, value: 0 };
        expect(clock(predict(at0, 0)).goal).toBe(2);
        const at2 = { ...START, goal: 2, enable: 0, value: 2 };
        expect(clock(predict(at2, 2)).goal).toBe(3);
    });

    it("the rollover goal needs a 7 -> 0 edge", () => {
        const at7 = { ...START, goal: 3, value: MAX };
        expect(clock(predict(at7, 0)).goal).toBe(4);
        expect(clock(predict({ ...START, goal: 3, value: 3 }, 4)).goal).toBe(3);
    });

    it("the priority goal needs both switches on with a non-zero count", () => {
        expect(clock(predict({ ...START, goal: 4, value: 3, reset: 1, enable: 1 }, 0)).goal).toBe(5);
        expect(clock(predict({ ...START, goal: 4, value: 0, reset: 1, enable: 1 }, 0)).goal).toBe(4);
        expect(clock(predict({ ...START, goal: 4, value: 3, reset: 1, enable: 0 }, 0)).goal).toBe(4);
    });

    it("finishes every goal when the coach is followed, from every starting count and switch setting", () => {
        for (let value = 0; value <= MAX; value++) for (const reset of [0, 1]) for (const enable of [0, 1]) {
            let s = { ...START, value, reset, enable };
            let guard = 0;
            while (!isDone(s)) {
                const step = nextStep(s);
                if (step.type === "switch") s = setSwitch(s, step.which, step.to);
                else if (step.type === "predict") s = predict(s, step.value);
                else s = clock(s);
                expect(++guard, `start ${value}/${reset}/${enable} did not finish`).toBeLessThan(80);
            }
            expect(s.goal).toBe(GOALS.length);
            expect(s.right, `coach predictions at ${value}/${reset}/${enable}`).toBe(s.total);
        }
    });
});
