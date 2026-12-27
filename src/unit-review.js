// Unit review: a mixed set of questions from every lesson in one unit, plus the unit's key terms.
// Questions are spread evenly across the unit's lessons (so no lesson is skipped while another repeats),
// and ones the learner missed before come first. The same unit always gives the same questions,
// except that missed ones move to the front.

// `lessons` are the unit's lesson objects. `missed(slug)` lists the question texts missed in that lesson.
export function pickUnitReview(lessons, count = 8, missed = () => []) {
    const sources = lessons.filter((l) => l.quiz && l.quiz.length);
    const total = sources.reduce((n, l) => n + l.quiz.length, 0);
    const want = Math.min(count, total);
    const picked = [];
    const seen = new Set();
    const add = (source, question) => {
        if (!question || seen.has(question.question) || picked.length >= want) return;
        seen.add(question.question);
        picked.push({ ...question, from: source.title, fromSlug: source.slug });
    };

    // Missed questions first, but keep at least a third of the review fresh.
    const mustHave = Math.max(0, want - Math.ceil(want / 3));
    let missedCount = 0;
    for (const source of sources) {
        for (const text of missed(source.slug)) {
            if (missedCount >= mustHave) break;
            const q = source.quiz.find((x) => x.question === text);
            if (q && !seen.has(q.question)) {
                add(source, q);
                missedCount++;
            }
        }
    }

    // Then go round the lessons, taking each lesson's questions in turn from a spread-out position.
    const taken = new Map(sources.map((l) => [l.slug, 0]));
    for (let k = 0; picked.length < want && k < want * sources.length + total; k++) {
        const source = sources[k % sources.length];
        const n = taken.get(source.slug);
        if (n >= source.quiz.length) continue;
        taken.set(source.slug, n + 1);
        const spread = source.quiz[(n * 3 + 1) % source.quiz.length];
        add(source, seen.has(spread.question) ? source.quiz.find((q) => !seen.has(q.question)) : spread);
    }
    return picked;
}

// Key terms written on the unit, as [{ term, definition }]. Anything malformed is left out.
export function keyTermsOf(unit) {
    return (unit.terms ?? []).filter((t) => t && typeof t.term === "string" && typeof t.definition === "string");
}
