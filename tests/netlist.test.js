import { describe, expect, it } from "vitest";
import { FULL_ADDER, allInputs, culpritsFor, evaluate, gateValue, outputsDiffer } from "../src/sim/netlist.js";

describe("netlist simulator", () => {
    it("gate truth tables", () => {
        const table = { and: [0, 0, 0, 1], or: [0, 1, 1, 1], xor: [0, 1, 1, 0], nand: [1, 1, 1, 0], nor: [1, 0, 0, 0], xnor: [1, 0, 0, 1] };
        for (const [type, outs] of Object.entries(table)) {
            expect([[0, 0], [0, 1], [1, 0], [1, 1]].map((v) => gateValue(type, v)), type).toEqual(outs);
        }
        expect(gateValue("not", [0])).toBe(1);
        expect(gateValue("not", [1])).toBe(0);
    });

    it("the full adder really adds, for all 8 inputs", () => {
        for (const row of allInputs(FULL_ADDER)) {
            const nets = evaluate(FULL_ADDER, row);
            expect(nets.sum + 2 * nets.cout, JSON.stringify(row)).toBe(row.a + row.b + row.cin);
        }
    });

    it("a type fault and a stuck fault change only what they should", () => {
        const orFault = { gate: "x2", type: "or" };
        const bad = allInputs(FULL_ADDER).filter((r) => outputsDiffer(FULL_ADDER, r, orFault));
        expect(bad).toEqual([{ a: 0, b: 1, cin: 1 }, { a: 1, b: 0, cin: 1 }]);
        const stuck = { gate: "a2", stuck: 0 };
        expect(allInputs(FULL_ADDER).filter((r) => outputsDiffer(FULL_ADDER, r, stuck))).toEqual([{ a: 0, b: 1, cin: 1 }, { a: 1, b: 0, cin: 1 }]);
    });

    it("a faulty gate upstream makes wrong values appear downstream, but only it is a culprit", () => {
        const fault = { gate: "x1", type: "or" };
        for (const row of allInputs(FULL_ADDER)) {
            if (outputsDiffer(FULL_ADDER, row, fault)) {
                expect(culpritsFor(FULL_ADDER, row, fault), JSON.stringify(row)).toEqual(["x1"]);
            }
        }
        // a = b = 1 makes p wrong (1 instead of 0) and the damage spreads to sum and cout
        const nets = evaluate(FULL_ADDER, { a: 1, b: 1, cin: 0 }, fault);
        const good = evaluate(FULL_ADDER, { a: 1, b: 1, cin: 0 });
        expect(nets.p).not.toBe(good.p);
    });

    it("with no fault there are no differences and no culprits", () => {
        for (const row of allInputs(FULL_ADDER)) {
            expect(outputsDiffer(FULL_ADDER, row, null)).toBe(false);
            expect(culpritsFor(FULL_ADDER, row, null)).toEqual([]);
        }
    });
});
