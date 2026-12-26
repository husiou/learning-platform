import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { cTypesAndMemory as lesson } from "../src/courses/intro-electronics/lessons/c-types-and-memory.js";
import { bytesOf, wrapSigned, wrapUnsigned } from "../src/sim/cmem.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("C types lesson: the added numbers", () => {
    it("conversions", () => {
        const rows = find("convert-trace").rows.map((r) => Number(answerOf(r[1])));
        expect(rows).toEqual([wrapUnsigned(300, 8), wrapSigned(200, 8), wrapUnsigned(-1, 16), 200]);
        // widening: the same byte 0xFF is 255 unsigned and -1 signed, and widens to 0x00FF or 0xFFFF
        expect(wrapSigned(0xff, 8)).toBe(-1);
        expect(wrapUnsigned(wrapSigned(0xff, 8), 16)).toBe(0xffff);
        expect(wrapUnsigned(0xff, 16)).toBe(0x00ff);
    });

    it("widening a signed value then narrowing it back is the identity (property)", () => {
        fc.assert(fc.property(fc.integer({ min: -128, max: 127 }), (x) => {
            expect(wrapSigned(wrapUnsigned(x, 16), 8)).toBe(x);
            expect(wrapSigned(wrapSigned(x, 16), 16)).toBe(x);
        }));
    });

    it("signed against unsigned: -1 becomes 4,294,967,295 and the test is false", () => {
        const a = -1 >>> 0;
        expect(a).toBe(4294967295);
        expect(a < 1).toBe(false);
        expect(wrapUnsigned(-1, 32)).toBe(4294967295);
    });

    it("float facts, using real single-precision rounding", () => {
        expect(Number(find("float-limit").answers[2])).toBe(2 ** 24);
        expect(Math.fround(2 ** 24)).toBe(2 ** 24);
        expect(Math.fround(2 ** 24 + 1)).toBe(2 ** 24); // adding 1 changes nothing
        expect(Math.fround(2 ** 24 - 1)).toBe(2 ** 24 - 1); // every integer below is exact
        expect(Math.fround(0.1)).toBeCloseTo(0.1000000015, 9);
        expect(0.1 + 0.2).not.toBe(0.3);
        expect(Math.abs(0.1 + 0.2 - 0.3)).toBeLessThan(1e-12);
        expect(1 + 8 + 23).toBe(32);
        expect(1 + 11 + 52).toBe(64);
    });

    it("every integer up to 2^24 survives single precision (spot check by property)", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 2 ** 24 }), (n) => { expect(Math.fround(n)).toBe(n); }));
    });

    it("memory dump decoding agrees with the byte order helper", () => {
        const decode = (hex, little) => {
            const bytes = hex.split(" ").map((h) => parseInt(h, 16));
            return (little ? bytes.slice().reverse() : bytes).reduce((acc, b) => acc * 256 + b, 0);
        };
        const specs = [["E8 03 00 00", true], ["00 01", true], ["00 01", false]];
        find("dump-trace").rows.forEach((row, i) => {
            expect(decode(specs[i][0], specs[i][1])).toBe(Number(answerOf(row[2])));
        });
        expect(bytesOf(1000, 32).join(" ").toUpperCase()).toBe("E8 03 00 00");
        expect(bytesOf(wrapSigned(-2, 16), 16)[0].toLowerCase()).toBe(find("int16-bytes").answers[1]);
        expect(bytesOf(-2, 16).join(" ")).toBe("fe ff");
    });
});
