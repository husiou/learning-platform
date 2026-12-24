// Spaced, interleaved review: at the end of a lesson, a few questions from the lessons before it.
// Questions are spread across all earlier lessons (not just the last one), and the choice is
// fixed for a lesson, so the same review appears each time. It does not count toward completion.

export function pickReview(course, lesson, count = 4) {
    const index = course.subtopics.indexOf(lesson);
    const earlier = course.subtopics.slice(0, index).filter((l) => l.quiz && l.quiz.length);
    if (earlier.length === 0) {
        return [];
    }
    const available = earlier.reduce((n, l) => n + l.quiz.length, 0);
    const taken = new Map(earlier.map((l) => [l.slug, 0]));
    const picked = [];
    // Go round the earlier lessons, starting at a different one for each lesson, and take each
    // lesson's questions in turn, so the picks are spread out and never repeat.
    for (let k = 0; picked.length < Math.min(count, available) && k < count * earlier.length + available; k++) {
        const source = earlier[(index + k) % earlier.length];
        const n = taken.get(source.slug);
        if (n >= source.quiz.length) {
            continue;
        }
        taken.set(source.slug, n + 1);
        const question = source.quiz[(index * 2 + n) % source.quiz.length];
        picked.push({ ...question, from: source.title });
    }
    return picked;
}
