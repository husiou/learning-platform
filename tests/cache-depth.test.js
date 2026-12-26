import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { memoryAndLocality as lesson } from "../src/courses/intro-electronics/memory-and-locality.js";
import { amat, hits, missRate, simulate, simulateSets } from "../src/sim/cache.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const DM = { lines: 4, lineWords: 4 };
const TWO_WAY = { lines: 4, lineWords: 4, ways: 2 };

describe("set-associative cache simulator (properties)", () => {
    const config = fc.record({ lines: fc.constantFrom(2, 4, 8), lineWords: fc.constantFrom(1, 2, 4, 8) });
    const addresses = fc.array(fc.nat({ max: 300 }), { minLength: 1, maxLength: 60 });

    it("one way is exactly the direct-mapped cache", () => {
        fc.assert(fc.property(config, addresses, (c, as) => {
            const a = simulate(c, as).map((r) => r.hit);
            const b = simulateSets({ ...c, ways: 1 }, as).map((r) => r.hit);
            expect(b).toEqual(a);
        }));
    });

    it("a fully associative cache only misses on the first use of a block, while the blocks fit", () => {
        fc.assert(fc.property(config, addresses, (c, as) => {
            const distinct = new Set(as.map((a) => Math.floor(a / c.lineWords)));
            fc.pre(distinct.size <= c.lines);
            const results = simulateSets({ ...c, ways: c.lines }, as);
            expect(results.filter((r) => !r.hit)).toHaveLength(distinct.size);
        }));
    });

    it("the first access always misses, and a repeat of the previous address always hits", () => {
        fc.assert(fc.property(config, fc.constantFrom(1, 2), addresses, (c, ways, as) => {
            fc.pre(c.lines % ways === 0);
            const doubled = as.flatMap((a) => [a, a]);
            const results = simulateSets({ ...c, ways }, doubled);
            expect(results[0].hit).toBe(false);
            for (let i = 1; i < results.length; i += 2) expect(results[i].hit).toBe(true);
        }));
    });
});

describe("memory lesson: the added numbers", () => {
    it("address fields: offset 4 bits, index 2 bits, tag the rest", () => {
        const split = (a) => ({ offset: a & 15, index: (a >> 4) & 3, tag: a >> 6 });
        for (const row of find("split-trace").rows) {
            const a = parseInt(row[0], 16);
            const f = split(a);
            expect([Number(answerOf(row[1])), Number(answerOf(row[2])), Number(answerOf(row[3]))]).toEqual([f.offset, f.index, f.tag]);
        }
        // addresses 0x00 and 0x40 share an index but not a tag: the word 0 / word 16 clash
        expect(split(0x00).index).toBe(split(0x40).index);
        expect(split(0x00).tag).not.toBe(split(0x40).tag);
        expect(Math.log2(256)).toBe(Number(find("index-bits").answers[0]));
        // 4 + 2 offset and index bits leave 26 tag bits in a 32-bit address
        expect(32 - 4 - 2).toBe(26);
    });

    it("2-way LRU on 0, 16, 0, 16 gets 2 hits, and on 0, 16, 32, 0 gets none", () => {
        expect(hits(simulate(DM, [0, 16, 0, 16]))).toBe(0);
        expect(hits(simulateSets(TWO_WAY, [0, 16, 0, 16]))).toBe(Number(find("assoc-clash").answers[0]));
        expect(hits(simulateSets(TWO_WAY, [0, 16, 32, 0]))).toBe(Number(find("assoc-thrash").answers[0]));
    });

    it("two-level average access time", () => {
        expect(amat(1, 0.1, amat(5, 0.2, 100))).toBeCloseTo(Number(find("amat-two-level").answers[0]), 9);
    });

    it("row-by-row against column-by-column over an 8 x 8 array", () => {
        const rows = [], cols = [];
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { rows.push(i * 8 + j); cols.push(j * 8 + i); }
        const [r, c] = find("loop-order-trace").rows;
        const rowRes = simulate(DM, rows), colRes = simulate(DM, cols);
        expect(Number(answerOf(r[1]))).toBe(hits(rowRes));
        expect(Number(answerOf(c[1]))).toBe(hits(colRes));
        expect(Number(answerOf(r[2]))).toBeCloseTo(missRate(rowRes), 9);
        expect(Number(answerOf(c[2]))).toBeCloseTo(missRate(colRes), 9);
        expect(Number(answerOf(r[3]))).toBeCloseTo(amat(1, missRate(rowRes), 100), 9);
        expect(Number(answerOf(c[3]))).toBeCloseTo(amat(1, missRate(colRes), 100), 9);
    });
});
