import { describe, expect, it } from "vitest";
import { cTypesAndMemory as lesson } from "../src/courses/intro-electronics/lessons/c-types-and-memory.js";
import { bytesOf, range, wrapUnsigned } from "../src/sim/cmem.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);

describe("Unit 4 lesson 1: every number checked", () => {
    it("the ranges table and typed answers", () => {
        expect(range(8, false)).toEqual({ min: 0, max: 255 });
        expect(range(8, true)).toEqual({ min: -128, max: 127 });
        expect(range(16, false)).toEqual({ min: 0, max: 65535 });
        expect(range(16, true)).toEqual({ min: -32768, max: 32767 });
        expect(range(16, false).max).toBe(Number(find("u16-max").answers[0]));
        const table = blocks.find((b) => b.type === "code").text;
        for (const n of ["255", "-128", "127", "65535", "-32768", "32767"]) expect(table, n).toContain(n);
    });

    it("wrapping: 250 + 10 is 4, and 3 - 5 stored in a uint8_t is 254", () => {
        expect(wrapUnsigned(250 + 10, 8)).toBe(4);
        expect(wrapUnsigned(3 - 5, 8)).toBe(254);
    });

    it("byte order: 0x12345678 as 78 56 34 12 little-endian and 12 34 56 78 big-endian", () => {
        expect(bytesOf(0x12345678, 32, true)).toEqual(["78", "56", "34", "12"]);
        expect(bytesOf(0x12345678, 32, false)).toEqual(["12", "34", "56", "78"]);
        expect(bytesOf(0x12345678, 32, true)[0]).toBe(find("first-byte").answers[0]);
        const text = blocks.filter((b) => b.type === "code")[1].text;
        expect(text).toContain("78 56 34 12");
        expect(text).toContain("12 34 56 78");
    });
});
