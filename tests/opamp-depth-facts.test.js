import { describe, expect, it } from "vitest";
import { opAmpCircuits as lesson } from "../src/courses/intro-electronics/lessons/op-amp-circuits.js";
import { nonInvertingGain, output } from "../src/sim/opamp.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("op-amp lesson: the added numbers", () => {
    it("the input difference for a 5 V output at open-loop gain 100,000 is 50 microvolts", () => {
        expect(Math.round((5 / 1e5) * 1e6)).toBe(Number(find("virtual-short-size").answers[0]));
    });

    it("without feedback a 1 mV difference would ask for 100 V, so the output sits on the rail", () => {
        const wanted = (1.001 - 1.0) * 1e5;
        expect(wanted).toBeCloseTo(100, 6);
        expect(output(1.001 - 1.0, 1e5)).toBe(10.5);
    });

    it("the summing amplifier rows", () => {
        for (const row of find("sum-trace").rows) {
            const [r1, r2] = [row[0], row[1]].map((x) => Number(x.split(" ")[0]) * 1000);
            const [v1, v2] = [Number(row[2]), Number(row[3])];
            const vout = -10000 * (v1 / r1 + v2 / r2);
            expect(Number(answerOf(row[4]))).toBeCloseTo(vout, 9);
        }
    });

    it("an offset of 1 mV at a gain of 101 gives about 101 mV", () => {
        const gain = nonInvertingGain(100000, 1000);
        expect(gain).toBe(101);
        expect(Math.round(gain * 1)).toBe(Number(find("offset-error").answers[0]));
    });

    it("the slew-limited frequency is about 8 kHz", () => {
        const f = 0.5e6 / (2 * Math.PI * 10);
        expect(f / 1000).toBeCloseTo(7.958, 3);
        expect(Number(find("slew-limit").answers[0])).toBeCloseTo(f / 1000, 0);
        // the steepest slope of a sine of amplitude Vp at frequency f is 2 pi f Vp
        expect(2 * Math.PI * f * 10).toBeCloseTo(0.5e6, 3);
    });
});
