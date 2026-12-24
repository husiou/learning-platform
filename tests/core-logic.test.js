import { describe, expect, it } from "vitest";
import { JOBS, START, advance, check, fewestCores, isDone, nextStep, stepCores, stepSpeed, totalTime } from "../src/lessons/core-logic.js";

function follow(start) {
    let s = start;
    for (let guard = 0; !isDone(s); guard++) {
        expect(guard).toBeLessThan(80);
        const step = nextStep(s);
        if (step.type === "cores") s = stepCores(s, step.by);
        else if (step.type === "speed") s = stepSpeed(s, step.by);
        else {
            expect(check(s).passed).toBe(true);
            s = advance(s);
        }
    }
    return s;
}

describe("the core lab", () => {
    it("the fewest cores are 4 for job 1 and 6 for job 2", () => {
        expect(fewestCores(JOBS[0])).toBe(4);
        expect(fewestCores(JOBS[1])).toBe(6);
    });

    it("rejects too slow, too many cores, and a changed clock for the core jobs", () => {
        expect(check({ ...START, cores: 2 }).message).toMatch(/Too slow/);
        expect(check({ ...START, cores: 8 }).message).toMatch(/more cores than needed/);
        expect(check({ ...START, cores: 4, speed: 1 }).message).toMatch(/clock speed alone/);
        expect(check({ ...START, cores: 4 }).passed).toBe(true);
    });

    it("job 3 cannot be helped by cores, only by speed", () => {
        const s = { ...START, goal: 2 };
        for (let c = 1; c <= 16; c++) expect(totalTime({ ...s, cores: c })).toBe(10);
        expect(totalTime({ ...s, speed: 1 })).toBe(8);
        expect(check(stepSpeed(s, 1)).message).toMatch(/adding cores/);
        expect(check(stepSpeed(stepCores(s, 1), 1)).passed).toBe(true);
    });

    it("keeps cores and speed in range", () => {
        expect(stepCores(START, -1).cores).toBe(1);
        expect(stepCores({ ...START, cores: 16 }, 1).cores).toBe(16);
        expect(stepSpeed({ ...START, speed: 3 }, 1).speed).toBe(3);
    });

    it("the coach finishes all three jobs from any starting cores and speed", () => {
        for (let cores = 1; cores <= 16; cores++) for (let speed = 0; speed < 4; speed++) {
            expect(follow({ ...START, cores, speed }).goal).toBe(3);
        }
    });
});
