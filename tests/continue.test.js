import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { nextLesson } from "../src/continue.js";
import { TOPICS } from "../src/topics.js";

function memoryStorage() {
    const data = new Map();
    return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) };
}

function completeLesson(progress, topic, sub) {
    progress.mark(`${topic.id}/${sub.slug}`, "quiz");
    if (sub.lesson) {
        progress.mark(`${topic.id}/${sub.slug}`, "interactive");
    }
}

describe("nextLesson", () => {
    it("starts at the first lesson of the first course when nothing is done", () => {
        const result = nextLesson(TOPICS, createProgress(memoryStorage()));
        expect(result.started).toBe(false);
        expect(result.topic).toBe(TOPICS[0]);
        expect(result.lesson).toBe(TOPICS[0].subtopics[0]);
    });

    it("continues in a started course at its first unfinished lesson", () => {
        const progress = createProgress(memoryStorage());
        const hardware = TOPICS.find((t) => t.id === "hardware");
        completeLesson(progress, hardware, hardware.subtopics[0]);
        const result = nextLesson(TOPICS, progress);
        expect(result.started).toBe(true);
        expect(result.topic).toBe(hardware);
        expect(result.lesson).toBe(hardware.subtopics[1]);
    });

    it("counts a quiz passed without the interactive part as unfinished", () => {
        const progress = createProgress(memoryStorage());
        const course = TOPICS[0];
        const first = course.subtopics.find((s) => s.lesson);
        progress.mark(`${course.id}/${first.slug}`, "quiz");
        expect(nextLesson(TOPICS, progress).lesson).toBe(course.subtopics[0]);
    });

    it("moves on to another course when the started one is finished", () => {
        const progress = createProgress(memoryStorage());
        const course = TOPICS[1];
        course.subtopics.forEach((sub) => completeLesson(progress, course, sub));
        const result = nextLesson(TOPICS, progress);
        expect(result.topic).toBe(TOPICS[0]);
        expect(result.started).toBe(false);
    });

    it("returns null when everything is complete", () => {
        const progress = createProgress(memoryStorage());
        TOPICS.forEach((topic) => topic.subtopics.forEach((sub) => completeLesson(progress, topic, sub)));
        expect(nextLesson(TOPICS, progress)).toBeNull();
    });
});
