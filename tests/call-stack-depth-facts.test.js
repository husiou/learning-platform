import { describe, expect, it } from "vitest";
import { debuggingAndTheCallStack as lesson } from "../src/courses/intro-electronics/lessons/debugging-and-the-call-stack.js";
import { factEvents, maxDepth } from "../src/sim/callstack.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("call stack lesson: the added numbers and code", () => {
    it("sp after three 16-byte frames starting from 0x1000 is 0xFD0, and returns restore it", () => {
        const depth = maxDepth(factEvents(3));
        expect(depth).toBe(3);
        const sp = 0x1000 - depth * 16;
        expect("0x" + sp.toString(16).toUpperCase()).toBe(find("sp-after-calls").answers[0]);
        expect(sp + depth * 16).toBe(0x1000);
    });

    it("the frame code is balanced: what it subtracts from sp it adds back, and ra is saved and restored at one offset", () => {
        const code = blocks.find((b) => b.type === "code" && b.text.includes("sw   ra")).text;
        const adds = [...code.matchAll(/addi sp, sp, (-?\d+)/g)].map((m) => Number(m[1]));
        expect(adds.reduce((a, b) => a + b, 0)).toBe(0);
        expect(Math.abs(adds[0]) % 16).toBe(0); // the RISC-V stack stays 16-byte aligned
        const save = code.match(/sw\s+ra, (\d+)\(sp\)/)[1];
        const load = code.match(/lw\s+ra, (\d+)\(sp\)/)[1];
        expect(save).toBe(load);
        expect(Number(save)).toBeLessThan(Math.abs(adds[0]));
    });

    it("the GDB commands named in the checks appear in the text", () => {
        const text = JSON.stringify(lesson.sections);
        for (const cmd of ["next", "step", "finish", "watch", "backtrace"]) expect(text).toContain(cmd);
        expect(find("watch-command").answers).toContain("watch");
    });
});
