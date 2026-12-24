import { describe, expect, it } from "vitest";
import { COURSES, TOPICS, findCourse, findLesson, findTopic, topicOf } from "../src/topics.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";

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

    it("gives every lesson a unique slug, text and a takeaway", () => {
        for (const course of COURSES) {
            const slugs = course.subtopics.map((sub) => sub.slug);
            expect(new Set(slugs).size, course.id).toBe(slugs.length);
            for (const sub of course.subtopics) {
                expect(sub.title, sub.slug).toBeTruthy();
                expect(sub.summary, sub.slug).toBeTruthy();
                expect(sub.body.length, sub.slug).toBeGreaterThan(0);
                expect(sub.takeaway, sub.slug).toBeTruthy();
            }
        }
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
