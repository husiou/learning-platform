// Where should the learner go next? Pure logic, tested in tests/continue.test.js.
// Prefers a course they have already started; otherwise the first lesson of the first course.
// Returns { topic, lesson, started } or null when every lesson is complete.

export function nextLesson(topics, progress) {
    const key = (topic, sub) => `${topic.id}/${sub.slug}`;
    const firstIncomplete = (topic) => topic.subtopics.find((sub) => !progress.isComplete(key(topic, sub), sub));
    const hasStarted = (topic) => topic.subtopics.some((sub) => Object.keys(progress.get(key(topic, sub))).length > 0);

    for (const topic of topics) {
        const lesson = firstIncomplete(topic);
        if (lesson && hasStarted(topic)) {
            return { topic, lesson, started: true };
        }
    }
    for (const topic of topics) {
        const lesson = firstIncomplete(topic);
        if (lesson) {
            return { topic, lesson, started: false };
        }
    }
    return null;
}
