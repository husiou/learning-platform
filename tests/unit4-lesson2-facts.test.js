import { describe, expect, it } from "vitest";
import { pointersAndArrays as lesson } from "../src/courses/intro-electronics/lessons/pointers-and-arrays.js";
import { addressOf } from "../src/sim/cptr.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Unit 4 lesson 3 (pointers and arrays): every number checked", () => {
    it("addresses of array elements and of p + 3", () => {
        expect(addressOf(4096, 4, 2)).toBe(Number(find("a2-addr").answers[0]));
        expect(addressOf(4096, 8, 3)).toBe(Number(find("ptr-double").answers[0]));
        expect(addressOf(4100, 4, 1)).toBe(4104); // the diagram: p = &a[1], p + 1 is a[2]
        expect(addressOf(4096, 4, 1)).toBe(4100);
        expect(addressOf(1000, 4, 2)).toBe(1008); // the quiz
    });

    it("passing by value leaves the caller alone, passing an address changes it (modelled)", () => {
        let x = 4;
        const addOneCopy = (v) => { v = v + 1; return v; };
        const memory = { x: 4 };
        const addOne = (cell) => { memory[cell] += 1; };
        addOneCopy(x);
        expect(x).toBe(4);
        addOne("x");
        expect(memory.x).toBe(Number(find("out-param").answers[0]));
    });
});
