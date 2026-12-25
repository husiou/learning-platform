import { describe, expect, it } from "vitest";
import { timersPwmAndAdc as lesson } from "../src/courses/intro-electronics/lessons/timers-pwm-and-adc.js";
import { adcCode, adcSteps, average, codeToVolts, duty, lsb, periodSeconds, pwmHz, round, tickHz, waveform } from "../src/sim/pwm.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 7 lesson 2: every number checked", () => {
    it("timer-trace and prescaler", () => {
        expect(tickHz(16e6, 64)).toBe(250000);
        for (const row of find("timer-trace").rows) {
            const top = Number(row[0]);
            expect(Number(answerOf(row[1])), `counts ${top}`).toBe(top + 1);
            expect(Number(answerOf(row[2])), `ms ${top}`).toBeCloseTo(periodSeconds(16e6, 64, top) * 1000, 9);
            expect(Number(answerOf(row[3])), `Hz ${top}`).toBeCloseTo(pwmHz(16e6, 64, top), 6);
        }
        expect(tickHz(16e6, 8) / 1000).toBe(Number(find("prescale").answers[0]));
        expect(1 / tickHz(16e6, 64) * 1e6).toBe(4);
    });

    it("pwm-trace and compare value", () => {
        for (const row of find("pwm-trace").rows) {
            const d = duty(Number(row[0]), 249);
            expect(Number(answerOf(row[1])), row[0]).toBeCloseTo(d * 100, 9);
            expect(Number(answerOf(row[2])), row[0]).toBeCloseTo(average(d, 3.3), 9);
        }
        expect(duty(Number(find("compare-for-30").answers[0]), 249)).toBeCloseTo(0.3, 9);
    });

    it("the waveform has the stated duty and the diagram uses the same helper", () => {
        for (const c of [25, 125, 200]) {
            const w = waveform(c, 249, 1);
            expect(w.length).toBe(250);
            expect(w.filter((x) => x === 1).length).toBe(c);
        }
    });

    it("adc-trace, step size and resolution", () => {
        for (const row of find("adc-trace").rows) {
            expect(Number(answerOf(row[2])), row.join(" ")).toBe(adcCode(Number(row[0]), 3.3, Number(row[1])));
        }
        expect(adcSteps(10)).toBe(1024);
        expect(round(lsb(3.3, 10) * 1000, 2)).toBe(Number(find("lsb-10").answers[0]));
        expect(round(lsb(3.3, 12) * 1000, 2)).toBe(0.81);
        expect(round(lsb(3.3, 10) / 0.01, 2)).toBe(0.32);
        expect(round(lsb(3.3, 12) / 0.01, 2)).toBe(0.08);
        expect(lsb(3.3, 10) / lsb(3.3, 12)).toBe(4);
        expect(round(codeToVolts(310, 3.3, 10), 3)).toBe(Number(find("code-to-volts").answers[0]));
    });
});
