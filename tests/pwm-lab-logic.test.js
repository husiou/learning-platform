import { describe, expect, it } from "vitest";
import { DUTIES, GOALS, PRESCALERS, START, TOPS, advance, check, compare, frequency, isDone, nextStep, step, tick, volts } from "../src/lessons/pwm-lab-logic.js";

const at = (prescaler, top, duty, goal = 0) => ({ p: PRESCALERS.indexOf(prescaler), t: TOPS.indexOf(top), d: DUTIES.indexOf(duty), goal });

describe("PWM lab logic", () => {
    it("starts at prescaler 256, top 99 and 50%", () => {
        expect(frequency(START)).toBeCloseTo(625, 6);
        expect(compare(START)).toBe(50);
    });

    it("matches the lesson's numbers", () => {
        expect(tick(at(64, 249, 50))).toBe(250000);
        expect(frequency(at(64, 249, 50))).toBeCloseTo(1000, 9);
        expect(volts(at(64, 249, 30))).toBeCloseTo(1.5, 9);
        expect(frequency(at(1024, 999, 50))).toBeCloseTo(15.625, 6);
    });

    it("only one prescaler and top pair makes exactly 1 kHz", () => {
        const hits = [];
        for (const p of PRESCALERS) for (const t of TOPS) if (GOALS[0].test(at(p, t, 50))) hits.push([p, t]);
        expect(hits).toEqual([[64, 249]]);
    });

    it("every duty step is a whole number of counts, so the compare value never needs rounding", () => {
        for (const t of TOPS) for (const d of DUTIES) expect(Number.isInteger((d * (t + 1)) / 100), `${t} ${d}`).toBe(true);
    });

    it("clamps at the ends", () => {
        expect(step(at(8, 9, 10), "p", -1).p).toBe(0);
        expect(step(at(1024, 999, 90), "t", 1).t).toBe(TOPS.length - 1);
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

    it("explains a wrong answer using the player's own numbers", () => {
        const r = check(START);
        expect(r.passed).toBe(false);
        expect(r.message).toContain("625 Hz");
    });
});
