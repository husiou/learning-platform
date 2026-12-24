import { describe, expect, it } from "vitest";
import { CIRCUIT, LEVELS, START, blame, faultOf, isDone, mismatch, nextStep, probeReading, readings, select, setInput } from "../src/lessons/fault-logic.js";
import { allInputs, culpritsFor, outputsDiffer } from "../src/sim/netlist.js";

describe("the find-the-fault lab", () => {
    it("every level's fault is visible for some input, and exactly its gate is the culprit whenever it shows", () => {
        for (const { fault } of LEVELS) {
            const exposing = allInputs(CIRCUIT).filter((row) => outputsDiffer(CIRCUIT, row, fault));
            expect(exposing.length, fault.gate).toBeGreaterThan(0);
            for (const row of exposing) expect(culpritsFor(CIRCUIT, row, fault), fault.gate).toEqual([fault.gate]);
        }
    });

    it("the all-zero input hides every fault, so the learner has to test", () => {
        for (let level = 0; level < LEVELS.length; level++) expect(mismatch({ ...START, level })).toBe(false);
    });

    it("probe readings: the faulty gate has right inputs and a wrong output; a gate downstream has wrong inputs", () => {
        // level 3: x1 is wrong when a = b = 1
        let s = { ...START, level: 2, inputs: { a: 1, b: 1, cin: 0 } };
        expect(mismatch(s)).toBe(true);
        const x1 = probeReading(s, "x1");
        expect(x1.inputsOk).toBe(true);
        expect(x1.outputOk).toBe(false);
        const x2 = probeReading(s, "x2");
        expect(x2.inputsOk).toBe(false); // p is wrong, so x2 is only a victim
    });

    it("counts each gate's first probe only", () => {
        let s = select(START, "x1");
        s = select(s, "x1");
        s = select(s, "a1");
        expect(s.probesTotal).toBe(2);
        expect(s.probed).toEqual(["x1", "a1"]);
    });

    it("blaming the wrong gate counts a miss and keeps the level; the right one moves on", () => {
        let s = select(setInput(setInput(START, "a", 1), "cin", 1), "a1");
        s = blame(s);
        expect(s.level).toBe(0);
        expect(s.wrong).toBe(1);
        s = blame(select(s, faultOf(s).gate));
        expect(s.level).toBe(1);
        expect(s.selected).toBeNull();
        expect(blame(START).message).toMatch(/Select a gate/);
    });

    it("the coach solves every level from any starting inputs with a single probe", () => {
        for (const row of allInputs(CIRCUIT)) {
            let s = { ...START, inputs: row };
            for (let guard = 0; !isDone(s); guard++) {
                expect(guard).toBeLessThan(30);
                const step = nextStep(s);
                if (step.type === "input") s = setInput(s, step.name, step.to);
                else if (step.type === "select") s = select(s, step.gate);
                else s = blame(s);
            }
            expect(s.probesTotal, JSON.stringify(row)).toBe(LEVELS.length);
            expect(s.wrong).toBe(0);
        }
    });

    it("readings expose expected and actual values for the outputs", () => {
        const s = { ...START, inputs: { a: 1, b: 0, cin: 1 } };
        const { expected, actual } = readings(s);
        expect(expected.sum + 2 * expected.cout).toBe(2);
        expect(actual.sum).toBe(1); // sum gate acts like OR: 1 | 1 ... p=1, cin=1 -> 1
    });
});
