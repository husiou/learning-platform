import { describe, expect, it } from "vitest";
import { pointersAndArrays as lesson } from "../src/courses/intro-electronics/lessons/pointers-and-arrays.js";
import { CHAR, DOUBLE, INT, addressOf, layout } from "../src/sim/cptr.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 4 lesson 2: every number checked", () => {
    it("ptr-trace: address of p + 3 for each element size", () => {
        for (const row of find("ptr-trace").rows) expect(Number(answerOf(row[2])), row[0]).toBe(addressOf(4096, Number(row[1]), 3));
    });

    it("typed answer and quiz claims about addresses", () => {
        expect(addressOf(4096, 4, 2)).toBe(Number(find("a2-addr").answers[0]));
        expect(addressOf(4096, 4, 3)).toBe(4108);
        expect(addressOf(4096, 8, 3)).toBe(4120);
        expect(addressOf(4100, 4, 1)).toBe(4104); // the diagram: p = &a[1], p + 1 is a[2]
        expect(addressOf(4096, 4, 1)).toBe(4100);
    });

    it("layout-trace: padding and size for each struct", () => {
        const structs = [[CHAR("c"), INT("x"), CHAR("d")], [INT("x"), CHAR("c"), CHAR("d")], [CHAR("c"), DOUBLE("v")]];
        find("layout-trace").rows.forEach((row, i) => {
            const l = layout(structs[i]);
            expect(Number(answerOf(row[1])), `row ${i} padding`).toBe(l.padding);
            expect(Number(answerOf(row[2])), `row ${i} size`).toBe(l.size);
        });
        expect(Number(find("reorder-size").answers[0])).toBe(layout([INT("x"), CHAR("c"), CHAR("d")]).size);
    });

    it("the code block's offsets and sizes match the layout function", () => {
        const text = blocks.filter((b) => b.type === "code")[1].text;
        const a = layout([CHAR("c"), INT("x"), CHAR("d")]);
        const b = layout([INT("x"), CHAR("c"), CHAR("d")]);
        expect(a.fields.map((f) => f.offset)).toEqual([0, 4, 8]);
        expect(b.fields.map((f) => f.offset)).toEqual([0, 4, 5]);
        expect(text).toContain("size 12");
        expect(text).toContain("size 8");
        expect(a.size).toBe(12);
        expect(b.size).toBe(8);
    });
});
