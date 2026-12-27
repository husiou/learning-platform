import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { config as cut } from "../src/lessons/video-cut-logic.js";
import * as t from "../src/lessons/timeline-logic.js";

const L = 200;
// Two kept pieces of the source with a hole between them, like an edit after deleting the flub.
const edit = () => [{ id: 1, start: 30, end: 130 }, { id: 2, start: 150, end: 200 }];

describe("trimBounds", () => {
    it("lets an edge move only through footage no other clip uses", () => {
        expect(t.trimBounds(edit(), 1, L)).toEqual({ min: 0, max: 150 });
        expect(t.trimBounds(edit(), 2, L)).toEqual({ min: 130, max: 200 });
        expect(t.trimBounds(t.initialClips(L), 1, L)).toEqual({ min: 0, max: L });
    });
});

describe("trim", () => {
    it("trims the start of the first clip, as you would to cut the dead air", () => {
        const clips = t.trim(t.initialClips(L), 1, "start", 30, L);
        expect(clips).toEqual([{ id: 1, start: 30, end: 200 }]);
        expect(t.totalLength(clips)).toBe(170);
    });

    it("trimming the end pulls the later clips up (ripple)", () => {
        const clips = t.trim(edit(), 1, "end", 100, L);
        expect(clips[0]).toEqual({ id: 1, start: 30, end: 100 });
        expect(t.layout(clips)[1].from).toBe(70);
    });

    it("can win footage back, but never past another clip's footage", () => {
        const back = t.trim(edit(), 1, "end", 140, L); // 130 -> 140: free footage
        expect(back[0].end).toBe(140);
        expect(t.trim(edit(), 1, "end", 180, L)[0].end).toBe(150); // blocked by clip 2 starting at 150
        expect(t.trim(edit(), 2, "start", 100, L)[1].start).toBe(130); // blocked by clip 1 ending at 130
    });

    it("never makes a clip shorter than one tenth, and never leaves the source", () => {
        expect(t.trim(edit(), 1, "end", 0, L)[0].end).toBe(31);
        expect(t.trim(edit(), 2, "start", 999, L)[1].start).toBe(199);
        expect(t.trim(t.initialClips(L), 1, "start", -50, L)[0].start).toBe(0);
        expect(t.trim(t.initialClips(L), 1, "end", 999, L)[0].end).toBe(L);
    });

    it("returns the same array when nothing changes, and for an unknown clip", () => {
        const clips = edit();
        expect(t.trim(clips, 1, "start", 30, L)).toBe(clips);
        expect(t.trim(clips, 99, "end", 10, L)).toBe(clips);
    });

    it("trimming alone can solve the cut lesson: dead air trimmed off, split at the flub, then drag the right piece's start past it", () => {
        let clips = t.trim(t.initialClips(L), 1, "start", 30, L); // dead air off the front
        clips = t.split(clips, 100); // timeline 10.0 s is source 13.0 s, where the flub starts
        expect(t.check(clips, cut).passed).toBe(false); // the flub is still in
        const right = clips.find((c) => c.start === 130);
        clips = t.trim(clips, right.id, "start", 150, L); // drag its start edge to the end of the flub
        expect(t.check(clips, cut).passed).toBe(true);
        expect(t.totalLength(clips)).toBe(100 + 50); // highlight 1 plus intro (30..130), then highlight 2 (150..200)
    });

    it("trimming into a highlight is caught by the lesson's check", () => {
        const clips = t.trim(t.trim(t.initialClips(L), 1, "start", 30, L), 1, "end", 190, L); // cuts 1 second off highlight 2
        expect(t.check(clips, cut).passed).toBe(false);
    });

    it("keeps every clip valid, inside the source and non-overlapping, after any sequence of trims (property)", () => {
        const move = fc.record({ edge: fc.constantFrom("start", "end"), at: fc.integer({ min: -20, max: 230 }), pick: fc.integer({ min: 0, max: 3 }) });
        fc.assert(fc.property(fc.array(move, { maxLength: 25 }), (moves) => {
            let clips = t.split(t.split(t.initialClips(L), 60), 120);
            for (const m of moves) {
                const id = clips[m.pick % clips.length].id;
                clips = t.trim(clips, id, m.edge, m.at, L);
                for (const c of clips) {
                    expect(c.start).toBeGreaterThanOrEqual(0);
                    expect(c.end).toBeLessThanOrEqual(L);
                    expect(c.end - c.start).toBeGreaterThanOrEqual(t.MIN_CLIP);
                }
                const sorted = [...clips].sort((a, b) => a.start - b.start);
                for (let i = 1; i < sorted.length; i++) expect(sorted[i].start).toBeGreaterThanOrEqual(sorted[i - 1].end);
            }
        }));
    });
});

describe("snapTo", () => {
    it("jumps to the nearest target within tolerance, otherwise stays", () => {
        expect(t.snapTo(98, [100, 130])).toBe(100);
        expect(t.snapTo(104, [100, 105])).toBe(105);
        expect(t.snapTo(110, [100, 130])).toBe(110);
        expect(t.snapTo(50, [])).toBe(50);
    });

    it("never moves a value by more than the tolerance (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 200 }), fc.array(fc.integer({ min: 0, max: 200 }), { maxLength: 6 }), (v, targets) => {
            expect(Math.abs(t.snapTo(v, targets) - v)).toBeLessThanOrEqual(t.SNAP);
        }));
    });
});
