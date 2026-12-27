import { describe, expect, it } from "vitest";
import { findCheckProblems } from "../src/quiz/check-logic.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";
import { COURSES } from "../src/topics.js";
import { lessonChecks, lessonSections, wordCount } from "../src/lesson-structure.js";

// Lessons written in the section format have to meet a higher bar than the first short lessons.
// Task-first lessons (format: "task") are held to their own rules in task-lessons.test.js.
const rigorous = COURSES.flatMap((course) => course.subtopics.filter((lesson) => lesson.sections && lesson.format !== "task").map((lesson) => ({ course, lesson })));

describe("section-format lessons", () => {
    it("exist (this suite should not pass by checking nothing)", () => {
        expect(rigorous.length).toBeGreaterThan(0);
    });

    for (const { course, lesson } of rigorous) {
        const name = `${course.id}/${lesson.slug}`;

        it(`${name}: has valid checks, a recap and enough practice`, () => {
            expect(findCheckProblems(lessonChecks(lesson)), name).toEqual([]);
            expect(findQuizProblems(lesson.quiz), name).toEqual([]);
            expect(lesson.quiz.length, `${name} practice questions`).toBeGreaterThanOrEqual(8);
            expect(lesson.recap.length, `${name} recap points`).toBeGreaterThanOrEqual(3);
            expect(lesson.minutes, `${name} minutes`).toBeGreaterThan(0);
        });

        it(`${name}: every section has a heading, and every teaching section ends up with a check`, () => {
            for (const section of lessonSections(lesson)) {
                expect(section.heading, name).toBeTruthy();
                const hasCheck = section.blocks.some((b) => typeof b === "object" && (b.type === "choice" || b.type === "fill" || b.type === "trace"));
                const isMistakes = /mistake|error/i.test(section.heading);
                expect(hasCheck || isMistakes, `${name}: section "${section.heading}" has no check`).toBe(true);
            }
        });

        it(`${name}: has at least 6 checks, with a mix of typed and multiple-choice`, () => {
            const checks = lessonChecks(lesson);
            expect(checks.length, name).toBeGreaterThanOrEqual(6);
            expect(checks.some((c) => c.type === "fill"), name).toBe(true);
            expect(checks.some((c) => c.type === "choice"), name).toBe(true);
        });

        it(`${name}: starts at least one section with a "predict first" pretest`, () => {
            const pretests = lessonChecks(lesson).filter((c) => c.pretest);
            expect(pretests.length, name).toBeGreaterThanOrEqual(1);
            for (const section of lessonSections(lesson)) {
                const first = section.blocks.findIndex((b) => typeof b === "object" && b.pretest);
                if (first !== -1) {
                    expect(first, `${name}: a pretest must come before the explanation in "${section.heading}"`).toBe(0);
                }
            }
        });

        it(`${name}: has a plausible time estimate`, () => {
            const checks = lessonChecks(lesson).length;
            // About 200 words a minute for careful reading, plus a minute per check, plus a few for practice.
            const floor = Math.round(wordCount(lesson) / 250 + checks * 0.5 + lesson.quiz.length * 0.5);
            expect(lesson.minutes, name).toBeGreaterThanOrEqual(floor);
        });
    }
});
