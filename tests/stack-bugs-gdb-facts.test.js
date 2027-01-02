import { describe, expect, it } from "vitest";
import { stackBugsAndGdb as lesson } from "../src/courses/intro-electronics/lessons/stack-bugs-and-gdb.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Stack bugs and GDB lesson", () => {
    it("the GDB commands in the code block include the ones the questions ask about", () => {
        const text = blocks.find((b) => b.type === "code" && b.text.includes("backtrace")).text;
        for (const word of ["break", "run", "next", "step", "print", "backtrace", "finish", "continue"]) expect(text, word).toContain(word);
    });

    it("the GDB commands named in the checks appear in the text", () => {
        const text = JSON.stringify(lesson.sections);
        for (const cmd of ["next", "step", "finish", "watch", "backtrace"]) expect(text).toContain(cmd);
        expect(find("watch-command").answers).toContain("watch");
        expect(find("bt-command").answers).toContain("backtrace");
        expect(find("segfault-cause").answers).toContain("null");
    });
});
