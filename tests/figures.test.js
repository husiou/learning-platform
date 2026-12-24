import { describe, expect, it } from "vitest";
import { DIAGRAMS } from "../src/diagrams/index.jsx";
import { COURSES } from "../src/topics.js";
import { lessonFigures, blocksOf } from "../src/lesson-structure.js";

describe("lesson figures", () => {
    it("gives every diagram an id, a description and a component", () => {
        for (const [id, diagram] of Object.entries(DIAGRAMS)) {
            expect(diagram.id, id).toBe(id);
            expect(diagram.title.length, id).toBeGreaterThan(30);
            expect(typeof diagram.Component, id).toBe("function");
        }
    });

    it("only places diagrams that exist, with a caption, once per lesson", () => {
        for (const course of COURSES) {
            for (const lesson of course.subtopics) {
                const seen = new Set();
                for (const figure of lessonFigures(lesson)) {
                    const where = `${course.id}/${lesson.slug}: ${figure.diagram}`;
                    expect(DIAGRAMS[figure.diagram], where).toBeDefined();
                    expect(figure.caption, where).toBeTruthy();
                    expect(seen.has(figure.diagram), `${where} used twice`).toBe(false);
                    seen.add(figure.diagram);
                }
                expect(blocksOf(lesson).length, `${course.id}/${lesson.slug}`).toBeGreaterThan(0);
            }
        }
    });

    it("uses every diagram somewhere", () => {
        const used = new Set(COURSES.flatMap((c) => c.subtopics.flatMap((l) => lessonFigures(l).map((f) => f.diagram))));
        for (const id of Object.keys(DIAGRAMS)) {
            expect(used.has(id), id).toBe(true);
        }
    });
});
