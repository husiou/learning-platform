import { describe, expect, it } from "vitest";
import { cTypesAndMemory as lesson } from "../src/courses/intro-electronics/lessons/c-types-and-memory.js";
import { bytesOf, range, wrapSigned, wrapUnsigned } from "../src/sim/cmem.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 4 lesson 1: every number checked", () => {
    it("the ranges table and typed answers", () => {
        expect(range(8, false)).toEqual({ min: 0, max: 255 });
        expect(range(8, true)).toEqual({ min: -128, max: 127 });
        expect(range(16, false)).toEqual({ min: 0, max: 65535 });
        expect(range(16, true)).toEqual({ min: -32768, max: 32767 });
        expect(range(16, false).max).toBe(Number(find("u16-max").answers[0]));
        const table = blocks.find((b) => b.type === "code").text;
        for (const n of ["255", "-128", "127", "65535", "-32768", "32767"]) expect(table, n).toContain(n);
        expect(2 ** 8).toBe(256);
    });

    it("wrap-trace: each stored value follows from the wrap rule", () => {
        const expected = [
            wrapUnsigned(250 + 10, 8), wrapUnsigned(3 - 5, 8), wrapUnsigned(65535 + 1, 16), wrapSigned(200, 8), wrapSigned(128, 8)
        ];
        find("wrap-trace").rows.forEach((row, i) => expect(Number(answerOf(row[2])), row[0]).toBe(expected[i]));
        expect(wrapUnsigned(260, 8)).toBe(4);
        expect(wrapUnsigned(3 - 5, 8)).toBe(254);
        expect(wrapSigned(200, 8)).toBe(200 - 256);
    });

    it("byte order: 0x12345678 as 78 56 34 12 little-endian and 12 34 56 78 big-endian", () => {
        expect(bytesOf(0x12345678, 32, true)).toEqual(["78", "56", "34", "12"]);
        expect(bytesOf(0x12345678, 32, false)).toEqual(["12", "34", "56", "78"]);
        expect(bytesOf(0x12345678, 32, true)[0]).toBe(find("first-byte").answers[0]);
        const text = blocks.filter((b) => b.type === "code")[1].text;
        expect(text).toContain("78 56 34 12");
        expect(text).toContain("12 34 56 78");
    });

    it("wrapping is the same whether you add or subtract a whole number of 2^bits", () => {
        for (let bits of [8, 16]) for (let v of [-3, 0, 5, 1000, 70000]) {
            expect(wrapUnsigned(v + 2 ** bits, bits)).toBe(wrapUnsigned(v, bits));
            expect(wrapSigned(wrapUnsigned(v, bits), bits)).toBe(wrapSigned(v, bits));
        }
    });
});
