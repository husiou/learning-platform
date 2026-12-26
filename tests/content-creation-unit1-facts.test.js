import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { videoEditingBasics as editing } from "../src/courses/content-creation/video-editing-basics.js";
import { projectsFormatsAndAspectRatios as formats } from "../src/courses/content-creation/projects-formats-and-aspect-ratios.js";
import { importingAndOrganizingFootage as importing } from "../src/courses/content-creation/importing-and-organizing-footage.js";

const find = (lesson, id) => lesson.sections.flatMap((s) => s.blocks).find((b) => b && b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// A tiny timeline: clips back to back from 0 s. Used to work out the ripple-delete numbers independently.
const place = (lengths) => {
    let t = 0;
    return lengths.map((len) => { const clip = { start: t, end: t + len }; t += len; return clip; });
};
const plainDelete = (lengths, i) => place(lengths).filter((_, k) => k !== i);
const rippleDelete = (lengths, i) => place(lengths.filter((_, k) => k !== i));

describe("video editing basics: the numbers", () => {
    it("a split's two pieces add back up", () => {
        fc.assert(fc.property(fc.integer({ min: 2, max: 600 }), fc.integer({ min: 1, max: 599 }), (len, at) => {
            fc.pre(at < len);
            expect(at + (len - at)).toBe(len);
        }));
        expect(12 - 5).toBe(Number(find(editing, "split-lengths").answers[0]));
    });

    it("plain and ripple delete of the middle clip give the traced numbers", () => {
        const lengths = [8, 5, 12];
        const plain = plainDelete(lengths, 1);
        const ripple = rippleDelete(lengths, 1);
        const rows = find(editing, "ripple-trace").rows;
        expect(place(lengths)[2]).toEqual({ start: Number(answerOf(rows[0][0])), end: Number(answerOf(rows[0][1])) });
        expect(plain.at(-1)).toEqual({ start: Number(answerOf(rows[1][0])), end: Number(answerOf(rows[1][1])) });
        expect(plain.at(-1).end).toBe(Number(answerOf(rows[1][2])));
        expect(ripple.at(-1)).toEqual({ start: Number(answerOf(rows[2][0])), end: Number(answerOf(rows[2][1])) });
        expect(ripple.at(-1).end).toBe(Number(answerOf(rows[2][2])));
    });

    it("a ripple delete shortens the video by exactly the removed clip, and a plain delete does not (property)", () => {
        fc.assert(fc.property(fc.array(fc.integer({ min: 1, max: 60 }), { minLength: 2, maxLength: 8 }), fc.nat(), (lengths, k) => {
            const i = k % lengths.length;
            const total = lengths.reduce((a, b) => a + b, 0);
            const rippled = rippleDelete(lengths, i);
            expect(rippled.at(-1).end).toBe(total - lengths[i]);
            const plain = plainDelete(lengths, i);
            // The last clip does not move in a plain delete, unless it was the one removed.
            if (i !== lengths.length - 1) expect(plain.at(-1).end).toBe(total);
        }));
    });

    it("the quiz question about 6, 4 and 10 second clips", () => {
        const q = editing.quiz.find((x) => x.question.includes("6 s, 4 s and 10 s"));
        expect(q.choices[q.answer]).toBe(`${rippleDelete([6, 4, 10], 1).at(-1).end} seconds`);
    });

    it("one frame at 30 fps is about 33 ms, and 3 frames about 100 ms", () => {
        expect(Math.round(1000 / 30)).toBe(Number(find(editing, "frame-ms").answers[0]));
        expect(Math.round(3 * (1000 / 30))).toBe(100);
    });
});

describe("formats lesson: the numbers", () => {
    it("1920 x 1080 and 1080 x 1920 have the same pixel count, 2,073,600", () => {
        expect(1920 * 1080).toBe(1080 * 1920);
        expect(1920 * 1080).toBe(2073600);
    });

    it("4K has exactly 4 times the pixels of 1080p", () => {
        expect((3840 * 2160) / (1920 * 1080)).toBe(4);
        expect(3840 * 2160).toBe(8294400);
    });

    it("1920 x 1080 reduces to 16:9, and a 4:5 frame 1080 wide is 1350 tall", () => {
        const g = gcd(1920, 1080);
        expect(`${1920 / g}:${1080 / g}`).toBe("16:9");
        expect(find(formats, "ratio-of-1080p").answers).toContain("16:9");
        expect((1080 * 5) / 4).toBe(Number(find(formats, "four-five-height").answers[0]));
    });

    it("every reduced ratio is the same shape as the original (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 8000 }), fc.integer({ min: 1, max: 8000 }), (w, h) => {
            const g = gcd(w, h);
            expect((w / g) * h).toBe((h / g) * w);
            expect(gcd(w / g, h / g)).toBe(1);
        }));
    });

    it("slow motion: 3 s at 60 fps is 180 frames, which fill 6 s at 30 fps; a 30 fps clip only has 90", () => {
        const sourceFrames = 3 * 60;
        const playbackSeconds = sourceFrames / 30;
        expect(playbackSeconds).toBe(Number(find(formats, "slowmo-length").answers[0]));
        const thirtyFpsFrames = 3 * 30;
        expect((playbackSeconds * 30) / thirtyFpsFrames).toBe(2); // each frame shown twice
    });

    it("24 fps into 30 fps needs 5 frames for every 4", () => {
        expect(30 / 24).toBe(1.25);
        expect(24 * 1.25).toBe(30);
    });

    it("fit and fill numbers for a 1920 x 1080 clip in a 1080 x 1920 frame", () => {
        const fitScale = 1080 / 1920;
        const fitHeight = 1080 * fitScale;
        expect(fitHeight).toBe(607.5);
        expect(find(formats, "fit-height").answers).toContain(String(Math.round(fitHeight)));
        expect(Math.round(((1920 - fitHeight) / 1920) * 100)).toBe(68);
        expect(1920 - fitHeight).toBe(1312.5);
        const fillWidth = 1920 * (1920 / 1080);
        expect(Math.round(fillWidth)).toBe(3413);
        const visible = 1080 / fillWidth;
        expect(Math.round(visible * 100)).toBe(Number(find(formats, "fill-share").answers[0]));
        // Fit wastes exactly as much of the frame as fill throws away of the picture.
        expect(1 - fitHeight / 1920).toBeCloseTo(1 - visible, 12);
    });

    it("fit and fill waste the same share, for any landscape clip in any frame (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 100, max: 4000 }), fc.integer({ min: 100, max: 4000 }), fc.integer({ min: 100, max: 4000 }), fc.integer({ min: 100, max: 4000 }), (cw, ch, fw, fh) => {
            // Clip wider (relative) than the frame: fit touches the sides, fill touches top and bottom.
            fc.pre(cw / ch > fw / fh);
            const fitHeight = ch * (fw / cw);
            const wasted = 1 - fitHeight / fh;
            const fillWidth = cw * (fh / ch);
            const lost = 1 - fw / fillWidth;
            expect(wasted).toBeCloseTo(lost, 9);
        }));
    });
});

