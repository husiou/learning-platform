import { describe, expect, it } from "vitest";
import { COURSES, TOPICS, findCourse, findLesson, findTopic, plural, topicOf, unitOf, unitsOf, upcomingOf } from "../src/topics.js";
import { findQuizProblems } from "../src/quiz/quiz-logic.js";
import { lessonSections } from "../src/lesson-structure.js";
import { readFileSync } from "node:fs";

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
        expect(Array.isArray(upcomingOf(findCourse("intro-electronics")))).toBe(true); // empty once every unit is written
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

    it("groups lessons into units: every lesson is in exactly one unit, in order", () => {
        for (const course of COURSES) {
            if (!course.units) continue;
            const listed = course.units.flatMap((unit) => unit.lessons);
            expect(listed, course.id).toEqual(course.subtopics.map((sub) => sub.slug));
            for (const unit of course.units) {
                expect(unit.title, course.id).toBeTruthy();
                expect(unit.summary, unit.title).toBeTruthy();
                expect(unit.lessons.length, unit.title).toBeGreaterThan(0);
            }
        }
    });

    it("finds a lesson's unit, and treats a course without units as one plain list", () => {
        const course = findCourse("intro-electronics");
        const [first, second] = unitsOf(course);
        expect(first.number).toBe(1);
        expect(second.title).toBe("Sequential logic");
        const flipFlops = findLesson(course, "latches-and-flip-flops");
        expect(unitOf(course, flipFlops).number).toBe(second.number);
        const plain = { subtopics: [{ slug: "a" }] };
        expect(unitsOf(plain)).toHaveLength(1);
        expect(unitOf(plain, plain.subtopics[0])).toBeUndefined();
    });

    it("gives Intro Electronics units distinct numbers, and coming-up units never reuse a written number", () => {
        const course = findCourse("intro-electronics");
        const written = unitsOf(course).map((unit) => unit.number);
        expect(new Set(written).size).toBe(written.length);
        const upcomingUnits = upcomingOf(course).map((item) => Number(item.unit.replace("Unit ", "")));
        for (const number of upcomingUnits) expect(written).not.toContain(number);
        if (upcomingUnits.length > 0) expect(upcomingUnits[0]).toBeGreaterThan(Math.min(...written));
    });

    it("lists extra practice labs with a title, a blurb and a page that is part of the build", () => {
        const config = readFileSync(new URL("../vite.config.js", import.meta.url), "utf8");
        let count = 0;
        for (const course of COURSES) {
            for (const lesson of course.subtopics) {
                const ids = new Set();
                for (const extra of lesson.extras || []) {
                    count += 1;
                    expect(extra.id, lesson.slug).toBeTruthy();
                    expect(ids.has(extra.id), `${lesson.slug} repeats ${extra.id}`).toBe(false);
                    ids.add(extra.id);
                    expect(extra.title && extra.blurb, extra.id).toBeTruthy();
                    expect(extra.href, extra.id).toMatch(/^\/lessons\/[a-z-]+\.html$/);
                    expect(config.includes(extra.href.slice(1)), `${extra.href} is not in vite.config.js`).toBe(true);
                    expect(extra.href, "an extra must not be the main interactive").not.toBe(lesson.lesson);
                }
            }
        }
        expect(count).toBeGreaterThan(0);
    });
});
