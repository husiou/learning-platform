// Pure quiz logic: no DOM, so it is easy to test.
// A question is { question, choices: [text, ...], answer: indexOfCorrectChoice, explanation }.
// `answers` maps a question index to the choice index the learner picked, e.g. { 0: 2, 1: 0 }.

export function scoreQuiz(questions, answers) {
    const results = questions.map((question, index) => {
        const chosen = answers[index];
        const answered = chosen !== undefined;
        return { answered, chosen, correct: answered && chosen === question.answer };
    });
    const correct = results.filter((result) => result.correct).length;

    return {
        results,
        correct,
        total: questions.length,
        allAnswered: results.every((result) => result.answered),
        perfect: correct === questions.length
    };
}

// Returns a list of problems with the quiz data (empty list means it is fine).
export function findQuizProblems(questions) {
    const problems = [];
    if (!Array.isArray(questions) || questions.length === 0) {
        return ["has no questions"];
    }
    questions.forEach((q, index) => {
        const where = `question ${index + 1}`;
        if (!q.question) {
            problems.push(`${where} has no text`);
        }
        if (!Array.isArray(q.choices) || q.choices.length < 2) {
            problems.push(`${where} needs at least two choices`);
        } else if (new Set(q.choices).size !== q.choices.length) {
            problems.push(`${where} has duplicate choices`);
        }
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.choices || []).length) {
            problems.push(`${where} has an answer that is not one of its choices`);
        }
        if (!q.explanation) {
            problems.push(`${where} has no explanation`);
        }
    });
    return problems;
}
