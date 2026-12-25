import { describe, expect, it } from "vitest";
import { COURSES } from "../src/topics.js";
import { lessonChecks } from "../src/lesson-structure.js";

// Answer positions are shuffled, but length is a tell: if the right answer is always the longest, a learner
// can guess without knowing. A choice question "gives itself away" when its right answer is both at least 30%
// and at least 15 characters longer than every wrong one. Some questions need a long answer, so a few are fine.
const MAX_PER_LESSON = 3;

// Lessons not yet balanced, with how many questions they still have. Lower a number as you fix a lesson, and
// delete the line once it is at 3 or fewer. A lesson must never get worse than its number.
const STILL_TO_FIX = {
    "hardware/cpus": 5,
    "hardware/gpus": 5,
    "intro-electronics/memory-and-locality": 5,
    "intro-electronics/debugging-and-the-call-stack": 4,
    "intro-electronics/diodes-and-datasheets": 4,
    "intro-electronics/transistor-switches": 6,
    "intro-electronics/mosfet-switches": 4,
    "intro-electronics/timers-pwm-and-adc": 4,
    "intro-electronics/testbenches-and-verification": 5,
    "intro-electronics/design-and-build-in-increments": 6,
    "intro-electronics/testing-and-presenting": 7
};

const givesAway = (q) => {
    const others = q.choices.filter((_, i) => i !== q.answer).map((c) => c.length);
    const right = q.choices[q.answer].length;
    return right > Math.max(...others) * 1.3 && right - Math.max(...others) > 15;
};

describe("choice questions do not give the answer away by length", () => {
    for (const course of COURSES) {
        for (const lesson of course.subtopics) {
            const questions = [...(lesson.sections ? lessonChecks(lesson).filter((c) => c.type === "choice") : []), ...(lesson.quiz || [])].filter((q) => q.choices);
            const name = `${course.id}/${lesson.slug}`;
            it(name, () => {
                const flagged = questions.filter(givesAway).map((q) => q.question.slice(0, 60));
                const allowed = STILL_TO_FIX[name] ?? MAX_PER_LESSON;
                expect(flagged.length, `longest-answer tells: ${flagged.join(" | ")}`).toBeLessThanOrEqual(allowed);
            });
        }
    }
});
