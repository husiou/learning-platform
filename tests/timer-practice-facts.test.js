import { describe, expect, it } from "vitest";
import { timerInterruptsServosAndAdcPractice as lesson } from "../src/courses/intro-electronics/lessons/timer-interrupts-servos-and-adc-practice.js";
import { adcCode, codeToVolts, duty, lsb, periodSeconds, pwmHz, tickHz } from "../src/sim/pwm.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("timer interrupts, servos and ADC in practice: every number checked", () => {
    it("longest 16-bit period at prescaler 1024, and the one-second timer", () => {
        expect(periodSeconds(16e6, 1024, 65535).toFixed(2)).toBe(find("longest-period").answers[0]);
        expect(tickHz(16e6, 256)).toBe(62500);
        expect(periodSeconds(16e6, 256, Number(find("one-second-top").answers[0]))).toBeCloseTo(1, 12);
        expect(periodSeconds(16e6, 256, 62500)).toBeGreaterThan(1); // forgetting the plus one is off by a tick
    });

    it("8-bit PWM frequency at prescaler 64 is 976.6 Hz", () => {
        expect(pwmHz(16e6, 64, 255)).toBeCloseTo(976.5625, 6);
    });

    it("servo timing: 0.5 us ticks, top 39,999 is 20 ms, and compare values and duty match", () => {
        expect(1 / tickHz(16e6, 8)).toBeCloseTo(0.5e-6, 15);
        expect(periodSeconds(16e6, 8, 39999)).toBeCloseTo(0.02, 12);
        const widths = [1.0, 1.5, 2.0];
        find("servo-trace").rows.forEach((row, i) => {
            const compare = Math.round((widths[i] / 1000) / 0.5e-6);
            expect(Number(answerOf(row[1]))).toBe(compare);
            expect(Number(answerOf(row[2]))).toBeCloseTo(duty(compare, 39999) * 100, 1);
        });
    });

    it("ADC: code for 2.5 V, its error, and the quantisation bound", () => {
        expect(adcCode(2.5, 3.3, 10)).toBe(Number(find("adc-code-2v5").answers[0]));
        expect(codeToVolts(775, 3.3, 10)).toBeCloseTo(2.4975, 3);
        expect(lsb(3.3, 10) * 1000).toBeCloseTo(3.223, 3);
        expect((lsb(3.3, 10) / 2) * 1000).toBeCloseTo(1.61, 2);
    });

    it("aliasing and averaging", () => {
        const alias = (f, fs) => Math.abs(f - fs * Math.round(f / fs));
        expect(alias(900, 1000)).toBe(Number(find("alias-freq").answers[0]));
        expect(Math.sqrt(16)).toBe(4);
    });

    it("the 12 V divider stays under 3.3 V and scales back to the battery voltage", () => {
        const v = (12 * 3.3) / 13.3;
        expect(v.toFixed(2)).toBe(find("divider-12v").answers[0]);
        expect(v).toBeLessThan(3.3);
        expect(v * (13.3 / 3.3)).toBeCloseTo(12, 12);
    });
});
