import { describe, expect, it } from "vitest";
import { gpioOutputsAndPortRegisters as lesson } from "../src/courses/intro-electronics/lessons/gpio-outputs-and-port-registers.js";
import { ledCurrent, round } from "../src/sim/gpio.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("GPIO outputs, thresholds and registers lesson: every number checked", () => {
    it("led-trace against an 8 mA pin limit", () => {
        for (const row of find("led-trace").rows) {
            const ma = ledCurrent(3.3, 2, Number(row[0])) * 1000;
            expect(Number(answerOf(row[1])), row[0]).toBe(round(ma, ma >= 10 ? 0 : 1));
            expect(answerOf(row[2]), row[0]).toBe(ma <= 8 ? "yes" : "no");
        }
    });

    it("noise margins", () => {
        const [VIL, VIH, VOL, VOH] = [0.8, 2.0, 0.4, 2.8];
        const [high, low] = find("margin-trace").rows;
        expect(Number(answerOf(high[2]))).toBeCloseTo(VOH - VIH, 9);
        expect(Number(answerOf(low[2]))).toBeCloseTo(VIL - VOL, 9);
        expect(VOL < VIL && VIL < VIH && VIH < VOH).toBe(true);
    });

    it("setting, clearing and toggling one bit", () => {
        const start = 0b00100001;
        expect(start | (1 << 3)).toBe(Number(find("set-one-pin").answers[0]));
        expect((start | (1 << 3)) & ~(1 << 3) & 0xff).toBe(start);
        expect(((start ^ (1 << 3)) ^ (1 << 3)) & 0xff).toBe(start);
        expect(1 << 3).not.toBe(start | (1 << 3));
    });

    it("RC debounce times", () => {
        for (const row of find("rc-debounce-trace").rows) {
            const r = Number(row[0].split(" ")[0]) * 1e3;
            const c = row[1].includes("nF") ? Number(row[1].split(" ")[0]) * 1e-9 : Number(row[1].split(" ")[0]) * 1e-6;
            const tauMs = r * c * 1000;
            expect(Number(answerOf(row[2]))).toBeCloseTo(tauMs, 9);
            expect(Number(answerOf(row[3]))).toBe(Number((tauMs * 2.3).toFixed(1)));
        }
        expect(1 - Math.exp(-2.3)).toBeGreaterThan(0.89);
        expect(1 - Math.exp(-2.3)).toBeLessThan(0.91);
    });
});
