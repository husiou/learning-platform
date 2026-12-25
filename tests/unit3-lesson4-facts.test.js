import { describe, expect, it } from "vitest";
import { memoryAndLocality as lesson } from "../src/courses/intro-electronics/memory-and-locality.js";
import { CACHE, CLASH, SEQUENTIAL, STRIDED, amat, hits, missRate, simulate } from "../src/sim/cache.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 3 lesson 4: every number checked against the cache simulator", () => {
    it("seq-trace: hit or miss for words 0 to 7, and the block numbers", () => {
        const results = simulate(CACHE, SEQUENTIAL.slice(0, 8));
        find("seq-trace").rows.forEach((row, i) => {
            expect(Number(row[0]), `row ${i}`).toBe(results[i].address);
            expect(Number(row[1]), `row ${i} block`).toBe(Math.floor(results[i].address / CACHE.lineWords));
            expect(answerOf(row[2]), `row ${i}`).toBe(results[i].hit ? "H" : "M");
        });
        expect(hits(simulate(CACHE, SEQUENTIAL.slice(0, 8)))).toBe(6);
    });

    it("sequential 0 to 15: 12 hits and 4 misses", () => {
        const r = simulate(CACHE, SEQUENTIAL);
        expect(hits(r)).toBe(Number(find("seq-hits").answers[0]));
        expect(r.length - hits(r)).toBe(4);
    });

    it("strided 0,4,8,12 twice: the first four miss and the second four hit", () => {
        const r = simulate(CACHE, STRIDED);
        expect(r.slice(0, 4).every((x) => !x.hit)).toBe(true);
        expect(r.slice(4).every((x) => x.hit)).toBe(true);
    });

    it("0,16,0,16: every access misses and both words use line 0", () => {
        const r = simulate(CACHE, CLASH);
        expect(hits(r)).toBe(0);
        expect(new Set(r.map((x) => x.line))).toEqual(new Set([0]));
    });

    it("average access time", () => {
        for (const [hit, want] of [[0.99, 2], [0.9, 11], [0.5, 51]]) expect(amat(1, 1 - hit, 100)).toBeCloseTo(want, 9);
        const rows = find("amat-trace").rows;
        rows.forEach((row) => expect(amat(1, Number(row[1]), 100)).toBeCloseTo(Number(answerOf(row[2])), 9));
        expect(amat(1, 0.05, 100)).toBeCloseTo(Number(find("amat-fill").answers[0]), 9);
        expect(amat(1, 0.1, 100) / amat(1, 0.01, 100)).toBeGreaterThan(5); // "more than five times slower"
        expect(missRate(simulate(CACHE, SEQUENTIAL))).toBe(0.25);
    });
});
