import { describe, expect, it } from "vitest";
import { shuffleChoices } from "../src/quiz/shuffle.js";

const q = (extra = {}) => ({ question: "Which?", choices: ["right", "w1", "w2", "w3"], answer: 0, feedback: ["f-right", "f1", "f2", "f3"], ...extra });

describe("shuffleChoices", () => {
    it("keeps the right answer, and its feedback, with the same choice", () => {
        const s = shuffleChoices(q(), "lesson");
        expect(s.choices[s.answer]).toBe("right");
        s.choices.forEach((choice, i) => expect(s.feedback[i]).toBe({ right: "f-right", w1: "f1", w2: "f2", w3: "f3" }[choice]));
        expect([...s.choices].sort()).toEqual(["right", "w1", "w2", "w3"]);
    });

    it("is the same every time for the same question", () => {
        expect(shuffleChoices(q(), "a")).toEqual(shuffleChoices(q(), "a"));
    });

    it("spreads the right answer over every position across many questions", () => {
        const spots = new Set();
        for (let i = 0; i < 60; i++) spots.add(shuffleChoices(q({ question: `Q${i}` }), "lesson").answer);
        expect(spots.size).toBe(4);
    });

    it("leaves questions that point at other choices alone, and non-choice checks", () => {
        const pos = q({ choices: ["a", "b", "All of the above"] });
        expect(shuffleChoices(pos, "x")).toBe(pos);
        const fill = { type: "fill", answers: ["1"] };
        expect(shuffleChoices(fill, "x")).toBe(fill);
    });
});
