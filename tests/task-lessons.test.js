// Task-first lessons (format: "task"): the learner DOES something before reading, the reading stays short,
// and every task points at a real interactive page. This stops the format drifting back into long text.
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findCheckProblems } from "../src/quiz/check-logic.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";
import { COURSES } from "../src/topics.js";
import { blocksOf, lessonChecks, lessonSections, wordCount } from "../src/lesson-structure.js";

const taskLessons = COURSES.flatMap((course) => course.subtopics.filter((l) => l.format === "task").map((lesson) => ({ course, lesson })));
const tasksOf = (lesson) => blocksOf(lesson).filter((b) => typeof b === "object" && b.type === "task");

describe("task-first lessons", () => {
    it("exist (this suite should not pass by checking nothing)", () => {
        expect(taskLessons.length).toBeGreaterThan(0);
    });

    for (const { course, lesson } of taskLessons) {
        const name = `${course.id}/${lesson.slug}`;

        it(`${name}: opens with a task, before any reading`, () => {
            const first = lessonSections(lesson)[0].blocks[0];
            expect(typeof first === "object" && first.type === "task", `${name}: the first block must be a task`).toBe(true);
        });

        it(`${name}: has a main task, and any later tasks are practice, each with a goal and a page that exists`, () => {
            const tasks = tasksOf(lesson);
            expect(tasks.length, name).toBeGreaterThanOrEqual(1);
            expect(new Set(tasks.map((t) => t.id)).size, `${name}: task ids must be unique`).toBe(tasks.length);
            for (const task of tasks) {
                expect(task.title, name).toBeTruthy();
                expect(task.goal.length, `${name}: ${task.id} goal`).toBeGreaterThan(30);
                expect(existsSync(`.${task.page}`), `${name}: ${task.page} does not exist`).toBe(true);
            }
            // The page that decides completion is the lesson's own interactive, and it is the first task.
            expect(tasks[0].page, name).toBe(lesson.lesson);
            expect(tasks.slice(1).every((t) => t.extra), `${name}: later tasks are practice (need an extra id)`).toBe(true);
        });

        it(`${name}: keeps the reading short`, () => {
            expect(wordCount(lesson), `${name}: words of reading`).toBeLessThanOrEqual(450);
        });

        it(`${name}: is short overall, with an honest time estimate`, () => {
            const tasks = tasksOf(lesson).length;
            const floor = Math.round(wordCount(lesson) / 250 + tasks * 3 + lessonChecks(lesson).length * 0.5 + lesson.quiz.length * 0.5);
            expect(lesson.minutes, name).toBeLessThanOrEqual(20);
            expect(lesson.minutes, name).toBeGreaterThanOrEqual(floor);
        });

        it(`${name}: has valid checks, a short recap and a short quiz`, () => {
            expect(findCheckProblems(lessonChecks(lesson)), name).toEqual([]);
            expect(findQuizProblems(lesson.quiz), name).toEqual([]);
            expect(lesson.quiz.length, name).toBeGreaterThanOrEqual(3);
            expect(lesson.quiz.length, name).toBeLessThanOrEqual(6);
            expect(lesson.recap.length, name).toBeGreaterThanOrEqual(3);
            expect(lessonSections(lesson).every((s) => s.heading), name).toBe(true);
        });
    }
});
