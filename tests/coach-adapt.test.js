import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { MAX_HISTORY, STORAGE_KEY, createAdaptive, features } from "../src/lessons/coach-adapt.js";

const memory = (initial = {}) => {
    const data = { ...initial };
    return { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); }, removeItem: (k) => { delete data[k]; }, data };
};
const ctx = { hintsSoFar: 2, activity: 6, seconds: 40 };

describe("coach adaptive model", () => {
    it("features are always five numbers between 0 and 1, whatever the input (property)", () => {
        fc.assert(fc.property(
            fc.record({ hintsSoFar: fc.double({ noNaN: false }), activity: fc.double(), seconds: fc.double() }),
            fc.array(fc.record({ needed: fc.constantFrom(1, 2, 3) }), { maxLength: 40 }),
            (c, h) => {
                const f = features(c, h);
                expect(f).toHaveLength(5);
                for (const v of f) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(1); }
            }
        ));
    });

    it("with no history it starts sensibly: a nudge for a fresh step, a specific hint for a long stuck one", () => {
        const a = createAdaptive(memory());
        expect(a.startLevel({ hintsSoFar: 0, activity: 0, seconds: 0 })).toBe(1);
        expect(a.startLevel({ hintsSoFar: 10, activity: 20, seconds: 120 })).toBe(2);
    });

    it("a learner whose nudges keep failing moves to the specific hint", () => {
        const a = createAdaptive(memory());
        expect(a.startLevel(ctx)).toBe(1);
        for (let i = 0; i < 12; i++) a.record(ctx, 2);
        expect(a.startLevel(ctx)).toBe(2);
    });

    it("it is only slightly adaptive: one failed nudge changes nothing, a few in a row change the first hint", () => {
        const step = (i) => ({ hintsSoFar: i, activity: 4, seconds: 25 });
        const a = createAdaptive(memory());
        a.record(step(0), 2);
        expect(a.startLevel(step(1))).toBe(1);
        let flippedAt = null;
        for (let i = 1; i < 8 && flippedAt === null; i++) {
            a.record(step(i), 2);
            if (a.startLevel(step(i + 1)) === 2) flippedAt = i + 1;
        }
        expect(flippedAt).not.toBeNull();
        expect(flippedAt).toBeGreaterThanOrEqual(2);
        expect(flippedAt).toBeLessThanOrEqual(4);
    });

    it("it adapts back: a learner who starts finding nudges enough returns to the nudge", () => {
        const step = (i) => ({ hintsSoFar: i, activity: 4, seconds: 25 });
        const a = createAdaptive(memory());
        for (let i = 0; i < 5; i++) a.record(step(i), 3);
        expect(a.startLevel(step(5))).toBe(2);
        for (let i = 5; i < 30; i++) a.record(step(i), 1);
        expect(a.startLevel(step(30))).toBe(1);
    });

    it("a learner whom nudges always help keeps getting the nudge, even when stuck for a while", () => {
        const a = createAdaptive(memory());
        const stuck = { hintsSoFar: 6, activity: 14, seconds: 90 };
        for (let i = 0; i < 12; i++) a.record(stuck, 1);
        expect(a.startLevel(stuck)).toBe(1);
    });

    it("what it learns survives a reload, and reset forgets it", () => {
        const store = memory();
        const a = createAdaptive(store);
        for (let i = 0; i < 12; i++) a.record(ctx, 2);
        expect(createAdaptive(store).startLevel(ctx)).toBe(2);
        expect(createAdaptive(store).history).toHaveLength(12);
        a.reset();
        expect(store.data[STORAGE_KEY]).toBeUndefined();
        expect(createAdaptive(store).startLevel(ctx)).toBe(1);
    });

    it("damaged or hostile saved data is ignored (property)", () => {
        fc.assert(fc.property(fc.oneof(fc.string(), fc.constant("null"), fc.constant("[]"), fc.constant('{"net":1,"history":2}'), fc.json().map(String)), (junk) => {
            const a = createAdaptive(memory({ [STORAGE_KEY]: junk }));
            expect([1, 2]).toContain(a.startLevel(ctx));
        }));
        const bad = JSON.stringify({ net: { sizes: [5, 4, 2], layers: [{ w: [[NaN]], b: [0] }, { w: [], b: [] }] }, history: [] });
        expect([1, 2]).toContain(createAdaptive(memory({ [STORAGE_KEY]: bad })).startLevel(ctx));
    });

    it("blocked storage never breaks it", () => {
        const blocked = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); }, removeItem() { throw new Error("blocked"); } };
        const a = createAdaptive(blocked);
        expect(() => a.record(ctx, 2)).not.toThrow();
        expect(() => a.reset()).not.toThrow();
        expect([1, 2]).toContain(a.startLevel(ctx));
    });

    it("keeps only the most recent steps, ignores invalid levels, and probabilities stay in range", () => {
        const a = createAdaptive(memory());
        for (let i = 0; i < MAX_HISTORY + 10; i++) a.record(ctx, 1 + (i % 3));
        a.record(ctx, 7);
        a.record(ctx, 0);
        expect(a.history).toHaveLength(MAX_HISTORY);
        for (const p of a.probabilities(ctx)) { expect(p).toBeGreaterThan(0); expect(p).toBeLessThan(1); }
    });

    it("is deterministic: the same history gives the same decision", () => {
        const run = () => { const a = createAdaptive(memory()); [1, 2, 2, 3, 1].forEach((n) => a.record(ctx, n)); return a.probabilities(ctx); };
        expect(run()).toEqual(run());
    });
});
