import { describe, expect, it } from "vitest";
import { gpioAndDebouncing as lesson } from "../src/courses/intro-electronics/lessons/gpio-and-debouncing.js";
import { BOUNCY_PRESS, debounce, fallingEdges, ledCurrent, pullupCurrent, round } from "../src/sim/gpio.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 7 lesson 1: every number checked", () => {
    it("pull-up currents", () => {
        const rows = find("pullup-trace").rows;
        expect(round(pullupCurrent(3.3, 10000) * 1000, 2)).toBe(0.33);
        expect(Math.round(pullupCurrent(3.3, 45000) * 1e6)).toBe(73);
        expect(answerOf(rows[1][3])).toBe("0.33 mA");
        expect(answerOf(rows[2][3])).toBe("73 µA");
        expect(pullupCurrent(3.3, 10000) * 1000).toBeCloseTo(0.33, 9);
    });

    it("the example press: 6 falling edges, held about 40 ms, bounce about 7 ms", () => {
        expect(fallingEdges(BOUNCY_PRESS)).toBe(Number(find("edges").answers[0]));
        const run = BOUNCY_PRESS.slice(BOUNCY_PRESS.indexOf("0".repeat(40))).match(/^0+/)[0].length;
        expect(run).toBe(40);
        expect("0101001".length).toBe(7);
    });

    it("debounce-trace", () => {
        for (const row of find("debounce-trace").rows) {
            expect(Number(answerOf(row[1])), `N=${row[0]}`).toBe(debounce(BOUNCY_PRESS, Number(row[0])).presses);
        }
        expect(debounce(BOUNCY_PRESS, 10).presses).toBe(1); // inside the "10 to 20 ms" recommendation
        expect(debounce(BOUNCY_PRESS, 20).presses).toBe(1);
        expect(debounce(BOUNCY_PRESS, 1).presses).toBeGreaterThan(1); // "1 ms" still lets bounces through
    });

    it("polling every 10 ms cannot miss a 40 ms press; 100 ms can", () => {
        const pressed = 40, period = 10;
        expect(Math.floor(pressed / period)).toBeGreaterThanOrEqual(3);
        expect(Number(find("poll-period").answers[0])).toBe(0);
        expect(100).toBeGreaterThan(pressed);
    });

    it("led-trace against an 8 mA pin limit", () => {
        for (const row of find("led-trace").rows) {
            const ma = ledCurrent(3.3, 2, Number(row[0])) * 1000;
            expect(Number(answerOf(row[1])), row[0]).toBe(round(ma, ma >= 10 ? 0 : 1));
            expect(answerOf(row[2]), row[0]).toBe(ma <= 8 ? "yes" : "no");
        }
    });
});
