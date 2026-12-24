import { describe, expect, it } from "vitest";
import { COURSES } from "../src/topics.js";
import { findCheckProblems } from "../src/quiz/check-logic.js";
import { lessonChecks } from "../src/lesson-structure.js";

const finishChecks = COURSES.flatMap((course) =>
    course.subtopics.flatMap((lesson) => lessonChecks(lesson).filter((c) => c.finish).map((c) => ({ lesson: lesson.slug, check: c })))
);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const blanks = (check) => check.rows.flat().filter((c) => typeof c === "object").length;

describe("finish-the-example checks (worked-example fading)", () => {
    it("exist, and pass the structural checks", () => {
        expect(finishChecks.length).toBeGreaterThanOrEqual(2);
        for (const { lesson, check } of finishChecks) {
            expect(findCheckProblems([check]), `${lesson}/${check.id}`).toEqual([]);
        }
    });

    it("fade: within a series, each later check has a larger share of blanks", () => {
        const byLesson = {};
        for (const { lesson, check } of finishChecks) (byLesson[lesson] ||= []).push(check);
        for (const [lesson, list] of Object.entries(byLesson)) {
            list.sort((a, b) => a.finish.step - b.finish.step);
            expect(list.map((c) => c.finish.step), lesson).toEqual(list.map((_, i) => i + 1));
            expect(list.every((c) => c.finish.of === list.length), lesson).toBe(true);
            const share = (c) => blanks(c) / c.rows.flat().length;
            for (let i = 1; i < list.length; i++) expect(share(list[i]), `${lesson} step ${i + 1}`).toBeGreaterThan(share(list[i - 1]));
        }
    });

    it("divide-by-2 traces are real arithmetic, and the remainders read back to the number", () => {
        for (const { check } of finishChecks.filter((f) => f.check.id.startsWith("finish-div"))) {
            const rows = check.rows;
            let n = Number(rows[0][1]);
            const start = n;
            const remainders = [];
            for (const row of rows) {
                expect(Number(row[1]), check.id).toBe(n);
                const q = Math.floor(n / 2);
                expect(Number(answerOf(row[2])), `${check.id} quotient`).toBe(q);
                expect(Number(answerOf(row[3])), `${check.id} remainder`).toBe(n % 2);
                remainders.push(n % 2);
                n = q;
            }
            expect(n, check.id).toBe(0);
            expect(remainders.reverse().join(""), check.id).toBe(start.toString(2));
        }
    });

    it("negation traces are real four-bit two's complement", () => {
        const signed = (bits) => parseInt(bits, 2) - (bits[0] === "1" ? 16 : 0);
        const flip = (bits) => bits.split("").map((b) => (b === "1" ? "0" : "1")).join("");
        const plusOne = (bits) => ((parseInt(bits, 2) + 1) & 15).toString(2).padStart(4, "0");
        for (const { check } of finishChecks.filter((f) => f.check.id.startsWith("finish-negate"))) {
            const [start, inv, add, read] = check.rows.map((r) => [answerOf(r[1]), answerOf(r[2])]);
            expect(inv[0], check.id).toBe(flip(start[0]));
            expect(add[0], check.id).toBe(plusOne(inv[0]));
            expect(read[0], check.id).toBe(add[0]);
            for (const [bits, value] of [start, inv, add, read]) expect(Number(value), `${check.id} ${bits}`).toBe(signed(bits));
            expect(Number(read[1]), check.id).toBe(-Number(start[1]));
        }
    });
});
