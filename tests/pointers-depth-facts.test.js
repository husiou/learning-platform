import { describe, expect, it } from "vitest";
import { pointersAndArrays as lesson } from "../src/courses/intro-electronics/lessons/pointers-and-arrays.js";
import { addressOf } from "../src/sim/cptr.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("pointers lesson: the added facts", () => {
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

    it("a string of n characters needs n + 1 bytes", () => {
        expect(new TextEncoder().encode("hello").length + 1).toBe(6);
        expect(10 + 1).toBe(Number(find("string-bytes").answers[0]));
    });

    it("ASCII codes: a is 97, c is 99, A is 65, and lower case is upper case plus 32", () => {
        expect("a".charCodeAt(0)).toBe(97);
        expect("c".charCodeAt(0)).toBe(Number(find("ascii-math").answers[0]));
        expect("A".charCodeAt(0)).toBe(65);
        for (const ch of "ABCXYZ") expect(ch.toLowerCase().charCodeAt(0) - ch.charCodeAt(0)).toBe(32);
    });

    it("pointer subtraction counts elements", () => {
        const first = 0x1010;
        const second = 0x1000;
        expect((first - second) / 4).toBe(Number(find("pointer-difference").answers[0]));
        // consistent with address arithmetic: second + 4 elements is first
        expect(addressOf(second, 4, 4)).toBe(first);
    });
});
