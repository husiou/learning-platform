import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { netCurrent, resistorPower, solve } from "../src/sim/nodal.js";

const ohms = fc.integer({ min: 10, max: 100000 });
const node = fc.constantFrom("S", "A", "B", "C", "0");

// A ladder S-A-B-C-ground guarantees every node is connected, and extra resistors join random pairs.
const circuit = fc
    .record({
        volts: fc.integer({ min: 1, max: 24 }),
        ladder: fc.array(ohms, { minLength: 4, maxLength: 4 }),
        extra: fc.array(fc.record({ a: node, b: node, ohms }), { maxLength: 4 })
    })
    .map(({ volts, ladder, extra }) => {
        const chain = [["S", "A"], ["A", "B"], ["B", "C"], ["C", "0"]];
        const resistors = [
            ...chain.map(([a, b], i) => ({ id: `L${i}`, a, b, ohms: ladder[i] })),
            ...extra.filter((e) => e.a !== e.b).map((e, i) => ({ id: `X${i}`, ...e }))
        ];
        return { volts, circuit: { fixed: { S: volts }, resistors } };
    });

describe("nodal solver (properties)", () => {
    it("the currents leaving every unknown node add up to zero (KCL)", () => {
        fc.assert(fc.property(circuit, ({ circuit: c }) => {
            const result = solve(c);
            for (const n of ["A", "B", "C"]) expect(Math.abs(netCurrent(c, result, n))).toBeLessThan(1e-9);
        }));
    });

    it("every node voltage lies between ground and the source", () => {
        fc.assert(fc.property(circuit, ({ volts, circuit: c }) => {
            const { volts: v } = solve(c);
            for (const n of ["A", "B", "C"]) {
                expect(v[n]).toBeGreaterThanOrEqual(-1e-9);
                expect(v[n]).toBeLessThanOrEqual(volts + 1e-9);
            }
        }));
    });

    it("the power in the resistors equals the power the source delivers", () => {
        fc.assert(fc.property(circuit, ({ volts, circuit: c }) => {
            const result = solve(c);
            const delivered = volts * netCurrent(c, result, "S");
            const { total } = resistorPower(c, result);
            expect(Math.abs(total - delivered)).toBeLessThan(1e-9 * Math.max(1, total));
        }));
    });

    it("doubling the source voltage doubles every node voltage", () => {
        fc.assert(fc.property(circuit, ({ volts, circuit: c }) => {
            const one = solve(c).volts;
            const two = solve({ ...c, fixed: { S: volts * 2 } }).volts;
            for (const n of ["A", "B", "C"]) expect(two[n]).toBeCloseTo(one[n] * 2, 6);
        }));
    });
});
