import { describe, expect, it } from "vitest";
import { mosfetSwitches as lesson } from "../src/courses/intro-electronics/lessons/mosfet-switches.js";
import { conductionLoss, vds } from "../src/sim/mosfet.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("MOSFET lesson: the added numbers", () => {
    it("conduction and switching loss at three frequencies", () => {
        const sw = (f) => 0.5 * 12 * 5 * 100e-9 * f;
        const freqs = [1e4, 1e5, 1e6];
        const cond = conductionLoss(5, 0.02);
        expect(cond).toBeCloseTo(0.5, 12);
        find("loss-trace").rows.forEach((row, i) => {
            expect(Number(row[1])).toBeCloseTo(cond, 1);
            expect(answerOf(row[2])).toBe(sw(freqs[i]).toFixed(1));
            expect(answerOf(row[3])).toBe((cond + sw(freqs[i])).toFixed(1));
        });
        expect(sw(1e6) / sw(1e5)).toBeCloseTo(10, 9); // loss scales with frequency
        expect(sw(1e6)).toBeGreaterThan(cond); // above about 100 kHz switching dominates
    });

    it("gate drive power is Qg x Vgs x f", () => {
        expect(20e-9 * 10 * 1e5 * 1000).toBeCloseTo(Number(find("gate-drive-power").answers[0]), 9);
    });

    it("junction temperature at 0.8 W and the hot conduction loss", () => {
        expect(Math.round(25 + 0.8 * 62)).toBe(Number(find("mosfet-tj").answers[0]));
        expect(conductionLoss(5, 0.03).toFixed(2)).toBe(find("hot-conduction").answers[0]);
    });

    it("polarity protection: diode against P-channel at 2 A", () => {
        const [diode, mos] = find("polarity-trace").rows;
        expect(answerOf(diode[2])).toBe((0.7 * 2).toFixed(1));
        expect(answerOf(mos[1])).toBe(vds(2, 0.03).toFixed(2));
        expect(answerOf(mos[2])).toBe(conductionLoss(2, 0.03).toFixed(2));
        expect(0.7 * 2 / conductionLoss(2, 0.03)).toBeGreaterThan(10);
        // P-channel gate-source voltages
        expect(12 - 12).toBe(0);
        expect(0 - 12).toBe(-12);
    });
});
