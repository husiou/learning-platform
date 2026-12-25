import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { deleteClip, initialClips, split, totalLength } from "../src/lessons/timeline-logic.js";

const length = fc.integer({ min: 2, max: 400 });
// A list of cut times, which may be outside the clip, repeated or on an existing edge.
const cuts = fc.array(fc.integer({ min: -5, max: 450 }), { maxLength: 12 });

const cutAll = (len, times) => times.reduce((clips, t) => split(clips, t), initialClips(len));

describe("timeline-logic (properties)", () => {
    it("cutting never changes the total length", () => {
        fc.assert(fc.property(length, cuts, (len, times) => {
            expect(totalLength(cutAll(len, times))).toBe(len);
        }));
    });

    it("clips stay in source order, touching, with no overlap and no empty clip", () => {
        fc.assert(fc.property(length, cuts, (len, times) => {
            const clips = cutAll(len, times);
            expect(clips[0].start).toBe(0);
            expect(clips.at(-1).end).toBe(len);
            clips.forEach((clip, i) => {
                expect(clip.end).toBeGreaterThan(clip.start);
                if (i > 0) expect(clip.start).toBe(clips[i - 1].end);
            });
        }));
    });

    it("clip ids stay unique", () => {
        fc.assert(fc.property(length, cuts, (len, times) => {
            const ids = cutAll(len, times).map((c) => c.id);
            expect(new Set(ids).size).toBe(ids.length);
        }));
    });

    it("a cut outside a clip, or on an edge, returns the same array", () => {
        fc.assert(fc.property(length, fc.integer({ min: -50, max: 0 }), (len, t) => {
            const clips = initialClips(len);
            expect(split(clips, t)).toBe(clips);
            expect(split(clips, len + Math.abs(t))).toBe(clips);
        }));
    });

    it("splitting does not change its input", () => {
        fc.assert(fc.property(length, cuts, fc.integer({ min: 0, max: 400 }), (len, times, t) => {
            const clips = cutAll(len, times);
            const copy = structuredClone(clips);
            split(clips, t);
            expect(clips).toEqual(copy);
        }));
    });

    it("deleting a clip removes exactly its length and closes the gap", () => {
        fc.assert(fc.property(length, cuts, fc.nat(), (len, times, pick) => {
            const clips = cutAll(len, times);
            const victim = clips[pick % clips.length];
            const rest = deleteClip(clips, victim.id);
            expect(totalLength(rest)).toBe(len - (victim.end - victim.start));
            expect(rest.some((c) => c.id === victim.id)).toBe(false);
        }));
    });
});
