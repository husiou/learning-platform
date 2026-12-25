import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { and, clearBit, field, not, or, packIp, setBit, shl, shr, testBit, toggleBit, unpackIp, xor } from "../src/sim/cbits.js";
import { bytesOf, range, wrapSigned, wrapUnsigned } from "../src/sim/cmem.js";
import { CHAR, DOUBLE, INT, addressOf, layout } from "../src/sim/cptr.js";

const width = fc.constantFrom(8, 16, 32);
const u32 = fc.integer({ min: 0, max: 0xffffffff });
const byte = fc.integer({ min: 0, max: 255 });
const anyInt = fc.integer({ min: -1_000_000, max: 1_000_000 });

describe("wrapping integers (properties)", () => {
    it("wrapUnsigned always lands inside the unsigned range", () => {
        fc.assert(fc.property(anyInt, width, (v, bits) => {
            const { min, max } = range(bits, false);
            const w = wrapUnsigned(v, bits);
            expect(w).toBeGreaterThanOrEqual(min);
            expect(w).toBeLessThanOrEqual(max);
        }));
    });

    it("wrapSigned always lands inside the signed range", () => {
        fc.assert(fc.property(anyInt, width, (v, bits) => {
            const { min, max } = range(bits, true);
            const w = wrapSigned(v, bits);
            expect(w).toBeGreaterThanOrEqual(min);
            expect(w).toBeLessThanOrEqual(max);
        }));
    });

    it("a value already in range is left alone", () => {
        fc.assert(fc.property(width, fc.nat(), (bits, seed) => {
            const s = range(bits, true);
            const v = s.min + (seed % (s.max - s.min + 1));
            expect(wrapSigned(v, bits)).toBe(v);
        }));
    });

    it("adding one full turn (2^bits) changes nothing", () => {
        fc.assert(fc.property(anyInt, width, (v, bits) => {
            expect(wrapUnsigned(v + 2 ** bits, bits)).toBe(wrapUnsigned(v, bits));
            expect(wrapSigned(v + 2 ** bits, bits)).toBe(wrapSigned(v, bits));
        }));
    });

    it("the signed and unsigned readings differ by exactly 2^bits or 0", () => {
        fc.assert(fc.property(anyInt, width, (v, bits) => {
            const diff = wrapUnsigned(v, bits) - wrapSigned(v, bits);
            expect([0, 2 ** bits]).toContain(diff);
        }));
    });

    it("the max value plus one wraps to the min", () => {
        fc.assert(fc.property(width, (bits) => {
            expect(wrapUnsigned(range(bits, false).max + 1, bits)).toBe(0);
            expect(wrapSigned(range(bits, true).max + 1, bits)).toBe(range(bits, true).min);
        }));
    });
});

describe("bytes in memory (properties)", () => {
    it("there is one two-digit hex byte per 8 bits, and big-endian is little-endian reversed", () => {
        fc.assert(fc.property(anyInt, width, (v, bits) => {
            const little = bytesOf(v, bits, true);
            expect(little).toHaveLength(bits / 8);
            little.forEach((b) => expect(b).toMatch(/^[0-9a-f]{2}$/));
            expect(bytesOf(v, bits, false)).toEqual([...little].reverse());
        }));
    });

    it("the big-endian bytes read left to right are the value in hex", () => {
        fc.assert(fc.property(anyInt, width, (v, bits) => {
            expect(parseInt(bytesOf(v, bits, false).join(""), 16)).toBe(wrapUnsigned(v, bits));
        }));
    });
});

