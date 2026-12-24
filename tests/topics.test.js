import { describe, expect, it } from "vitest";
import { TOPICS, findLesson, findTopic } from "../src/topics.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";

describe("course data", () => {
    it("has unique topic ids", () => {
        const ids = TOPICS.map((topic) => topic.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it("gives every lesson a unique slug, text and a takeaway", () => {
        for (const topic of TOPICS) {
            const slugs = topic.subtopics.map((sub) => sub.slug);
            expect(new Set(slugs).size, topic.id).toBe(slugs.length);
            for (const sub of topic.subtopics) {
                expect(sub.title, sub.slug).toBeTruthy();
                expect(sub.summary, sub.slug).toBeTruthy();
                expect(sub.body.length, sub.slug).toBeGreaterThan(0);
                expect(sub.takeaway, sub.slug).toBeTruthy();
            }
        }
    });

    it("finds topics and lessons, and returns undefined for unknown ones", () => {
        const topic = findTopic("hardware");
        expect(topic.title).toBe("Hardware");
        expect(findLesson(topic, "gpus").title).toBe("GPUs");
        expect(findTopic("nope")).toBeUndefined();
        expect(findLesson(topic, "nope")).toBeUndefined();
    });

    it("gives every lesson a valid quiz", () => {
        for (const topic of TOPICS) {
            for (const sub of topic.subtopics) {
                expect(findQuizProblems(sub.quiz), `${topic.id}/${sub.slug}`).toEqual([]);
            }
        }
    });
});
