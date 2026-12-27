// Unit 8 "Finish": every number in the checklist and capstone lessons is recomputed here from the definitions
// and compared with the lessons' own answers. Property tests check the relationships the lessons teach.
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { basicsProject } from "../src/courses/content-creation/basics-project.js";
import { finalChecklist } from "../src/courses/content-creation/final-checklist.js";
import { lessonChecks } from "../src/lesson-structure.js";

const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));
const check = (lesson, id) => lessonChecks(lesson).find((c) => c.id === id);
const col = (c, i) => c.rows.map((r) => (r[i] && typeof r[i] === "object" ? r[i].answer : r[i]));
const right = (lesson, text) => { const q = lesson.quiz.find((x) => x.question.includes(text)); expect(q, text).toBeDefined(); return q.choices[q.answer]; };

// The definitions
const pixels = (w, h) => w * h;
const sizeMB = (mbps, seconds) => (mbps * seconds) / 8;
const beat = (bpm) => 60 / bpm;
const wordsFit = (seconds, wpm) => (seconds * wpm) / 60;
const secondsFor = (words, wpm) => (words * 60) / wpm;
const SAFE = { left: 90, top: 260, right: 990, bottom: 1660 };
const insideSafe = (l, t, r, b) => l >= SAFE.left && t >= SAFE.top && r <= SAFE.right && b <= SAFE.bottom;
const audioOk = (peak, gap) => peak <= 0 && gap >= 6;

describe("final checklist", () => {
    it("the audio audit: passes only when the peak is at or below 0 and the gap is at least 6", () => {
        const c = check(finalChecklist, "audio-audit-trace");
        const peak = col(c, 0).map(Number), gap = col(c, 1).map(Number), result = col(c, 2);
        peak.forEach((p, i) => expect(result[i], `row ${i}`).toBe(audioOk(p, gap[i]) ? "pass" : "fail"));
        fc.assert(fc.property(fc.integer({ min: -30, max: 10 }), fc.integer({ min: 0, max: 30 }), (p, g) => {
            expect(audioOk(p, g)).toBe(p <= 0 && g >= 6);
            if (p > 0) expect(audioOk(p, g)).toBe(false);
        }));
    });

    it("the safe area on a 1080 x 1920 frame is the 900 x 1400 centred box: x 90 to 990, y 260 to 1660", () => {
        expect((1080 - 900) / 2).toBe(SAFE.left);
        expect(1080 - SAFE.left).toBe(SAFE.right);
        expect((1920 - 1400) / 2).toBe(SAFE.top);
        expect(1920 - SAFE.top).toBe(SAFE.bottom);
        expect(SAFE.right - SAFE.left).toBe(900);
        expect(SAFE.bottom - SAFE.top).toBe(1400);
        const c = check(finalChecklist, "safe-audit-trace");
        const [l, t, r, b, ans] = [0, 1, 2, 3, 4].map((i) => col(c, i));
        l.forEach((x, i) => expect(ans[i], `box ${i}`).toBe(insideSafe(Number(x), Number(t[i]), Number(r[i]), Number(b[i])) ? "yes" : "no"));
        expect(check(finalChecklist, "safe-fill").answers).toContain(String(100 + 880));
    });

    it("a box is inside the safe area exactly when all four edges are (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 0, max: 1080 }), fc.integer({ min: 0, max: 1920 }), fc.integer({ min: 0, max: 1080 }), fc.integer({ min: 0, max: 1920 }), (l, t, r, b) => {
            const expected = [l >= 90, t >= 260, r <= 990, b <= 1660].every(Boolean);
            expect(insideSafe(l, t, r, b)).toBe(expected);
        }));
    });

    it("the file audit: 9 Mbps for 45 s is 50.625 MB, over 50, and 8 Mbps fits at 45 MB", () => {
        expect(sizeMB(9, 45)).toBe(50.625);
        expect(sizeMB(9, 45)).toBeGreaterThan(50);
        expect(check(finalChecklist, "size-audit-fill").answers).toContain(String(sizeMB(9, 45)));
        expect(sizeMB(8, 45)).toBeLessThanOrEqual(50);
    });

    it("stated quiz arithmetic is right", () => {
        expect(right(finalChecklist, "left of a 1080-wide")).toContain(String(SAFE.left));
        expect(right(finalChecklist, "bottom of a 1920-tall")).toContain(String(SAFE.bottom));
        expect(right(finalChecklist, "30-second video at 12 Mbps")).toContain(String(sizeMB(12, 30)));
        expect(right(finalChecklist, "60-second video at 10 Mbps")).toContain(String(sizeMB(10, 60)));
        expect(right(finalChecklist, "right edge at 1000 px")).toContain(String(SAFE.right));
        expect(audioOk(2, 12)).toBe(false);
    });
});

