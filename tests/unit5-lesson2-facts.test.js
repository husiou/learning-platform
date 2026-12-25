import { describe, expect, it } from "vitest";
import { kclKvlAndNodalAnalysis as lesson } from "../src/courses/intro-electronics/lessons/kcl-kvl-and-nodal-analysis.js";
import { LOADED, TWO_NODE, UNLOADED, netCurrent, resistorPower, solve, sourceCurrent } from "../src/sim/nodal.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 5 lesson 2: every number checked against the nodal solver", () => {
    it("kcl and kvl typed answers", () => {
        expect(8 - 3).toBe(Number(find("kcl-sum").answers[0]));
        expect(5 - 2).toBe(3); // the pretest
        expect(9 - 2 - 4).toBe(Number(find("kvl-missing").answers[0]));
    });

    it("kvl-trace: drops around the series loop add to the supply", () => {
        const i = 12 / (100 + 200 + 300);
        expect(i * 1000).toBeCloseTo(20, 9);
        find("kvl-trace").rows.forEach((row) => {
            const ohms = Number(row[0].split(" ")[0]);
            expect(Number(row[1]), row[0]).toBeCloseTo(i * 1000, 9);
            expect(Number(answerOf(row[2])), row[0]).toBeCloseTo(i * ohms, 9);
        });
        expect(2 + 4 + 6).toBe(12);
    });

    it("loaded divider: Va = 5 V, and the equation in the code block gives the same", () => {
        const r = solve(LOADED);
        expect(r.volts.A).toBeCloseTo(5, 9);
        expect((5 - 10) / 1000 + 5 / 2000 + 5 / 2000).toBeCloseTo(0, 12);
        expect(4 * 5).toBe(20);
        expect(solve(UNLOADED).volts.A).toBeCloseTo(6.67, 2);
    });

    it("loaded-trace: voltage, current and power of each resistor", () => {
        const r = solve(LOADED);
        const power = resistorPower(LOADED, r);
        find("loaded-trace").rows.forEach((row, i) => {
            const id = ["R1", "R2", "R3"][i];
            expect(Number(answerOf(row[2])), `${id} mA`).toBeCloseTo(r.currents[id] * 1000, 9);
            expect(Number(answerOf(row[3])), `${id} mW`).toBeCloseTo(power.each[id] * 1000, 9);
        });
        expect(Number(find("loaded-trace").rows[0][1])).toBeCloseTo(10 - r.volts.A, 9); // R1 drops 5 V
    });

    it("power balance and KCL at every unknown node", () => {
        for (const c of [LOADED, TWO_NODE]) {
            const r = solve(c);
            expect(resistorPower(c, r).total).toBeCloseTo(c.fixed.S * sourceCurrent(c, r, "S"), 9);
            for (const node of Object.keys(r.volts).filter((n) => n !== "0" && n !== "S")) expect(netCurrent(c, r, node), node).toBeCloseTo(0, 12);
        }
        const r = solve(LOADED);
        expect(10 * r.currents.R1 * 1000).toBeCloseTo(Number(find("power-balance").answers[0]), 9);
    });

    it("two-node example: the equations in the lesson and the solved values", () => {
        const r = solve(TWO_NODE);
        const text = blocks.find((b) => b.type === "code" && b.text.includes("3 Va - Vb")).text;
        expect(text).toContain("-2 Va + 3 Vb = 0");
        expect(3 * r.volts.A - r.volts.B).toBeCloseTo(12, 9);
        expect(-2 * r.volts.A + 3 * r.volts.B).toBeCloseTo(0, 9);
        const rows = find("two-node-trace").rows;
        expect(Number(answerOf(rows[0][1]))).toBeCloseTo(r.volts.A, 2);
        expect(Number(answerOf(rows[1][1]))).toBeCloseTo(r.volts.B, 2);
        expect(Number(answerOf(rows[2][1]))).toBeCloseTo(r.currents.R3 * 1000, 2);
        expect(3.5 * r.volts.B).toBeCloseTo(12, 9);
    });
});
