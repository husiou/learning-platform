import { describe, expect, it } from "vitest";
import { mosfetSwitches as lesson } from "../src/courses/intro-electronics/lessons/mosfet-switches.js";
import { conductionLoss, gateSettle, gateTau, overdrive, periodSeconds, pulldownCurrent, round, vds } from "../src/sim/mosfet.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 6 lesson 3: every number checked", () => {
    it("rds-trace", () => {
        for (const row of find("rds-trace").rows) {
            const r = Number(row[0]);
            expect(Number(answerOf(row[1])), `Vds ${r}`).toBeCloseTo(vds(2, r), 9);
            expect(Number(answerOf(row[2])), `P ${r}`).toBeCloseTo(conductionLoss(2, r), 9);
        }
        expect(conductionLoss(5, 0.02)).toBeCloseTo(Number(find("loss-20m").answers[0]), 9);
        expect(conductionLoss(3, 0.1) / conductionLoss(3, 0.01)).toBeCloseTo(10, 9);
        expect(round(conductionLoss(3, 0.1), 2)).toBe(0.9);
        expect(round(conductionLoss(3, 0.01), 2)).toBe(0.09);
    });

    it("overdrive and ohmic check (2 A through 0.05 ohms)", () => {
        expect(round(overdrive(3.3, 2), 1)).toBe(Number(find("overdrive").answers[0]));
        expect(vds(2, 0.05)).toBeLessThan(overdrive(3.3, 2));
    });

    it("gate-trace and pull-down", () => {
        const period = periodSeconds(100e3);
        expect(period * 1e9).toBeCloseTo(10000, 6);
        for (const row of find("gate-trace").rows) {
            const rg = Number(row[0]);
            expect(Number(answerOf(row[1])), `tau ${rg}`).toBeCloseTo(gateTau(rg, 2e-9) * 1e9, 6);
            expect(Number(answerOf(row[2])), `settle ${rg}`).toBeCloseTo(gateSettle(rg, 2e-9) * 1e9, 6);
            expect(Number(answerOf(row[3])), `share ${rg}`).toBeCloseTo((gateSettle(rg, 2e-9) / period) * 100, 6);
        }
        expect(round(pulldownCurrent(3.3, 10000) * 1000, 2)).toBe(Number(find("pulldown-i").answers[0]));
    });
});
