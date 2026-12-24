import { describe, expect, it } from "vitest";
import { cpus } from "../src/courses/hardware/cpus.js";
import { gpus } from "../src/courses/hardware/gpus.js";
import { memoryVsStorage } from "../src/courses/hardware/memory.js";
import { copySeconds, cycleNs, jobMs, pixels, pixelsPerSecond, taskTime } from "../src/sim/pc.js";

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

describe("PC basics lesson 2 (GPUs): every number checked", () => {
    it("pixel-trace: pixels per frame and per second at 60 fps (including the given rows)", () => {
        for (const row of find(gpus, "pixel-trace").rows) {
            const [w, h] = row[1].split(" x ").map(Number);
            expect(Number(String(answerOf(row[2])).replace(/,/g, "")), `${row[0]} frame`).toBe(pixels(w, h));
            expect(Number(String(answerOf(row[3])).replace(/,/g, "")), `${row[0]} per second`).toBe(pixelsPerSecond(w, h, 60));
        }
    });

    it("text claims: Full HD pixels, about 124 million a second, 4K is four times Full HD", () => {
        expect(pixels(1920, 1080)).toBe(2073600);
        expect(Number(find(gpus, "pixels-fhd").answers[0])).toBe(2073600);
        expect(Math.round(pixelsPerSecond(1920, 1080, 60) / 1e6)).toBe(124);
        expect(pixels(3840, 2160)).toBe(4 * pixels(1920, 1080));
    });

    it("gpu-trace: total time is rounds times time per item", () => {
        for (const row of find(gpus, "gpu-trace").rows) {
            expect(Number(answerOf(row[4])), row[0]).toBe(jobMs(Number(row[1]), Number(row[3]), Number(row[2])));
        }
    });

    it("the worked example: the GPU wins with many items and loses with one", () => {
        expect(jobMs(1200, 1, 4)).toBe(300);
        expect(jobMs(1200, 4, 1200)).toBe(4);
        expect(jobMs(1, 1, 4)).toBeLessThan(jobMs(1, 4, 1200));
    });
});

describe("PC basics lesson 3 (memory vs storage): every number checked", () => {
    it("copy-trace: 6 GB at 150, 500 and 3000 MB/s", () => {
        for (const row of find(memoryVsStorage, "copy-trace").rows) {
            expect(Number(answerOf(row[2])), row[0]).toBe(copySeconds(6, Number(row[1])));
        }
    });

    it("typed answer and quiz claims", () => {
        expect(copySeconds(12, 3000)).toBe(Number(find(memoryVsStorage, "copy-12gb").answers[0]));
        expect(copySeconds(6, 500)).toBe(12);
        expect(copySeconds(6, 150)).toBe(40);
        expect(copySeconds(6, 150) / copySeconds(6, 3000)).toBeCloseTo(20, 5); // "about 20 times quicker"
    });
});
