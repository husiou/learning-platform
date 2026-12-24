import { describe, expect, it } from "vitest";
import { cpus } from "../src/courses/hardware/cpus.js";
import { cycleNs, taskTime } from "../src/sim/pc.js";

const blocks = (lesson) => lesson.sections.flatMap((s) => s.blocks);
const find = (lesson, id) => blocks(lesson).find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("PC basics lesson 1 (CPUs): every number checked", () => {
    it("core-trace: rounds and time for 8 tasks of 2 minutes", () => {
        for (const row of find(cpus, "core-trace").rows) {
            const cores = Number(row[0]);
            expect(Number(answerOf(row[1])), `${cores} cores rounds`).toBe(Math.ceil(8 / cores));
            expect(Number(answerOf(row[2])), `${cores} cores time`).toBe(taskTime(8, 2, cores));
        }
    });

    it("cycle times: 2 GHz is 0.5 ns and 4 GHz is 0.25 ns", () => {
        expect(cycleNs(2)).toBe(Number(find(cpus, "cycle-time").answers[0]));
        expect(cycleNs(4)).toBe(0.25);
    });

    it("quiz numbers: 4 cores take 4 minutes and 16 cores take 2", () => {
        expect(taskTime(8, 2, 4)).toBe(4);
        expect(taskTime(8, 2, 16)).toBe(2);
        expect(taskTime(8, 2, 16)).toBe(taskTime(8, 2, 8));
    });
});
