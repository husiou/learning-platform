// Where should the learner go next? Pure logic, tested in tests/continue.test.js.
// Prefers a course they have already started; otherwise the first lesson of the first course.
// Returns { course, lesson, started } or null when every lesson is complete.

export function nextLesson(courses, progress) {
    const key = (course, sub) => `${course.id}/${sub.slug}`;
    const firstIncomplete = (course) => course.subtopics.find((sub) => !progress.isComplete(key(course, sub), sub));
    const hasStarted = (course) => course.subtopics.some((sub) => Object.keys(progress.get(key(course, sub))).length > 0);

    for (const course of courses) {
        const lesson = firstIncomplete(course);
        if (lesson && hasStarted(course)) {
            return { course, lesson, started: true };
        }
    }
    for (const course of courses) {
        const lesson = firstIncomplete(course);
        if (lesson) {
            return { course, lesson, started: false };
        }
    }
    return null;
}
