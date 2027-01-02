import { firstPracticeSection } from "./lesson-structure.js";
// Content is organised as Topic > Course > Lesson.
//   A topic is a subject area on the home page (Hardware).
//   A course is one path of lessons inside a topic (src/courses/, one file per course).
//   A lesson is one page with text, a key idea, a quiz and sometimes an interactive part.
// Changing a lesson never means touching a component.
import { contentCreation } from "./courses/content-creation.js";
import { contentCreationAdvanced } from "./courses/content-creation-advanced.js";
import { contentCreationGrowth } from "./courses/content-creation-growth.js";
import { hardware } from "./courses/hardware.js";
import { introElectronics } from "./courses/intro-electronics.js";
import { cybersecurity } from "./courses/cybersecurity.js";
import { coding } from "./courses/coding.js";

export const TOPICS = [
    { id: "content-creation", title: "Content Creation", description: "Learn about editing, uploading, and algorithms", courses: [contentCreation, contentCreationAdvanced, contentCreationGrowth] },
    { id: "hardware", title: "Hardware", description: "Learn how computers work, from the parts in a PC to the logic and circuits inside them.", courses: [hardware, introElectronics] },
    { id: "cybersecurity", title: "Cybersecurity", description: cybersecurity.description, courses: [cybersecurity] },
    { id: "coding", title: "Coding", description: coding.description, courses: [coding] }
];

export const COURSES = TOPICS.flatMap((topic) => topic.courses);

export function findTopic(topicId) {
    return TOPICS.find((topic) => topic.id === topicId);
}

export function findCourse(courseId) {
    return COURSES.find((course) => course.id === courseId);
}

// The topic a course belongs to (used for its color).
export function topicOf(course) {
    return TOPICS.find((topic) => topic.courses.includes(course));
}

export function findLesson(course, slug) {
    return course.subtopics.find((sub) => sub.slug === slug);
}

export function countLessons(course) {
    return course.subtopics.length;
}

// Lessons planned but not written yet. They show as a list with no links.
export function upcomingOf(course) {
    return course.upcoming || [];
}

export function plural(count, word) {
    return `${count} ${word}${count === 1 ? "" : "s"}`;
}

// Lessons with something to do: an interactive lab, a task, or a make challenge.
export function countInteractive(course) {
    return course.subtopics.filter((sub) => sub.lesson || (sub.sections && firstPracticeSection(sub) >= 0)).length;
}

// Units group a course's lessons, like the units of an AP course. A course without `units` is one
// plain list. Each unit is { number, title, summary, lessons: [lesson, ...] }.
export function unitsOf(course) {
    if (!course.units) {
        return [{ number: 1, title: "", summary: "", lessons: course.subtopics }];
    }
    return course.units.map((unit, i) => ({
        number: unit.number ?? i + 1,
        title: unit.title,
        summary: unit.summary,
        lessons: unit.lessons.map((slug) => findLesson(course, slug))
    }));
}

// The unit a lesson belongs to, or undefined for a course with no units.
export function unitOf(course, lesson) {
    if (!course.units) {
        return undefined;
    }
    return unitsOf(course).find((unit) => unit.lessons.includes(lesson));
}
