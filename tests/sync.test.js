import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";
import { mergeEntry, mergeProgress, sameProgress } from "../src/sync/merge.js";
import { createSync } from "../src/sync/sync.js";

const memory = () => { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) }; };
const fakeServer = () => { let saved = null; return { get saved() { return saved; }, client: { async fetch() { return saved && structuredClone(saved); }, async push(x) { saved = structuredClone(x); } } }; };

const entry = fc.record({
    quiz: fc.option(fc.constant(true), { nil: undefined }),
    interactive: fc.option(fc.constant(true), { nil: undefined }),
    "extra-a": fc.option(fc.constant(true), { nil: undefined }),
    checks: fc.option(fc.dictionary(fc.constantFrom("c1", "c2", "c3", "c4"), fc.constant(true)), { nil: undefined }),
    missed: fc.option(fc.dictionary(fc.constantFrom("q1", "q2", "q3", "q4"), fc.constant(true)), { nil: undefined })
}, { requiredKeys: [] });
const snapshot = fc.record({
    data: fc.dictionary(fc.constantFrom("c/a", "c/b", "d/x"), entry),
    times: fc.dictionary(fc.constantFrom("c/a", "c/b", "d/x"), fc.integer({ min: 1, max: 1000 }))
});

describe("merging progress", () => {
    it("achievements are never lost, whichever side has them (property)", () => {
        fc.assert(fc.property(snapshot, snapshot, (a, b) => {
            const m = mergeProgress(a, b).data;
            for (const side of [a, b]) {
                for (const [k, e] of Object.entries(side.data)) {
                    for (const f of ["quiz", "interactive", "extra-a"]) if (e[f]) expect(m[k][f]).toBe(true);
                    for (const c of Object.keys(e.checks || {})) expect(m[k].checks[c]).toBe(true);
                }
            }
        }));
    });

    it("merging is idempotent, and the order does not matter when times differ (property)", () => {
        fc.assert(fc.property(snapshot, snapshot, (a, b) => {
            const ab = mergeProgress(a, b);
            expect(mergeProgress(ab, b)).toEqual(ab);
            expect(mergeProgress(ab, a)).toEqual(ab);
            expect(mergeProgress(ab, ab)).toEqual(ab);
            // swapping sides gives the same result, because ties combine instead of picking a side
            expect(mergeProgress(b, a)).toEqual(ab);
        }));
    });

    it("merging three copies in any grouping agrees (associativity, property)", () => {
        fc.assert(fc.property(snapshot, snapshot, snapshot, (a, b, c) => {
            expect(mergeProgress(mergeProgress(a, b), c)).toEqual(mergeProgress(a, mergeProgress(b, c)));
        }), { numRuns: 200 });
    });

    it("the newer missed list wins, so a corrected question stays corrected", () => {
        const old = { missed: { q1: true, q2: true } };
        const newer = { missed: { q2: true } }; // q1 was answered correctly later
        expect(mergeEntry(old, newer, 100, 200).missed).toEqual({ q2: true });
        expect(mergeEntry(newer, old, 200, 100).missed).toEqual({ q2: true });
    });

    it("on a tie nothing missed is forgotten", () => {
        expect(mergeEntry({ missed: { q1: true } }, { missed: { q2: true } }, 5, 5).missed).toEqual({ q1: true, q2: true });
    });

    it("a saved copy cannot rewrite prototypes through keys like __proto__", () => {
        const hostile = JSON.parse('{"data":{"__proto__":{"quiz":true,"polluted":true},"c/a":{"__proto__":{"x":1},"quiz":true}},"times":{"__proto__":5}}');
        const m = mergeProgress({ data: {}, times: {} }, hostile);
        expect(Object.getPrototypeOf(m.data)).toBe(Object.prototype);
        expect({}.polluted).toBeUndefined();
        expect(Object.keys(m.data)).toEqual(["c/a"]);
        expect(m.data["c/a"]).toEqual({ quiz: true });
    });

    it("hostile or damaged data cannot break a merge (property)", () => {
        fc.assert(fc.property(fc.anything(), fc.anything(), (a, b) => {
            const m = mergeProgress(a, b);
            expect(typeof m.data).toBe("object");
            expect(typeof m.times).toBe("object");
        }));
    });
});

