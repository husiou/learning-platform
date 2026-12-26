import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { beatsTempoAndMarkers as beats } from "../src/courses/content-creation/beats-tempo-and-markers.js";
import { gettingClipsOnTheBeat as onBeat } from "../src/courses/content-creation/getting-clips-on-the-beat.js";
import { readingAWaveform as wave } from "../src/courses/content-creation/reading-a-waveform.js";

const find = (lesson, id) => lesson.sections.flatMap((s) => s.blocks).find((b) => b && b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const quiz = (lesson, text) => lesson.quiz.find((q) => q.question.includes(text));
const right = (q) => q.choices[q.answer];
const beatSeconds = (bpm) => 60 / bpm;
const near = (a, b) => Math.abs(a - b) < 1e-9;

describe("beats lesson: the numbers", () => {
    it("one beat is 60 / BPM seconds", () => {
        expect(beatSeconds(120)).toBe(0.5);
        expect(beatSeconds(60)).toBe(1);
        expect(beatSeconds(150)).toBe(0.4);
        expect(right(quiz(beats, "150 BPM"))).toBe(`${beatSeconds(150)} seconds`);
        expect(right(quiz(beats, "60 BPM"))).toBe("1 second");
    });

    it("beats in 30 s at 120 BPM, markers in 16 s, bars in 30 s", () => {
        expect(30 * 120 / 60).toBe(Number(find(beats, "beats-in-clip").answers[0]));
        expect(16 / (4 * beatSeconds(120))).toBe(Number(find(beats, "marker-count").answers[0]));
        expect(right(quiz(beats, "30-second song"))).toBe(`${30 / (4 * beatSeconds(120))}`);
        expect(right(quiz(beats, "45 seconds at 80 BPM"))).toBe(`${(45 * 80) / 60}`);
    });

    it("tempo table: beat and bar lengths", () => {
        const rows = find(beats, "tempo-trace").rows;
        for (const r of rows) {
            const bpm = Number(r[0]);
            expect(near(beatSeconds(bpm), Number(answerOf(r[1])))).toBe(true);
            expect(near(4 * beatSeconds(bpm), Number(answerOf(r[2])))).toBe(true);
        }
        expect(right(quiz(beats, "100 BPM"))).toBe(`${4 * beatSeconds(100)} seconds`);
    });

    it("beats per second times seconds equals BPM x seconds / 60 (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 40, max: 220 }), fc.integer({ min: 1, max: 300 }), (bpm, secs) => {
            expect(near((secs / beatSeconds(bpm)), (bpm * secs) / 60)).toBe(true);
        }));
    });
});

describe("clips on the beat: the numbers", () => {
    const fps = 30;
    it("shot lengths in beats", () => {
        expect(2 * beatSeconds(120)).toBe(1);
        expect(Number((3 * beatSeconds(90)).toFixed(2))).toBe(Number(find(onBeat, "shot-seconds").answers[1]));
        expect(right(quiz(onBeat, "4 beats at 120"))).toBe(`${4 * beatSeconds(120)} seconds`);
    });

    it("frames per beat at 30 fps", () => {
        const rows = find(onBeat, "frames-trace").rows;
        for (const r of rows) {
            const bpm = Number(r[0]);
            expect(near(beatSeconds(bpm) * fps, Number(answerOf(r[2])))).toBe(true);
        }
        expect(Number(beatSeconds(128).toFixed(5))).toBe(0.46875);
        expect(right(quiz(onBeat, "100 BPM"))).toBe(`${beatSeconds(100) * fps}`);
    });

    it("rounding down every shot drifts by shots x fraction, and a marker per cut never drifts", () => {
        const exact = beatSeconds(128) * fps;
        expect(exact - 14).toBe(0.0625);
        expect(64 * (exact - 14)).toBe(Number(find(onBeat, "drift-frames").answers[0]));
        expect(right(quiz(onBeat, "16 shots of exactly 14"))).toBe(`${16 * (exact - 14)}`);
        expect(Math.round(1000 / fps / 2)).toBe(17);
        fc.assert(fc.property(fc.integer({ min: 60, max: 200 }), fc.integer({ min: 1, max: 500 }), (bpm, n) => {
            const f = beatSeconds(bpm) * fps;
            for (let k = 1; k <= Math.min(n, 50); k++) {
                // A cut rounded from its own marker is never more than half a frame off.
                expect(Math.abs(Math.round(k * f) - k * f)).toBeLessThanOrEqual(0.5 + 1e-9);
            }
            // Equal rounded-down shots drift by exactly n x (f - floor(f)).
            expect(near(n * f - n * Math.floor(f), n * (f - Math.floor(f)))).toBe(true);
        }));
    });

    it("speed to fit is clip length over available time", () => {
        expect(2.5 / 2 * 100).toBe(Number(find(onBeat, "speed-percent").answers[0]));
        expect(Math.round((4 / 3) * 100)).toBe(133);
    });
});

describe("waveform lesson: the numbers", () => {
    it("frame lag in milliseconds", () => {
        expect(Math.round(2 * 1000 / 30)).toBe(Number(find(wave, "late-ms").answers[0]));
        expect(1000 / 25).toBe(40);
        expect(Math.round(3 * 1000 / 30)).toBe(100);
    });

    it("zoom: seconds per pixel and pixels per frame", () => {
        const rows = find(wave, "zoom-trace").rows;
        for (const r of rows) expect(near(Number(r[0]) / Number(r[1]), Number(answerOf(r[2])))).toBe(true);
        expect(10 / 500).toBe(0.02);
        expect(Math.round(1000 / 30)).toBe(Number(find(wave, "pixel-per-frame").answers[0]));
    });
});
