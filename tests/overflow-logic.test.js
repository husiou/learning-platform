import { describe, expect, it } from "vitest";
import { GOALS, START, add4, advance, check, flip, isDone, meets, nextStep, signed, toBits } from "../src/lessons/overflow-logic.js";

describe("four-bit addition", () => {
    it("matches the worked examples from the lesson", () => {
        expect(add4([1, 1, 1, 1], [0, 0, 0, 1])).toEqual({ sum: [0, 0, 0, 0], carry: true, overflow: false });
        expect(add4([0, 1, 0, 1], [0, 0, 1, 1])).toEqual({ sum: [1, 0, 0, 0], carry: false, overflow: true });
        expect(add4([1, 1, 0, 0], [1, 1, 0, 1])).toEqual({ sum: [1, 0, 0, 1], carry: true, overflow: false });
        expect(add4([1, 0, 0, 0], [1, 0, 0, 0])).toEqual({ sum: [0, 0, 0, 0], carry: true, overflow: true });
    });

    it("reads signed values", () => {
        expect(signed([1, 1, 1, 1])).toBe(-1);
        expect(signed([1, 0, 1, 0])).toBe(-6);
        expect(signed([0, 1, 1, 1])).toBe(7);
    });

    it("agrees with real arithmetic: overflow exactly when the signed answer leaves -8 to 7", () => {
        for (let x = 0; x < 16; x++) {
            for (let y = 0; y < 16; y++) {
                const a = toBits(x);
                const b = toBits(y);
                const exact = signed(a) + signed(b);
                expect(add4(a, b).overflow, `${x}+${y}`).toBe(exact < -8 || exact > 7);
                expect(add4(a, b).carry, `${x}+${y}`).toBe(x + y > 15);
            }
        }
    });
});

describe("the goals", () => {
    it("has a canonical example that meets each goal", () => {
        GOALS.forEach((goal, i) => {
            expect(meets({ a: goal.canonical.a, b: goal.canonical.b, goal: i })).toBe(true);
        });
    });

    it("does not pass on the start", () => {
        expect(check(START).passed).toBe(false);
        expect(check(START).message).toMatch(/carry-out: no/);
    });
});

describe("the coach", () => {
    it("finishes all three goals from every one of the 256 starting pairs", () => {
        for (let x = 0; x < 16; x++) {
            for (let y = 0; y < 16; y++) {
                let state = { a: toBits(x), b: toBits(y), goal: 0 };
                let guard = 0;
                while (!isDone(state)) {
                    const step = nextStep(state);
                    if (step.type === "flip") {
                        state = flip(state, step.which, step.index);
                    } else {
                        expect(check(state).passed, `start ${x},${y} goal ${state.goal}`).toBe(true);
                        state = advance(state);
                    }
                    expect(++guard, `start ${x},${y} did not finish`).toBeLessThan(40);
                }
            }
        }
    });
});