describe("importing lesson: the numbers", () => {
    const sizeMB = (mbit, seconds) => (mbit * seconds) / 8;

    it("file sizes at 100 Mbit/s", () => {
        const rows = find(importing, "size-trace").rows;
        const seconds = [60, 600, 7200];
        rows.forEach((row, i) => {
            expect(Number(answerOf(row[1]))).toBe(seconds[i]);
            expect(Number(answerOf(row[2]))).toBe(sizeMB(100, seconds[i]));
        });
        expect(sizeMB(100, 7200) / 1000).toBe(90);
    });

    it("three copies of 90 GB is 270 GB", () => {
        expect(3 * 90).toBe(Number(find(importing, "copies-size").answers[0]));
    });

    it("a select is out minus in", () => {
        expect(20 - 12).toBe(Number(find(importing, "select-length").answers[0]));
        const q = importing.quiz.find((x) => x.question.includes("in point at 30 s"));
        expect(q.choices[q.answer]).toBe(`${41 - 30} seconds`);
    });

    it("quiz sizes: 60 s at 80 Mbit/s and 30 min at 50 Mbit/s", () => {
        const a = importing.quiz.find((x) => x.question.includes("60 seconds of footage at 80"));
        expect(a.choices[a.answer]).toBe(`${sizeMB(80, 60)} MB`);
        const b = importing.quiz.find((x) => x.question.includes("30 minutes of footage at 50"));
        expect(b.choices[b.answer]).toBe(`${sizeMB(50, 30 * 60).toLocaleString("en-US")} MB`);
    });

    it("year-month-day names sort in time order, and month-first or month-name names do not", () => {
        const dates = [[2026, 3, 9], [2026, 11, 2], [2027, 1, 15]];
        const pad = (n) => String(n).padStart(2, "0");
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const iso = dates.map(([y, m, d]) => `${y}-${pad(m)}-${pad(d)}`);
        const us = dates.map(([y, m, d]) => `${pad(m)}-${pad(d)}-${y}`);
        const named = dates.map(([, m, d]) => `${months[m - 1]}${d}`);
        const sorted = (list) => [...list].sort();
        expect(sorted(iso)).toEqual(iso);
        expect(sorted(us)).not.toEqual(us);
        expect(sorted(named)).not.toEqual(named);
        const q = find(importing, "sort-names");
        expect(q.choices[q.answer]).toBe("2026-03-09_a, 2026-11-02_b, 2027-01-15_c");
    });

    it("zero-padded year-month-day always sorts in calendar order (property)", () => {
        const pad = (n) => String(n).padStart(2, "0");
        fc.assert(fc.property(fc.date({ min: new Date("2000-01-01"), max: new Date("2099-12-31"), noInvalidDate: true }), fc.date({ min: new Date("2000-01-01"), max: new Date("2099-12-31"), noInvalidDate: true }), (a, b) => {
            const name = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
            const byName = name(a) < name(b);
            const day = (d) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
            expect(byName).toBe(day(a) < day(b));
        }));
    });
});