describe("progress timestamps and snapshots", () => {
    it("every change records when the lesson changed, and entries stay exactly as before", () => {
        const p = createProgress(memory());
        p.mark("c/a", "quiz");
        p.markCheck("c/a", "k1");
        p.setMissed("c/a", "q1", true);
        expect(p.get("c/a")).toEqual({ quiz: true, checks: { k1: true }, missed: { q1: true } });
        const snap = p.snapshot();
        expect(snap.times["c/a"]).toBeGreaterThan(0);
        expect(snap.data["c/a"]).toEqual(p.get("c/a"));
    });

    it("restore replaces everything, and reset clears the timestamps too", () => {
        const p = createProgress(memory());
        p.restore({ "x/y": { quiz: true } }, { "x/y": 7 });
        expect(p.get("x/y")).toEqual({ quiz: true });
        expect(p.snapshot().times).toEqual({ "x/y": 7 });
        p.reset();
        expect(p.snapshot()).toEqual({ data: {}, times: {} });
    });

    it("damaged timestamps are ignored", () => {
        const s = memory();
        s.setItem("learning-progress-time", "[1,2]");
        expect(createProgress(s).snapshot().times).toEqual({});
        s.setItem("learning-progress-time", "{oops");
        expect(createProgress(s).snapshot().times).toEqual({});
    });
});

describe("syncing a device with the saved copy", () => {
    it("the first sync uploads what this device has", async () => {
        const server = fakeServer();
        const p = createProgress(memory());
        p.mark("c/a", "quiz");
        const r = await createSync({ progress: p, client: server.client }).syncNow();
        expect(r).toEqual({ status: "synced", pulled: false, pushed: true });
        expect(server.saved.data["c/a"].quiz).toBe(true);
    });

    it("two devices converge to the same progress, and nothing is lost", async () => {
        const server = fakeServer();
        const phone = createProgress(memory());
        const laptop = createProgress(memory());
        phone.mark("c/a", "quiz");
        laptop.mark("c/b", "quiz");
        laptop.markCheck("c/a", "k1");
        const sp = createSync({ progress: phone, client: server.client });
        const sl = createSync({ progress: laptop, client: server.client });
        await sp.syncNow();
        await sl.syncNow();
        await sp.syncNow();
        expect(phone.snapshot().data).toEqual(laptop.snapshot().data);
        expect(phone.get("c/a")).toEqual({ quiz: true, checks: { k1: true } });
        expect(phone.get("c/b")).toEqual({ quiz: true });
    });

    it("a second sync with no changes does not push again", async () => {
        const server = fakeServer();
        const p = createProgress(memory());
        p.mark("c/a", "quiz");
        const s = createSync({ progress: p, client: server.client });
        await s.syncNow();
        expect(await s.syncNow()).toEqual({ status: "synced", pulled: false, pushed: false });
    });

    it("offline changes nothing and never throws", async () => {
        const p = createProgress(memory());
        p.mark("c/a", "quiz");
        const before = p.snapshot();
        const offline = { async fetch() { throw new Error("offline"); }, async push() { throw new Error("offline"); } };
        expect(await createSync({ progress: p, client: offline }).syncNow()).toEqual({ status: "offline" });
        expect(p.snapshot()).toEqual(before);
        const failingPush = { async fetch() { return null; }, async push() { throw new Error("offline"); } };
        expect((await createSync({ progress: p, client: failingPush }).syncNow()).status).toBe("offline");
        expect(p.snapshot()).toEqual(before);
    });

    it("calls made together share one run", async () => {
        let fetches = 0;
        const client = { async fetch() { fetches++; return null; }, async push() {} };
        const s = createSync({ progress: createProgress(memory()), client });
        await Promise.all([s.syncNow(), s.syncNow(), s.syncNow()]);
        expect(fetches).toBe(1);
        await s.syncNow();
        expect(fetches).toBe(2);
    });

    it("sameProgress ignores order", () => {
        const a = { data: { x: { quiz: true }, y: { quiz: true } }, times: {} };
        const b = { data: { y: { quiz: true }, x: { quiz: true } }, times: {} };
        expect(sameProgress(a, b)).toBe(true);
    });
});
