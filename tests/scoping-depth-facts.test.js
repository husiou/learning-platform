import { describe, expect, it } from "vitest";
import { scopingAProject as lesson } from "../src/courses/intro-electronics/lessons/scoping-a-project.js";
import { scaled, sum } from "../src/sim/project.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("scoping lesson: the added numbers", () => {
    it("risk exposure is probability times hours, and the total is 4.1", () => {
        const rows = find("risk-trace").rows;
        const exposures = rows.slice(0, 3).map((r) => Number(r[1]) * Number(r[2]));
        rows.slice(0, 3).forEach((r, i) => expect(answerOf(r[3])).toBe(exposures[i].toFixed(1)));
        expect(answerOf(rows[3][3])).toBe(sum(exposures).toFixed(1));
        // the noisy sensor is the largest exposure, so the lesson's advice to test it first holds
        expect(Math.max(...exposures)).toBe(exposures[0]);
    });

    it("a 20 percent reserve leaves 16 hours, and the plan scales by 0.8", () => {
        const plan = [2, 3, 8, 4, 3];
        expect(sum(plan)).toBe(20);
        const reserve = 0.2 * sum(plan);
        expect(sum(plan) - reserve).toBe(Number(find("reserve-hours").answers[0]));
        expect(scaled(plan, 0.8)).toBeCloseTo(16, 12);
        expect(plan.map((h) => Number((h * 0.8).toFixed(1)))).toEqual([1.6, 2.4, 6.4, 3.2, 2.4]);
        expect(8 * 0.8).toBeCloseTo(Number(find("scaled-build").answers[0]), 12);
    });

    it("the four MoSCoW groups are all used, once each", () => {
        const groups = find("moscow-trace").rows.map((r) => answerOf(r[1]));
        expect(groups).toEqual(["Must", "Should", "Could", "Won't"]);
    });
});
