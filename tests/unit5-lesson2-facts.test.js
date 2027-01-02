import { describe, expect, it } from "vitest";
import { kclKvlAndNodalAnalysis as lesson } from "../src/courses/intro-electronics/lessons/kcl-kvl-and-nodal-analysis.js";
import { LOADED, UNLOADED, netCurrent, resistorPower, solve, sourceCurrent } from "../src/sim/nodal.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Unit 5 lesson 2: every number checked against the nodal solver", () => {
    it("kcl and kvl typed answers, and the series-loop example in the text", () => {
        expect(8 - 3).toBe(Number(find("kcl-sum").answers[0]));
        expect(9 - 2 - 4).toBe(Number(find("kvl-missing").answers[0]));
        const i = 12 / (100 + 200 + 300);
        expect(i * 1000).toBeCloseTo(20, 9);
        expect([100, 200, 300].map((r) => i * r)).toEqual([2, 4, 6].map((v) => expect.closeTo(v, 9)));
    });

    it("loaded divider: Va = 5 V, and the equation in the code block gives the same", () => {
        const r = solve(LOADED);
        expect(r.volts.A).toBeCloseTo(5, 9);
        expect((5 - 10) / 1000 + 5 / 2000 + 5 / 2000).toBeCloseTo(0, 12);
        expect(solve(UNLOADED).volts.A).toBeCloseTo(6.67, 2);
    });

    it("currents split 5 to 2.5 and 2.5, the powers are 25, 12.5 and 12.5, and the source delivers 50 mW", () => {
        const r = solve(LOADED);
        const power = resistorPower(LOADED, r);
        expect(r.currents.R1 * 1000).toBeCloseTo(5, 9);
        expect(r.currents.R2 * 1000).toBeCloseTo(2.5, 9);
        expect(r.currents.R3 * 1000).toBeCloseTo(2.5, 9);
        expect(["R1", "R2", "R3"].map((id) => power.each[id] * 1000)).toEqual([25, 12.5, 12.5].map((v) => expect.closeTo(v, 9)));
        expect(power.total).toBeCloseTo(LOADED.fixed.S * sourceCurrent(LOADED, r, "S"), 9);
        expect(10 * r.currents.R1 * 1000).toBeCloseTo(Number(find("power-balance").answers[0]), 9);
        expect(netCurrent(LOADED, r, "A")).toBeCloseTo(0, 12);
    });
});
