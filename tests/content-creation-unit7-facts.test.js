// Unit 7 "Sound": every number in the three lessons is recomputed here from the definitions, and the lessons' own
// answers and worked examples are compared to it. Property tests check the relationships the lessons teach.
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { audioCleanup } from "../src/courses/content-creation/audio-cleanup.js";
import { levelsAndDucking } from "../src/courses/content-creation/levels-and-ducking.js";
import { voiceover } from "../src/courses/content-creation/voiceover.js";
import { lessonChecks } from "../src/lesson-structure.js";

const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));
const check = (lesson, id) => lessonChecks(lesson).find((c) => c.id === id);
const col = (c, i) => c.rows.map((r) => (r[i] && typeof r[i] === "object" ? r[i].answer : r[i]));

// The definitions
const ratio = (db) => 10 ** (db / 20);
const clips = (peak, gain) => peak + gain > 0;
const snr = (voice, noise) => voice - noise;
const wordsThatFit = (seconds, wpm) => (seconds * wpm) / 60;
const secondsFor = (words, wpm) => (words * 60) / wpm;
const distanceChange = (near_, far) => 20 * Math.log10(far / near_);

describe("audio cleanup", () => {
    it("headroom and clipping: new peak = peak + gain, and only a result above 0 clips", () => {
        const c = check(audioCleanup, "headroom-trace");
        const before = col(c, 0).map(Number);
        const after = col(c, 1).map(Number);
        const flag = col(c, 2);
        before.forEach((p, i) => {
            expect(after[i], `row ${i}`).toBe(p + 6);
            expect(flag[i], `row ${i}`).toBe(clips(p, 6) ? "yes" : "no");
        });
        expect(check(audioCleanup, "headroom-fill").answers).toContain(String(0 - -14));
    });

    it("the worked example: -9 dBFS plus 9 dB reaches 0 exactly and does not clip, but 10 dB does", () => {
        expect(-9 + 9).toBe(0);
        expect(clips(-9, 9)).toBe(false);
        expect(clips(-9, 10)).toBe(true);
    });

    it("SNR is voice minus noise, and gain never changes it", () => {
        const c = check(audioCleanup, "snr-trace");
        const v = col(c, 0).map(Number), n = col(c, 1).map(Number), s = col(c, 2).map(Number);
        v.forEach((x, i) => expect(s[i], `row ${i}`).toBe(snr(x, n[i])));
        expect(snr(-12, -42)).toBe(30);
        expect(check(audioCleanup, "snr-gain-fill").answers).toContain(String(snr(-12, -36)));
        fc.assert(fc.property(fc.integer({ min: -90, max: -3 }), fc.integer({ min: -90, max: -3 }), fc.integer({ min: -20, max: 20 }), (voice, noise, gain) => {
            expect(snr(voice + gain, noise + gain)).toBe(snr(voice, noise));
        }));
    });

    it("clipping is exactly 'above 0' for any peak and gain (property)", () => {
        fc.assert(fc.property(fc.integer({ min: -60, max: 0 }), fc.integer({ min: 0, max: 40 }), (peak, gain) => {
            expect(clips(peak, gain)).toBe(peak + gain > 0);
            // headroom is the most gain that does not clip
            const headroom = 0 - peak;
            expect(clips(peak, headroom)).toBe(false);
            expect(clips(peak, headroom + 1)).toBe(true);
        }));
    });

    it("stated quiz arithmetic is right", () => {
        const q = (text) => audioCleanup.quiz.find((x) => x.question.includes(text));
        expect(q("-12 dBFS gets 10 dB").choices[q("-12 dBFS gets 10 dB").answer]).toContain(String(-12 + 10));
        expect(q("-5 dBFS gets 8 dB").choices[q("-5 dBFS gets 8 dB").answer]).toContain(String(-5 + 8));
        expect(q("-48 dBFS").choices[q("-48 dBFS").answer]).toContain(String(snr(-12, -48)));
        expect(q("-9 dBFS. How much headroom").choices[q("-9 dBFS. How much headroom").answer]).toContain(String(0 - -9));
    });
});

