import { describe, expect, it } from "vitest";
import { structsStringsAndArrayDecay as lesson } from "../src/courses/intro-electronics/lessons/structs-strings-and-array-decay.js";
import { CHAR, DOUBLE, INT, addressOf, layout } from "../src/sim/cptr.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Structs, strings and array decay lesson: every number checked", () => {
    it("padding and size for each struct, and the code block's offsets", () => {
        expect(layout([CHAR("c"), DOUBLE("v")]).size).toBe(Number(find("layout-fill").answers[0]));
        expect(layout([INT("x"), CHAR("c"), CHAR("d")]).size).toBe(Number(find("reorder-size").answers[0]));
        const text = blocks.find((b) => b.type === "code").text;
        const a = layout([CHAR("c"), INT("x"), CHAR("d")]);
        const b = layout([INT("x"), CHAR("c"), CHAR("d")]);
        expect(a.fields.map((f) => f.offset)).toEqual([0, 4, 8]);
        expect(b.fields.map((f) => f.offset)).toEqual([0, 4, 5]);
        expect(text).toContain("size 12");
        expect(text).toContain("size 8");
        expect([a.size, b.size]).toEqual([12, 8]);
    });

    it("a string of n characters needs n + 1 bytes, and ASCII codes are in order", () => {
        expect(new TextEncoder().encode("hello").length + 1).toBe(6);
        expect(10 + 1).toBe(Number(find("string-bytes").answers[0]));
        expect("a".charCodeAt(0)).toBe(97);
        expect("c".charCodeAt(0)).toBe(99);
    });

    it("pointer subtraction counts elements", () => {
        expect((0x1010 - 0x1000) / 4).toBe(Number(find("pointer-difference").answers[0]));
        expect(addressOf(0x1000, 4, 4)).toBe(0x1010);
    });
});
