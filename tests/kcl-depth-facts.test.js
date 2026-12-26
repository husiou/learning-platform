import { describe, expect, it } from "vitest";
import { kclKvlAndNodalAnalysis as lesson } from "../src/courses/intro-electronics/lessons/kcl-kvl-and-nodal-analysis.js";
import { solve, LOADED } from "../src/sim/nodal.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const par = (a, b) => (a * b) / (a + b);

describe("KCL/KVL lesson: Thevenin, maximum power and superposition", () => {
    const vth = (10 * 2000) / 3000;
    const rth = par(1000, 2000);

    it("the Thevenin equivalent of the divider matches the nodal solution when loaded", () => {
        expect(vth).toBeCloseTo(6.667, 3);
        expect(rth).toBeCloseTo(666.67, 2);
        const loaded = vth * 2000 / (rth + 2000);
        expect(loaded.toFixed(1)).toBe(find("thevenin-load").answers[0]);
        expect(loaded).toBeCloseTo(solve(LOADED).volts.A, 9);
    });

    it("power in each load, and the maximum is at the load equal to Rth and equals Vth squared over 4 Rth", () => {
        const power = (rl) => (vth / (rth + rl)) ** 2 * rl;
        for (const row of find("max-power-trace").rows) {
            const rl = Number(row[0]);
            expect(answerOf(row[2])).toBe((power(rl) * 1000).toFixed(1));
            expect(Number(row[1])).toBeCloseTo((vth / (rth + rl)) * 1000, 1);
        }
        expect(power(rth)).toBeCloseTo(vth ** 2 / (4 * rth), 12);
        for (let rl = 50; rl <= 5000; rl += 50) expect(power(rl)).toBeLessThanOrEqual(power(rth) + 1e-12);
        // half of the power is lost in the source at the matched load
        expect(power(rth) / ((vth / (2 * rth)) ** 2 * rth + power(rth))).toBeCloseTo(0.5, 12);
    });

    it("superposition agrees with the nodal solution, but powers do not add", () => {
        const two = { fixed: { S1: 10, S2: 4 }, resistors: [{ id: "R1", a: "S1", b: "A", ohms: 1000 }, { id: "R2", a: "S2", b: "A", ohms: 1000 }, { id: "R3", a: "A", b: "0", ohms: 2000 }] };
        const only = (v1, v2) => solve({ ...two, fixed: { S1: v1, S2: v2 } }).volts.A;
        const [a, b, both] = find("superposition-trace").rows.map((r) => answerOf(r[2]));
        expect(a).toBe(only(10, 0).toFixed(1));
        expect(b).toBe(only(0, 4).toFixed(1));
        expect(both).toBe(solve(two).volts.A.toFixed(1));
        expect(only(10, 0) + only(0, 4)).toBeCloseTo(solve(two).volts.A, 9);
        expect(3 ** 2 + 3 ** 2).not.toBe((3 + 3) ** 2);
    });
});
