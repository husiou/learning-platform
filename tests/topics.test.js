import { describe, expect, it } from "vitest";
import { COURSES, TOPICS, findCourse, findLesson, findTopic, plural, topicOf, upcomingOf } from "../src/topics.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";
import { lessonSections } from "../src/lesson-structure.js";

describe("course data", () => {
    it("has unique topic ids and unique course ids", () => {
        const topicIds = TOPICS.map((topic) => topic.id);
        expect(new Set(topicIds).size).toBe(topicIds.length);
        const courseIds = COURSES.map((course) => course.id);
        expect(new Set(courseIds).size).toBe(courseIds.length);
    });

    it("gives every topic a title, a description and at least one course", () => {
        for (const topic of TOPICS) {
            expect(topic.title, topic.id).toBeTruthy();
            expect(topic.description, topic.id).toBeTruthy();
            expect(topic.courses.length, topic.id).toBeGreaterThan(0);
        }
    });

    it("gives every lesson a unique slug, text and a takeaway or recap", () => {
        for (const course of COURSES) {
            const slugs = course.subtopics.map((sub) => sub.slug);
            expect(new Set(slugs).size, course.id).toBe(slugs.length);
            for (const sub of course.subtopics) {
                expect(sub.title, sub.slug).toBeTruthy();
                expect(sub.summary, sub.slug).toBeTruthy();
                expect(lessonSections(sub).flatMap((s) => s.blocks).length, sub.slug).toBeGreaterThan(0);
                expect(sub.takeaway || (sub.recap && sub.recap.length), sub.slug).toBeTruthy();
            }
        }
    });

    it("gives every upcoming item a title, a summary and a unit", () => {
        for (const course of COURSES) {
            for (const item of upcomingOf(course)) {
                expect(item.title, course.id).toBeTruthy();
                expect(item.summary, item.title).toBeTruthy();
                expect(item.unit, item.title).toBeTruthy();
            }
        }
    });

    it("puts Intro Electronics in the Hardware topic, next to PC basics", () => {
        expect(topicOf(findCourse("intro-electronics")).id).toBe("hardware");
        expect(findTopic("hardware").courses.map((c) => c.id)).toEqual(["hardware", "intro-electronics"]);
        expect(upcomingOf(findCourse("intro-electronics")).length).toBeGreaterThan(0);
        expect(upcomingOf(findCourse("hardware"))).toEqual([]);
    });

    it("writes counts with the right plural", () => {
        expect(plural(1, "lesson")).toBe("1 lesson");
        expect(plural(4, "lesson")).toBe("4 lessons");
    });

    it("finds topics, courses and lessons, and returns undefined for unknown ones", () => {
        expect(findTopic("hardware").title).toBe("Hardware");
        const course = findCourse("hardware");
        expect(findLesson(course, "gpus").title).toBe("GPUs");
        expect(topicOf(course).id).toBe("hardware");
        expect(findTopic("nope")).toBeUndefined();
        expect(findCourse("nope")).toBeUndefined();
        expect(findLesson(course, "nope")).toBeUndefined();
    });

    it("gives every lesson a valid quiz", () => {
        for (const course of COURSES) {
            for (const sub of course.subtopics) {
                expect(findQuizProblems(sub.quiz), `${course.id}/${sub.slug}`).toEqual([]);
            }
        }
    });
});
