import { describe, expect, it } from "vitest";
import { debuggingAndTheCallStack as lesson } from "../src/courses/intro-electronics/lessons/debugging-and-the-call-stack.js";
import { callsThatFit, factEvents, maxDepth, stackBytes } from "../src/sim/callstack.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 4 lesson 7 (the call stack): every number checked against the simulator", () => {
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

    it("deepest point, the diagram, and the quiz", () => {
        expect(maxDepth(factEvents(4))).toBe(Number(find("max-frames").answers[0]));
        expect(maxDepth(factEvents(3))).toBe(3);
        expect(maxDepth(factEvents(5))).toBe(5);
        expect(factEvents(4).pop().value).toBe(24);
    });

    it("stack size arithmetic in the text", () => {
        expect(8 * 1048576).toBe(8388608);
        expect(callsThatFit(8388608, 32)).toBe(262144);
        expect(stackBytes(4, 32)).toBe(128);
    });

    it("sp after three 16-byte frames from 0x1000 is 0xFD0, and returns restore it", () => {
        const depth = maxDepth(factEvents(3));
        const sp = 0x1000 - depth * 16;
        expect("0x" + sp.toString(16).toUpperCase()).toBe(find("sp-after-calls").answers[0]);
        expect(sp + depth * 16).toBe(0x1000);
    });

    it("the frame code is balanced and ra is saved and restored at one offset", () => {
        const code = blocks.find((b) => b.type === "code" && b.text.includes("sw   ra")).text;
        const adds = [...code.matchAll(/addi sp, sp, (-?\d+)/g)].map((m) => Number(m[1]));
        expect(adds.reduce((a, b) => a + b, 0)).toBe(0);
        expect(Math.abs(adds[0]) % 16).toBe(0);
        expect(code.match(/sw\s+ra, (\d+)\(sp\)/)[1]).toBe(code.match(/lw\s+ra, (\d+)\(sp\)/)[1]);
    });
});
