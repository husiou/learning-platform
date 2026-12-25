// Pure logic for the checks that sit inside a lesson, right after the idea they test.
//
// A check is one of:
//   { id, type: "choice", question, code?, choices: [...], answer: index, feedback?: [one line per choice], explanation }
//   { id, type: "fill",   question, code?, answers: ["accepted", ...], hint, explanation }
//   { id, type: "trace",  question, columns: [...], rows: [[cell, ...], ...], rowLabels?, hint, explanation }
//     A trace is a table to complete, one row per step (for example one row per clock edge).
//     A cell is either given text, or { answer: "1" } for a blank the learner fills in.
// A trace can also have finish: { step, of }, which marks it as one of a fading series ("finish the example 2 of 2"):
// the first has most steps given, and each later one gives fewer, until the learner does a whole one alone.
// Any check can also have pretest: true, which means "predict before reading" (a guess is fine).
// `code` is an optional snippet shown above the question (for "what does this print?" questions).
// `feedback[i]` explains why choice i is wrong (or right); `hint` is shown for a wrong typed answer.

// Compare typed answers loosely: ignore case and spaces. List each accepted spelling (such as "0b101") in `answers`.
export function normalise(text) {
    return String(text).trim().toLowerCase().replace(/\s+/g, "");
}

// Typed numbers with a decimal point match by value, so "1.0", "1" and "1.00" are the same answer.
// Whole-number strings are never compared by value, because "0101" and "101" are different bit patterns.
const DECIMAL = /^-?\d*\.\d+$|^-?\d+\.\d*$/;
const WHOLE = /^-?\d+$/;
export function sameAnswer(typed, accepted) {
    const a = normalise(typed);
    const b = normalise(accepted);
    if (a === b) return true;
    const numeric = (x) => DECIMAL.test(x) || WHOLE.test(x);
    if ((DECIMAL.test(a) || DECIMAL.test(b)) && numeric(a) && numeric(b)) return Number(a) === Number(b);
    return false;
}

// The blank cells of a trace, as { key: "row,col", answer }.
export function traceBlanks(check) {
    const blanks = [];
    check.rows.forEach((row, r) => row.forEach((cell, c) => {
        if (cell && typeof cell === "object") {
            blanks.push({ key: `${r},${c}`, row: r, col: c, answer: cell.answer });
        }
    }));
    return blanks;
}

export function gradeCheck(check, response) {
    if (check.type === "trace") {
        const filled = response || {};
        const blanks = traceBlanks(check);
        if (blanks.some((b) => normalise(filled[b.key] ?? "") === "")) {
            return { answered: false, correct: false, feedback: "Fill in every blank first.", wrong: [] };
        }
        const wrong = blanks.filter((b) => normalise(filled[b.key]) !== normalise(b.answer) && !sameAnswer(filled[b.key], b.answer)).map((b) => b.key);
        if (wrong.length === 0) {
            return { answered: true, correct: true, feedback: check.explanation, wrong };
        }
        const first = blanks.find((b) => b.key === wrong[0]);
        const label = check.rowLabels ? check.rowLabels[first.row] : `row ${first.row + 1}`;
        return {
            answered: true,
            correct: false,
            feedback: `${wrong.length} of ${blanks.length} blanks are wrong. Start with the earliest one: ${label}, column "${check.columns[first.col]}". ${check.hint}`,
            wrong
        };
    }
    if (check.type === "choice") {
        if (!Number.isInteger(response)) {
            return { answered: false, correct: false, feedback: "Choose an answer first." };
        }
        const correct = response === check.answer;
        const own = check.feedback && check.feedback[response];
        return {
            answered: true,
            correct,
            feedback: correct ? [own, check.explanation].filter(Boolean).join(" ") : own || "Not quite. Think it through again."
        };
    }
    const typed = normalise(response ?? "");
    if (typed === "") {
        return { answered: false, correct: false, feedback: "Type an answer first." };
    }
    const correct = check.answers.some((answer) => sameAnswer(typed, answer));
    return {
        answered: true,
        correct,
        feedback: correct ? check.explanation : check.hint
    };
}

// Returns a list of problems with a lesson's checks (empty means fine).
export function findCheckProblems(checks) {
    const problems = [];
    const ids = new Set();
    checks.forEach((check, index) => {
        const where = `check ${index + 1}${check.id ? ` (${check.id})` : ""}`;
        if (!check.id) {
            problems.push(`${where} has no id`);
        } else if (ids.has(check.id)) {
            problems.push(`${where} repeats an id`);
        }
        ids.add(check.id);
        if (!check.question) {
            problems.push(`${where} has no question`);
        }
        if (!check.explanation) {
            problems.push(`${where} has no explanation`);
        }
        if (check.type === "choice") {
            if (!Array.isArray(check.choices) || check.choices.length < 2) {
                problems.push(`${where} needs at least two choices`);
                return;
            }
            if (new Set(check.choices).size !== check.choices.length) {
                problems.push(`${where} has duplicate choices`);
            }
            if (!Number.isInteger(check.answer) || check.answer < 0 || check.answer >= check.choices.length) {
                problems.push(`${where} has an answer that is not one of its choices`);
            }
            if (check.feedback) {
                if (check.feedback.length !== check.choices.length) {
                    problems.push(`${where} needs one feedback line per choice`);
                } else {
                    check.choices.forEach((_, i) => {
                        if (i !== check.answer && !check.feedback[i]) {
                            problems.push(`${where} has no feedback for wrong choice ${i + 1}`);
                        }
                    });
                }
            }
        } else if (check.type === "trace") {
            if (check.finish) {
                const { step, of } = check.finish;
                if (!Number.isInteger(step) || !Number.isInteger(of) || step < 1 || step > of) {
                    problems.push(`${where} has a finish marker that is not step of total`);
                }
                const cells = (check.rows || []).flat();
                if (!cells.some((c) => c && typeof c === "object")) {
                    problems.push(`${where} is a finish-the-example check with no blanks`);
                }
            }
            if (!Array.isArray(check.columns) || check.columns.length < 2) {
                problems.push(`${where} needs at least two columns`);
                return;
            }
            if (!Array.isArray(check.rows) || check.rows.length < 2) {
                problems.push(`${where} needs at least two rows`);
                return;
            }
            if (check.rows.some((row) => row.length !== check.columns.length)) {
                problems.push(`${where} has a row that does not match the columns`);
            }
            if (check.rowLabels && check.rowLabels.length !== check.rows.length) {
                problems.push(`${where} needs one row label per row`);
            }
            const blanks = traceBlanks(check);
            if (blanks.length === 0) {
                problems.push(`${where} has no blanks to fill in`);
            }
            if (blanks.some((b) => b.answer === undefined || String(b.answer).trim() === "")) {
                problems.push(`${where} has a blank with no answer`);
            }
            if (!check.hint) {
                problems.push(`${where} has no hint`);
            }
        } else if (check.type === "fill") {
            if (!Array.isArray(check.answers) || check.answers.length === 0) {
                problems.push(`${where} needs at least one accepted answer`);
            }
            if (!check.hint) {
                problems.push(`${where} has no hint`);
            }
        } else {
            problems.push(`${where} has an unknown type`);
        }
    });
    return problems;
}
