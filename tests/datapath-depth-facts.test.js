import { describe, expect, it } from "vitest";
import { datapathAndControl as lesson } from "../src/courses/intro-electronics/datapath-and-control.js";
import { STATION_PS, STATIONS, clockPeriodPs, pathPs } from "../src/sim/datapath.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("datapath lesson: the added numbers", () => {
    it("next PC for a taken and an untaken beq", () => {
        const pc = 0x100;
        const [taken, notTaken] = find("pc-trace").rows.map((r) => parseInt(answerOf(r[2]), 16));
        expect(taken).toBe(pc + 16);
        expect(notTaken).toBe(pc + 4);
    });

    it("single-cycle time for 1000 instructions, and the five-stage pipeline", () => {
        const period = clockPeriodPs();
        expect(period).toBe(800);
        const single = 1000 * 1 * period;
        const stage = Math.max(...Object.values(STATION_PS));
        expect(stage).toBe(Number(find("pipeline-period").answers[0]));
        const stages = Object.keys(STATION_PS).length;
        const pipelined = (1000 + stages - 1) * stage;
        const [a, b, c] = find("perf-trace").rows.map((r) => answerOf(r[3]));
        expect(Number(a)).toBe(single);
        expect(Number(b)).toBe(pipelined);
        expect(c).toBe((single / pipelined).toFixed(1));
        expect(single / pipelined).toBeLessThan(stages); // the stations are not balanced, so the speedup is under 5
        expect(single / pipelined).toBeGreaterThan(stages - 1.5);
    });

    it("the pipeline period is the slowest station, so no path can be sped up beyond one station", () => {
        for (const op of Object.keys(STATIONS)) {
            expect(pathPs(op)).toBeGreaterThanOrEqual(Math.max(...STATIONS[op].map((n) => STATION_PS[n])));
        }
    });
});
