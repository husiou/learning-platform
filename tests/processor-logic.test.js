import { describe, expect, it } from "vitest";
import { JOBS, START, check, isDone, nextStep, pick } from "../src/lessons/processor-logic.js";

describe("the which-processor sorter", () => {
    it("has both CPU and GPU answers, and an explanation for each job", () => {
        expect(JOBS.some((j) => j.answer === "CPU")).toBe(true);
        expect(JOBS.some((j) => j.answer === "GPU")).toBe(true);
        for (const j of JOBS) expect(j.why.length).toBeGreaterThan(20);
    });

    it("needs a choice first, and a wrong choice does not advance", () => {
        expect(check(START).state.message).toMatch(/Choose/);
        const wrong = check(pick(START, "CPU")); // job 1 is a GPU job
        expect(wrong.passed).toBe(false);
        expect(wrong.state.index).toBe(0);
        expect(wrong.state.wrong).toBe(1);
        expect(wrong.state.picked).toBeNull();
    });

    it("a second wrong try also gives the reason", () => {
        let s = check(pick(START, "CPU")).state;
        s = check(pick(s, "CPU")).state;
        expect(s.message).toContain(JOBS[0].why);
    });

    it("the coach finishes all the jobs, even after wrong picks", () => {
        let s = check(pick(START, "CPU")).state;
        for (let guard = 0; !isDone(s); guard++) {
            expect(guard).toBeLessThan(40);
            const step = nextStep(s);
            if (step.type === "pick") s = pick(s, step.option);
            else {
                const r = check(s);
                expect(r.passed).toBe(true);
                s = r.state;
            }
        }
        expect(s.index).toBe(JOBS.length);
    });
});