describe("bit operations (properties)", () => {
    it("results are always unsigned 32-bit numbers", () => {
        fc.assert(fc.property(u32, u32, (a, b) => {
            for (const r of [and(a, b), or(a, b), xor(a, b), not(a, 32)]) {
                expect(r).toBeGreaterThanOrEqual(0);
                expect(r).toBeLessThanOrEqual(0xffffffff);
            }
        }));
    });

    it("De Morgan: not(a and b) = not a or not b", () => {
        fc.assert(fc.property(u32, u32, (a, b) => {
            expect(not(and(a, b), 32)).toBe(or(not(a, 32), not(b, 32)));
        }));
    });

    it("xor with itself is zero, and xor twice undoes itself", () => {
        fc.assert(fc.property(u32, u32, (a, b) => {
            expect(xor(a, a)).toBe(0);
            expect(xor(xor(a, b), b)).toBe(a);
        }));
    });

    it("not is its own inverse at every width, and stays inside the width", () => {
        fc.assert(fc.property(u32, fc.integer({ min: 1, max: 32 }), (a, bits) => {
            const x = field(a, 0, bits);
            expect(not(not(x, bits), bits)).toBe(x);
            expect(not(x, bits)).toBeLessThan(2 ** bits);
        }));
    });

    it("setting then testing a bit gives 1, clearing gives 0, toggling twice is a no-op", () => {
        fc.assert(fc.property(u32, fc.integer({ min: 0, max: 30 }), (x, i) => {
            expect(testBit(setBit(x, i), i)).toBe(1);
            expect(testBit(clearBit(x, 32, i), i)).toBe(0);
            expect(toggleBit(toggleBit(x, i), i)).toBe(x);
        }));
    });

    it("setting a bit changes no other bit", () => {
        fc.assert(fc.property(u32, fc.integer({ min: 0, max: 30 }), fc.integer({ min: 0, max: 30 }), (x, i, j) => {
            fc.pre(i !== j);
            expect(testBit(setBit(x, i), j)).toBe(testBit(x, j));
        }));
    });

    it("shifting left by n multiplies by 2^n while the value still fits, and right shifts divide", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 0xffff }), fc.integer({ min: 0, max: 15 }), (x, n) => {
            expect(shl(x, n, 32)).toBe(x * 2 ** n);
            expect(shr(x, n)).toBe(Math.floor(x / 2 ** n));
        }));
    });

    it("a field has only `width` bits, and matches the shifted value", () => {
        fc.assert(fc.property(u32, fc.integer({ min: 0, max: 24 }), fc.integer({ min: 1, max: 8 }), (x, low, w) => {
            const f = field(x, low, w);
            expect(f).toBeLessThan(2 ** w);
            expect(f).toBe(Math.floor(x / 2 ** low) % 2 ** w);
        }));
    });

    it("packing four octets and unpacking them round-trips", () => {
        fc.assert(fc.property(byte, byte, byte, byte, (a, b, c, d) => {
            expect(unpackIp(packIp(a, b, c, d))).toEqual([a, b, c, d]);
        }));
    });
});

describe("pointers and struct layout (properties)", () => {
    const fieldList = fc.array(fc.constantFrom(CHAR, INT, DOUBLE), { minLength: 1, maxLength: 8 }).map((makers) => makers.map((make, i) => make(`f${i}`)));

    it("every field sits at an offset that is a multiple of its alignment, in order and without overlap", () => {
        fc.assert(fc.property(fieldList, (fields) => {
            const { fields: placed } = layout(fields);
            placed.forEach((f, i) => {
                expect(f.offset % f.align).toBe(0);
                if (i > 0) expect(f.offset).toBeGreaterThanOrEqual(placed[i - 1].offset + placed[i - 1].size);
            });
        }));
    });

    it("the whole struct is a multiple of its widest alignment and at least as big as its fields", () => {
        fc.assert(fc.property(fieldList, (fields) => {
            const result = layout(fields);
            const widest = Math.max(...fields.map((f) => f.align));
            const total = fields.reduce((s, f) => s + f.size, 0);
            expect(result.size % widest).toBe(0);
            expect(result.size).toBeGreaterThanOrEqual(total);
            expect(result.padding).toBe(result.size - total);
        }));
    });

    it("putting the widest fields first never makes a struct bigger", () => {
        fc.assert(fc.property(fieldList, (fields) => {
            const sorted = [...fields].sort((a, b) => b.align - a.align);
            expect(layout(sorted).size).toBeLessThanOrEqual(layout(fields).size);
        }));
    });

    it("pointer arithmetic moves by whole elements", () => {
        fc.assert(fc.property(fc.nat({ max: 1000 }), fc.constantFrom(1, 2, 4, 8), fc.nat({ max: 100 }), fc.nat({ max: 100 }), (base, size, i, j) => {
            expect(addressOf(base, size, i + j) - addressOf(base, size, i)).toBe(j * size);
            expect(addressOf(base, size, 0)).toBe(base);
        }));
    });
});
