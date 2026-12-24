import { describe, expect, it } from "vitest";
import { findQuizProblems, scoreQuiz } from "../src/quiz/quiz-logic.js";

const questions = [
    { question: "Q1", choices: ["a", "b", "c"], answer: 1, explanation: "because" },
    { question: "Q2", choices: ["x", "y"], answer: 0, explanation: "because" }
];

describe("scoreQuiz", () => {
    it("counts correct answers and flags a perfect score", () => {
        const result = scoreQuiz(questions, { 0: 1, 1: 0 });
        expect(result).toMatchObject({ correct: 2, total: 2, allAnswered: true, perfect: true });
    });

    it("marks wrong answers and keeps what was chosen", () => {
        const result = scoreQuiz(questions, { 0: 2, 1: 0 });
        expect(result.correct).toBe(1);
        expect(result.perfect).toBe(false);
        expect(result.results[0]).toEqual({ answered: true, chosen: 2, correct: false });
    });

    it("reports unanswered questions without counting them as correct", () => {
        const result = scoreQuiz(questions, { 1: 0 });
        expect(result.allAnswered).toBe(false);
        expect(result.results[0].answered).toBe(false);
        expect(result.correct).toBe(1);
    });

    it("treats choice 0 as a real answer", () => {
        expect(scoreQuiz(questions, { 1: 0 }).results[1].answered).toBe(true);
    });
});

describe("findQuizProblems", () => {
    it("accepts a good quiz", () => {
        expect(findQuizProblems(questions)).toEqual([]);
    });

    it("catches an empty quiz, a bad answer index and a missing explanation", () => {
        expect(findQuizProblems([])).toHaveLength(1);
        const bad = [{ question: "Q", choices: ["a", "b"], answer: 2 }];
        const problems = findQuizProblems(bad).join(" ");
        expect(problems).toMatch(/answer that is not one of its choices/);
        expect(problems).toMatch(/no explanation/);
    });

    it("catches duplicate choices", () => {
        const dupes = [{ question: "Q", choices: ["a", "a"], answer: 0, explanation: "e" }];
        expect(findQuizProblems(dupes).join(" ")).toMatch(/duplicate/);
    });
});
