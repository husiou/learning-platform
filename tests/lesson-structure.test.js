import { describe, expect, it } from "vitest";
import { blocksOf, lessonChecks, lessonFigures, lessonSections, wordCount } from "../src/lesson-structure.js";

describe("lesson structure", () => {
    const old = { body: ["one", "two"], figures: [{ after: 0, diagram: "d", caption: "c" }] };
    const next = {
        sections: [
            { heading: "A", blocks: ["p", { type: "choice", id: "x" }, { type: "figure", diagram: "d", caption: "c" }] },
            { heading: "B", blocks: [{ type: "list", items: ["a b", "c"] }, { type: "note", text: "w x y" }] }
        ]
    };

    it("turns the old format into one section, with figures after their paragraph", () => {
        const sections = lessonSections(old);
        expect(sections).toHaveLength(1);
        expect(sections[0].blocks).toEqual(["one", { type: "figure", diagram: "d", caption: "c" }, "two"]);
    });

    it("passes the new format through and finds checks and figures", () => {
        expect(lessonSections(next)).toBe(next.sections);
        expect(lessonChecks(next).map((c) => c.id)).toEqual(["x"]);
        expect(lessonFigures(next)).toHaveLength(1);
        expect(blocksOf(next)).toHaveLength(5);
    });

    it("counts the words a learner reads", () => {
        expect(wordCount(next)).toBe(1 + 3 + 3);
        expect(wordCount(old)).toBe(2);
    });
});
