// All course content lives in src/courses/, one file per course, so changing a
// lesson never means touching a component.
import { contentCreation } from "./courses/content-creation.js";
import { hardware } from "./courses/hardware.js";
import { cybersecurity } from "./courses/cybersecurity.js";
import { coding } from "./courses/coding.js";

export const TOPICS = [contentCreation, hardware, cybersecurity, coding];

export function findTopic(topicId) {
    return TOPICS.find((topic) => topic.id === topicId);
}

export function findLesson(topic, slug) {
    return topic.subtopics.find((sub) => sub.slug === slug);
}