describe("levels, balance and ducking", () => {
    it("decibel ratios: the table matches 10^(dB/20) to two decimals", () => {
        const c = check(levelsAndDucking, "db-ratio-trace");
        const db = col(c, 0).map(Number);
        const stated = col(c, 1).map(Number);
        db.forEach((d, i) => expect(Math.round(ratio(d) * 100) / 100, `${d} dB`).toBe(stated[i]));
    });

    it("the rules of thumb hold: 6 dB is about double, 12 dB about a quarter, 20 dB exactly ten times", () => {
        expect(ratio(6)).toBeGreaterThan(1.99);
        expect(ratio(6)).toBeLessThan(2.01);
        expect(ratio(-6)).toBeCloseTo(0.5, 2);
        expect(ratio(-12)).toBeCloseTo(0.25, 2);
        expect(ratio(-20)).toBeCloseTo(0.1, 12);
        expect(ratio(20)).toBeCloseTo(10, 12);
        expect(ratio(-11)).toBeCloseTo(0.28, 2); // 11 dB below the voice, from the worked example
    });

    it("decibel changes add and ratios multiply (property)", () => {
        fc.assert(fc.property(fc.double({ min: -40, max: 40, noNaN: true }), fc.double({ min: -40, max: 40, noNaN: true }), (a, b) => {
            expect(near(ratio(a + b), ratio(a) * ratio(b), 1e-9)).toBe(true);
            expect(near(ratio(-a), 1 / ratio(a), 1e-9)).toBe(true);
        }));
        expect(ratio(0)).toBe(1);
    });

    it("the gap between voice and music is voice minus music, and ducking subtracts the depth", () => {
        const g = check(levelsAndDucking, "gap-trace");
        const v = col(g, 0).map(Number), m = col(g, 1).map(Number), gap = col(g, 2).map(Number);
        v.forEach((x, i) => expect(gap[i], `row ${i}`).toBe(x - m[i]));
        const d = check(levelsAndDucking, "duck-trace");
        const depth = col(d, 0).map(Number), level = col(d, 1).map(Number);
        depth.forEach((x, i) => expect(level[i], `depth ${x}`).toBe(-20 - x));
        expect(check(levelsAndDucking, "duck-fill").answers).toContain(String(-18 - 14));
        expect(-20 - 12).toBe(-32);
        expect(near(ratio(-12), 0.25, 0.01)).toBe(true);
    });

    it("gain needed to reach the loudness target is target minus measured, and a loud file is turned down", () => {
        const c = check(levelsAndDucking, "lufs-trace");
        const measured = col(c, 0).map(Number), gain = col(c, 1).map(Number);
        measured.forEach((m, i) => expect(gain[i], `row ${i}`).toBe(-14 - m));
        expect(gain[gain.length - 1]).toBeLessThan(0);
        fc.assert(fc.property(fc.integer({ min: -40, max: 0 }), (m) => {
            expect(m + (-14 - m)).toBe(-14); // applying the gain lands exactly on the target
        }));
    });

    it("stated quiz arithmetic is right", () => {
        const q = (text) => levelsAndDucking.quiz.find((x) => x.question.includes(text));
        const right = (text) => { const x = q(text); return x.choices[x.answer]; };
        expect(right("-10 dBFS and music at -24")).toContain(String(-10 - -24));
        expect(right("-22 dBFS is ducked by 12")).toContain(String(-22 - 12));
        expect(right("-17 LUFS")).toContain(String(-14 - -17));
        expect(right("+3 dB and then +3 dB")).toContain(String(3 + 3));
    });
});

describe("voiceover", () => {
    it("0.4 seconds a word at 150 wpm, and the words-that-fit table", () => {
        expect(60 / 150).toBeCloseTo(0.4, 12);
        const c = check(voiceover, "wpm-trace");
        const secs = col(c, 0).map(Number), words = col(c, 1).map(Number);
        secs.forEach((s, i) => expect(words[i], `${s} s`).toBe(wordsThatFit(s, 150)));
        expect(wordsThatFit(40, 150)).toBe(100);
        expect(check(voiceover, "wpm-fill").answers).toContain(String(secondsFor(90, 180)));
        expect(wordsThatFit(30, 150)).toBe(75); // the "exactly fills the time" example
    });

    it("words and seconds are inverse of each other (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 600 }), fc.integer({ min: 100, max: 220 }), (secs, wpm) => {
            expect(near(secondsFor(wordsThatFit(secs, wpm), wpm), secs)).toBe(true);
        }));
    });

    it("the level at the microphone falls 20 x log10(distance ratio): 0, -6, -12, -18 dB at 10, 20, 40, 80 cm", () => {
        const levelAt = (cm) => Math.round(-distanceChange(10, cm)) + 0; // "+ 0" turns -0 into 0
        const c = check(voiceover, "dist-trace");
        const d = col(c, 0).map(Number), level = col(c, 1).map(Number);
        d.forEach((cm, i) => expect(level[i], `${cm} cm`).toBe(levelAt(cm)));
        expect(d.map(levelAt)).toEqual([0, -6, -12, -18]);
        // each doubling is the same 6 dB, so three doublings are three times one
        expect(distanceChange(10, 80) / distanceChange(10, 20)).toBeCloseTo(3, 12);
    });

    it("doubling the distance always costs the same, and SNR drops by the same amount (property)", () => {
        fc.assert(fc.property(fc.double({ min: 1, max: 500, noNaN: true }), (d) => {
            expect(distanceChange(d, d * 2)).toBeCloseTo(6.0206, 3);
        }));
        // 10 cm to 40 cm is two doublings (about 12 dB); SNR 36 becomes 24
        expect(Math.round(distanceChange(10, 40))).toBe(12);
        expect(36 - Math.round(distanceChange(10, 40))).toBe(24);
    });

    it("the takes example and the quiz arithmetic are right", () => {
        expect(check(voiceover, "take-fill").answers).toContain(String(90 / 15));
        const q = (text) => voiceover.quiz.find((x) => x.question.includes(text));
        const right = (text) => { const x = q(text); return x.choices[x.answer]; };
        expect(right("60-word script")).toContain(String(secondsFor(60, 120)));
        expect(right("20 seconds at 150")).toContain(String(wordsThatFit(20, 150)));
        expect(right("80 cm than at 10 cm")).toContain(String(Math.round(distanceChange(10, 80))));
    });
});
