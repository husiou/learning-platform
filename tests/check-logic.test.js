import { describe, expect, it } from "vitest";
import { findCheckProblems, gradeCheck, normalise } from "../src/quiz/check-logic.js";

const choice = {
    id: "c1", type: "choice", question: "What is 1 + 1 in binary?", choices: ["10", "11", "2"], answer: 0,
    feedback: ["", "That is 3. Carry the 1.", "Binary has no digit 2."], explanation: "1 + 1 is 10."
};
const fill = { id: "f1", type: "fill", question: "Write 5 in binary.", answers: ["101", "0b101"], hint: "4 + 1.", explanation: "4 + 1 = 5." };

describe("grading a choice", () => {
    it("asks for an answer when none is chosen", () => {
        expect(gradeCheck(choice, undefined)).toMatchObject({ answered: false, correct: false });
    });
    it("explains why a wrong choice is wrong", () => {
        expect(gradeCheck(choice, 1)).toMatchObject({ answered: true, correct: false, feedback: "That is 3. Carry the 1." });
    });
    it("explains a right choice", () => {
        expect(gradeCheck(choice, 0)).toMatchObject({ correct: true, feedback: "1 + 1 is 10." });
    });
    it("falls back to a general message without per-choice feedback", () => {
        expect(gradeCheck({ ...choice, feedback: undefined }, 2).feedback).toMatch(/Not quite/);
    });
});

describe("grading a typed answer", () => {
    it("ignores case, spaces and the 0b prefix as listed", () => {
        expect(normalise("  1 0 1 ")).toBe("101");
        expect(gradeCheck(fill, "101").correct).toBe(true);
        expect(gradeCheck(fill, " 0B101 ").correct).toBe(true);
    });
    it("shows the hint for a wrong answer and asks for input when empty", () => {
        expect(gradeCheck(fill, "110")).toMatchObject({ correct: false, feedback: "4 + 1." });
        expect(gradeCheck(fill, "   ")).toMatchObject({ answered: false });
    });
});

describe("finding problems", () => {
    it("accepts good checks", () => {
        expect(findCheckProblems([choice, fill])).toEqual([]);
    });
    it("catches missing ids, repeats, bad answers and missing feedback", () => {
        expect(findCheckProblems([{ ...choice, id: undefined }])).toContain("check 1 has no id");
        expect(findCheckProblems([choice, choice])[0]).toMatch(/repeats an id/);
        expect(findCheckProblems([{ ...choice, answer: 9 }])[0]).toMatch(/not one of its choices/);
        expect(findCheckProblems([{ ...choice, feedback: ["", "", ""] }])[0]).toMatch(/no feedback for wrong choice 2/);
        expect(findCheckProblems([{ ...fill, answers: [] }])[0]).toMatch(/accepted answer/);
        expect(findCheckProblems([{ ...fill, hint: "" }])[0]).toMatch(/no hint/);
        expect(findCheckProblems([{ ...fill, type: "essay" }])[0]).toMatch(/unknown type/);
    });
});

describe("traces", () => {
    const trace = {
        id: "t1", type: "trace", question: "Complete the table.", columns: ["Step", "In", "Out"],
        rows: [["1", "0", { answer: "0" }], ["2", "1", { answer: "1" }], ["3", "1", { answer: "1" }]],
        rowLabels: ["step 1", "step 2", "step 3"], hint: "Out copies In.", explanation: "Out follows In."
    };
    it("asks for every blank before it grades", () => {
        expect(gradeCheck(trace, { "0,2": "0" })).toMatchObject({ answered: false, correct: false });
        expect(gradeCheck(trace, undefined)).toMatchObject({ answered: false });
    });
    it("accepts a fully right trace", () => {
        expect(gradeCheck(trace, { "0,2": "0", "1,2": "1", "2,2": "1" })).toMatchObject({ answered: true, correct: true, wrong: [] });
    });
    it("names the earliest wrong blank and lists all wrong ones", () => {
        const result = gradeCheck(trace, { "0,2": "1", "1,2": "1", "2,2": "0" });
        expect(result.correct).toBe(false);
        expect(result.wrong).toEqual(["0,2", "2,2"]);
        expect(result.feedback).toMatch(/2 of 3 blanks are wrong/);
        expect(result.feedback).toMatch(/step 1, column "Out"/);
    });
    it("validates the shape of a trace", () => {
        expect(findCheckProblems([trace])).toEqual([]);
        expect(findCheckProblems([{ ...trace, columns: ["Only"] }])[0]).toMatch(/two columns/);
        expect(findCheckProblems([{ ...trace, rowLabels: undefined, rows: [["1", "0", "0"]] }])[0]).toMatch(/two rows/);
        expect(findCheckProblems([{ ...trace, rowLabels: undefined, rows: [["1", "0"], ["2", "1"]] }])[0]).toMatch(/does not match the columns/);
        expect(findCheckProblems([{ ...trace, rowLabels: undefined, rows: [["1", "0", "0"], ["2", "1", "1"]] }])[0]).toMatch(/no blanks/);
        expect(findCheckProblems([{ ...trace, rowLabels: undefined, rows: [["1", "0", { answer: "" }], ["2", "1", "1"]] }])[0]).toMatch(/no answer/);
        expect(findCheckProblems([{ ...trace, rowLabels: ["a"] }])[0]).toMatch(/row label/);
    });
});

describe("decimal answers", () => {
    const fill = { id: "f", type: "fill", question: "q", answers: ["20"], hint: "h", explanation: "e" };
    it("accepts the same number written with a decimal point", async () => {
        const { gradeCheck } = await import("../src/quiz/check-logic.js");
        for (const typed of ["20", "20.0", "20.00", " 20. "]) expect(gradeCheck(fill, typed).correct, typed).toBe(true);
        expect(gradeCheck(fill, "20.5").correct).toBe(false);
    });
    it("never treats different bit patterns as the same number", async () => {
        const { gradeCheck } = await import("../src/quiz/check-logic.js");
        const bits = { ...fill, answers: ["0101"] };
        expect(gradeCheck(bits, "101").correct).toBe(false);
        expect(gradeCheck(bits, "0101").correct).toBe(true);
        const trace = { id: "t", type: "trace", question: "q", columns: ["a"], rows: [[{ answer: "3.0" }]], hint: "h", explanation: "e" };
        expect(gradeCheck(trace, { "0,0": "3" }).correct).toBe(true);
    });
});
