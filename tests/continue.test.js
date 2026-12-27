import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { afterLesson, nextLesson } from "../src/continue.js";
import { COURSES } from "../src/topics.js";

function memoryStorage() {
    const data = new Map();
    return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) };
}

function completeLesson(progress, course, sub) {
    progress.mark(`${course.id}/${sub.slug}`, "quiz");
    if (sub.lesson) {
        progress.mark(`${course.id}/${sub.slug}`, "interactive");
    }
}

describe("nextLesson", () => {
    it("starts at the first lesson of the first course when nothing is done", () => {
        const result = nextLesson(COURSES, createProgress(memoryStorage()));
        expect(result.started).toBe(false);
        expect(result.course).toBe(COURSES[0]);
        expect(result.lesson).toBe(COURSES[0].subtopics[0]);
    });

    it("continues in a started course at its first unfinished lesson", () => {
        const progress = createProgress(memoryStorage());
        const hardware = COURSES.find((c) => c.id === "hardware");
        completeLesson(progress, hardware, hardware.subtopics[0]);
        const result = nextLesson(COURSES, progress);
        expect(result.started).toBe(true);
        expect(result.course).toBe(hardware);
        expect(result.lesson).toBe(hardware.subtopics[1]);
    });

    it("counts a quiz passed without the interactive part as unfinished", () => {
        const progress = createProgress(memoryStorage());
        const course = COURSES[0];
        const first = course.subtopics.find((s) => s.lesson);
        progress.mark(`${course.id}/${first.slug}`, "quiz");
        expect(nextLesson(COURSES, progress).lesson).toBe(course.subtopics[0]);
    });

    it("moves on to another course when the started one is finished", () => {
        const progress = createProgress(memoryStorage());
        const course = COURSES[1];
        course.subtopics.forEach((sub) => completeLesson(progress, course, sub));
        const result = nextLesson(COURSES, progress);
        expect(result.course).toBe(COURSES[0]);
        expect(result.started).toBe(false);
    });

    it("returns null when everything is complete", () => {
        const progress = createProgress(memoryStorage());
        COURSES.forEach((course) => course.subtopics.forEach((sub) => completeLesson(progress, course, sub)));
        expect(nextLesson(COURSES, progress)).toBeNull();
    });
});

describe("afterLesson", () => {
    it("points at the next lesson in the course", () => {
        for (const course of COURSES) {
            course.subtopics.slice(0, -1).forEach((lesson, i) => {
                const next = course.subtopics[i + 1];
                expect(afterLesson(course, lesson), `${course.id}/${lesson.slug}`).toEqual({ to: `/courses/${course.id}/${next.slug}`, label: `Next lesson: ${next.title}` });
            });
        }
    });

    it("goes back to the course page after the last lesson", () => {
        for (const course of COURSES) {
            const last = course.subtopics[course.subtopics.length - 1];
            expect(afterLesson(course, last)).toEqual({ to: `/courses/${course.id}`, label: `Back to ${course.title}` });
        }
    });
});
