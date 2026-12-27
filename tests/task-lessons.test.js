// Task-first lessons (format: "task"): the learner DOES something before reading, the reading stays short,
// and every task points at a real interactive page. This stops the format drifting back into long text.
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findCheckProblems } from "../src/quiz/check-logic.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";
import { COURSES } from "../src/topics.js";
import { blocksOf, firstPracticeSection, isPractice, lessonChecks, lessonSections, wordCount } from "../src/lesson-structure.js";

const taskLessons = COURSES.flatMap((course) => course.subtopics.filter((l) => l.format === "task").map((lesson) => ({ course, lesson })));
const tasksOf = (lesson) => blocksOf(lesson).filter((b) => typeof b === "object" && b.type === "task");
const makesOf = (lesson) => blocksOf(lesson).filter((b) => typeof b === "object" && b.type === "make");

describe("task-first lessons", () => {
    it("exist (this suite should not pass by checking nothing)", () => {
        expect(taskLessons.length).toBeGreaterThan(0);
    });

    for (const { course, lesson } of taskLessons) {
        const name = `${course.id}/${lesson.slug}`;

        it(`${name}: keeps the practice at the end, after the reading, and has some practice`, () => {
            const sections = lessonSections(lesson);
            const first = firstPracticeSection(lesson);
            expect(first, `${name}: needs a task or make challenge`).toBeGreaterThanOrEqual(0);
            expect(first, `${name}: some reading must come before the practice`).toBeGreaterThan(0);
            for (const section of sections.slice(first)) {
                expect(section.blocks.some(isPractice), `${name}: "${section.heading}" is reading placed after the practice`).toBe(true);
            }
        });

        it(`${name}: has a main task, and any later tasks are practice, each with a goal and a page that exists`, () => {
            const tasks = tasksOf(lesson);
            expect(tasks.length + makesOf(lesson).length, name).toBeGreaterThanOrEqual(1);
            expect(new Set(tasks.map((t) => t.id)).size, `${name}: task ids must be unique`).toBe(tasks.length);
            for (const task of tasks) {
                expect(task.title, name).toBeTruthy();
                expect(task.goal.length, `${name}: ${task.id} goal`).toBeGreaterThan(30);
                expect(existsSync(`.${task.page}`), `${name}: ${task.page} does not exist`).toBe(true);
            }
            // The page that decides completion is the lesson's own interactive, and it is the first task.
            if (lesson.lesson) {
                expect(tasks[0].page, name).toBe(lesson.lesson);
            } else {
                expect(tasks.length, `${name}: no interactive page, so no task`).toBe(0);
            }
            expect(tasks.slice(1).every((t) => t.extra), `${name}: later tasks are practice (need an extra id)`).toBe(true);
        });

        it(`${name}: at least half the quiz asks the learner to decide something in a situation`, () => {
            const situation = /^(You|Your|A|An|Two|Someone|Before you|After you|When you)\b/;
            const count = lesson.quiz.filter((q) => situation.test(q.question)).length;
            expect(count, name).toBeGreaterThanOrEqual(Math.ceil(lesson.quiz.length / 2));
        });

        it(`${name}: every make challenge is structured (brief, rules) and open (no answer), with a next idea for each reflection`, () => {
            for (const make of makesOf(lesson)) {
                expect(make.title, make.id).toBeTruthy();
                expect(make.brief.length, `${make.id} brief`).toBeGreaterThan(60);
                expect(make.rules.length, `${make.id} rules`).toBeGreaterThanOrEqual(2);
                expect(make.rules.length, `${make.id} rules`).toBeLessThanOrEqual(5);
                expect(make.answer, `${make.id} must not have a right answer`).toBeUndefined();
                expect(make.lookFor, `${make.id} needs a look-at-your-result check`).toBeDefined();
                expect(make.lookFor.length, `${make.id} lookFor`).toBeGreaterThanOrEqual(2);
                expect(make.lookFor.length, `${make.id} lookFor`).toBeLessThanOrEqual(3);
                for (const item of make.lookFor) expect(item.endsWith("?") || item.endsWith("."), `${make.id}: ${item}`).toBe(true);
                if (make.reflect) {
                    expect(make.reflect.options.length, make.id).toBeGreaterThanOrEqual(3);
                    for (const option of make.reflect.options) expect(option.next.length, `${make.id}: ${option.label}`).toBeGreaterThan(40);
                }
            }
            expect(new Set(makesOf(lesson).map((m) => m.id)).size).toBe(makesOf(lesson).length);
        });

        it(`${name}: keeps the reading short`, () => {
            expect(wordCount(lesson), `${name}: words of reading`).toBeLessThanOrEqual(450);
        });

        it(`${name}: is short overall, with an honest time estimate`, () => {
            const tasks = tasksOf(lesson).length;
            const floor = Math.round(wordCount(lesson) / 250 + (tasks + makesOf(lesson).length) * 3 + lessonChecks(lesson).length * 0.5 + lesson.quiz.length * 0.5);
            expect(lesson.minutes, name).toBeLessThanOrEqual(20);
            expect(lesson.minutes, name).toBeGreaterThanOrEqual(floor);
        });

        it(`${name}: has valid checks, a short recap and a short quiz`, () => {
            expect(findCheckProblems(lessonChecks(lesson)), name).toEqual([]);
            expect(findQuizProblems(lesson.quiz), name).toEqual([]);
            expect(lesson.quiz.length, name).toBeGreaterThanOrEqual(2);
            expect(lesson.quiz.length, name).toBeLessThanOrEqual(6);
            expect(lesson.recap.length, name).toBeGreaterThanOrEqual(3);
            expect(lessonSections(lesson).every((s) => s.heading), name).toBe(true);
        });
    }
});
