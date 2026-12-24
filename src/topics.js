// Content is organised as Topic > Course > Lesson.
//   A topic is a subject area on the home page (Hardware).
//   A course is one path of lessons inside a topic (src/courses/, one file per course).
//   A lesson is one page with text, a key idea, a quiz and sometimes an interactive part.
// Changing a lesson never means touching a component.
import { contentCreation } from "./courses/content-creation.js";
import { hardware } from "./courses/hardware.js";
import { cybersecurity } from "./courses/cybersecurity.js";
import { coding } from "./courses/coding.js";

export const TOPICS = [
    { id: "content-creation", title: "Content Creation", description: contentCreation.description, courses: [contentCreation] },
    { id: "hardware", title: "Hardware", description: hardware.description, courses: [hardware] },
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

export function countInteractive(course) {
    return course.subtopics.filter((sub) => sub.lesson).length;
}