describe("capstone plan", () => {
    it("120 BPM: a beat is 0.5 s, a 4-beat cut is 2 s, 15 shots, 60 beats", () => {
        const c = check(basicsProject, "timing-trace");
        const v = col(c, 1).map(Number);
        const cut = beat(120) * 4;
        const shots = 30 / cut;
        expect(beat(120)).toBe(0.5);
        expect(v).toEqual([beat(120), cut, shots, 30 / shots]);
        expect(check(basicsProject, "beats-fill").answers).toContain(String(30 / beat(120)));
        expect(30 / beat(120) / 4).toBe(shots); // 60 beats is 15 groups of 4
    });

    it("the slower option: cutting every 8 beats is 4 s a shot and 7.5 shots", () => {
        expect(beat(120) * 8).toBe(4);
        expect(30 / (beat(120) * 8)).toBe(7.5);
    });

    it("the script: 150 wpm, 30 s holds 75 words, 65 words take 26 s", () => {
        const c = check(basicsProject, "script-trace");
        const words = col(c, 0).map(Number), secs = col(c, 1).map(Number);
        words.forEach((w, i) => expect(secs[i], `${w} words`).toBe(secondsFor(w, 150)));
        expect(wordsFit(30, 150)).toBe(75);
        expect(30 - secondsFor(65, 150)).toBe(4); // breathing room
    });

    it("the sound plan: gap 11 dB, headroom 9 dB, ducked music at -32 dBFS", () => {
        const c = check(basicsProject, "sound-trace");
        const v = col(c, 1).map(Number);
        expect(v).toEqual([-9, -20, -9 - -20, -20 - 12]);
        expect(0 - -9).toBe(9);
        expect(check(basicsProject, "headroom-choice").choices[check(basicsProject, "headroom-choice").answer]).toBe("9 dB");
    });

    it("the file: 30 s at 8 Mbps is 30 MB, audio adds 1.44 MB, 31.44 MB total, under 50", () => {
        const total = sizeMB(8, 30) + sizeMB(0.384, 30);
        expect(near(total, 31.44)).toBe(true);
        expect(check(basicsProject, "file-fill").answers).toContain("31.44");
        expect(total).toBeLessThan(50);
        expect(check(basicsProject, "frame-fill").answers).toContain(String(pixels(1080, 1920)));
    });

    it("the whole plan passes its own checklist: audio ok, 1080 x 1920, under the limit", () => {
        expect(audioOk(-9, -9 - -20)).toBe(true);
        expect(pixels(1080, 1920)).toBe(2073600);
        expect(sizeMB(8, 30) + sizeMB(0.384, 30)).toBeLessThan(50);
    });

    it("beats, cuts and shots stay consistent for any whole tempo that divides the video (property)", () => {
        fc.assert(fc.property(fc.constantFrom(60, 90, 100, 120, 150), fc.integer({ min: 1, max: 8 }), (bpm, beatsPerCut) => {
            const cut = beat(bpm) * beatsPerCut;
            const shots = 30 / cut;
            expect(near(shots * cut, 30)).toBe(true);
            expect(near(30 / shots, cut)).toBe(true);
        }));
    });

    it("stated quiz arithmetic is right", () => {
        expect(right(basicsProject, "one beat at 120 BPM")).toContain(String(beat(120)));
        expect(right(basicsProject, "How many 2-second shots")).toContain(String(30 / 2));
        expect(right(basicsProject, "65 words take")).toContain(String(secondsFor(65, 150)));
        expect(right(basicsProject, "ducked by 12")).toContain(String(-20 - 12));
        expect(right(basicsProject, "video-only size")).toContain(String(sizeMB(8, 30)));
    });
});
