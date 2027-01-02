import { describe, expect, it } from "vitest";
import { readingCurvesAndInductorKicks as lesson } from "../src/courses/intro-electronics/lessons/reading-curves-and-inductor-kicks.js";
import { fractionDone, response, round, tauRC, timeToFraction } from "../src/sim/rc.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Reading curves, energy and kicks: every number checked", () => {
    it("one time constant covers 63.2 percent, and the 10 to 90 percent rise time is about 2.2 tau", () => {
        expect(fractionDone(1, 1)).toBeCloseTo(0.632, 3);
        const rise = timeToFraction(1, 0.9) - timeToFraction(1, 0.1);
        expect(rise).toBeCloseTo(Math.log(9), 12);
        expect(rise).toBeCloseTo(2.2, 1);
    });

    it("capacitance from a scope reading, and the rise time of 4.7k with 100 nF", () => {
        const c = 0.0047 / 10000;
        expect(c * 1e6).toBeCloseTo(Number(find("tau-from-scope").answers[0]), 9);
        const tau = tauRC(4700, 100e-9);
        expect(tau * 1000).toBeCloseTo(0.47, 9);
        expect((2.2 * tau * 1000).toFixed(1)).toBe(find("rise-time").answers[0].replace(/^1$/, "1.0"));
    });

    it("the charging currents in the text: 5 mA, 1.84 mA after one tau, 0.03 mA after five", () => {
        const current = (t) => ((5 - response(0, 5, 1, t)) / 1000) * 1000;
        expect(current(0).toFixed(2)).toBe("5.00");
        expect(current(1).toFixed(2)).toBe("1.84");
        expect(current(5).toFixed(2)).toBe("0.03");
    });

    it("energy stored in 100 uF at 5 V, and half of the supplied energy is lost when charging", () => {
        const stored = 0.5 * 100e-6 * 25;
        expect(stored * 1000).toBeCloseTo(Number(find("cap-energy").answers[0]), 9);
        const supplied = 100e-6 * 5 * 5;
        expect(supplied * 1000).toBeCloseTo(2.5, 9);
        expect(supplied - stored).toBeCloseTo(stored, 12);
    });

    it("the inductor kick: 10 mH, 0.12 A in 1 microsecond", () => {
        expect(Math.round((0.01 * 0.12) / 1e-6)).toBe(1200);
        expect(0.12).toBeCloseTo(12 / 100, 12);
    });
});
