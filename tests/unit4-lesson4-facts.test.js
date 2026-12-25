import { describe, expect, it } from "vitest";
import { debuggingAndTheCallStack as lesson } from "../src/courses/intro-electronics/lessons/debugging-and-the-call-stack.js";
import { callsThatFit, factEvents, maxDepth, stackBytes } from "../src/sim/callstack.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 4 lesson 4: every number checked against the call stack simulator", () => {
    it("stack-trace: events, frames after, and values returned for fact(4)", () => {
        const events = factEvents(4);
        const rows = find("stack-trace").rows;
        expect(rows).toHaveLength(events.length);
        rows.forEach((row, i) => {
            const e = events[i];
            expect(row[0]).toBe(`${e.type === "call" ? "call" : "return from"} fact(${e.n})`);
            expect(Number(answerOf(row[1])), `row ${i + 1} frames`).toBe(e.depth);
            expect(String(answerOf(row[2])), `row ${i + 1} value`).toBe(e.type === "return" ? String(e.value) : "-");
        });
    });

    it("deepest point and the diagram", () => {
        expect(maxDepth(factEvents(4))).toBe(Number(find("max-frames").answers[0]));
        expect(maxDepth(factEvents(3))).toBe(3); // fact(3), fact(2), fact(1) on top of main in the diagram
        expect(factEvents(4).pop().value).toBe(24);
    });

    it("stack size arithmetic", () => {
        expect(8 * 1048576).toBe(8388608);
        expect(callsThatFit(8388608, 32)).toBe(Number(find("fit-calls").answers[0]));
        expect(stackBytes(4, 32)).toBe(128);
        expect(4 * 3 * 2 * 1).toBe(24);
    });

    it("the GDB commands in the code block include the ones the questions ask about", () => {
        const text = blocks.find((b) => b.type === "code" && b.text.includes("backtrace")).text;
        for (const word of ["break", "run", "next", "step", "print", "backtrace", "finish", "continue"]) expect(text, word).toContain(word);
    });
});
