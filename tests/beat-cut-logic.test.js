import { describe, expect, it } from "vitest";
import { CLOSE, GOALS, ON, beatLength, nextStep, roundTimes, score, summary } from "../src/lessons/beat-cut-logic.js";

const goal = GOALS[0]; // 70 bpm, cuts on the first beat of four bars
const exact = (g) => roundTimes(g).targets;

describe("beat cutting rules", () => {
    it("every goal has increasing targets that sit inside its bars", () => {
        for (const g of GOALS) {
            expect(g.targets.length).toBeGreaterThan(1);
            expect([...g.targets].sort((a, b) => a - b)).toEqual(g.targets);
            expect(new Set(g.targets).size).toBe(g.targets.length);
            expect(g.targets.at(-1)).toBeLessThan(g.bars * 4);
            expect(g.prompt.length).toBeGreaterThan(30);
        }
    });

    it("places beats one beat-length apart, with the first of each bar as a downbeat", () => {
        const { beats, length } = roundTimes(goal);
        expect(length).toBeCloseTo(beatLength(goal.bpm), 10);
        expect(beats[4].time).toBeCloseTo(4 * length, 10);
        expect(beats.filter((b) => b.downbeat).map((b) => b.index)).toEqual([0, 4, 8, 12, 16]);
    });

    it("passes when every cut is on its beat", () => {
        const r = score(exact(goal), goal);
        expect(r.passed).toBe(true);
        expect(r.hits).toBe(goal.targets.length);
        expect(summary(r).headline).toMatch(/All 4 cuts landed/);
    });

    it("still counts a cut just inside the on-the-beat window", () => {
        const cuts = exact(goal).map((t, i) => t + (i % 2 ? ON - 0.01 : -(ON - 0.01)));
        expect(score(cuts, goal).passed).toBe(true);
    });

    it("marks a cut past that window as early or late, and not passed", () => {
        const t = exact(goal);
        const r = score([t[0] - 0.2, t[1] + 0.2, t[2], t[3]], goal);
        expect(r.results.map((x) => x.status)).toEqual(["early", "late", "on", "on"]);
        expect(r.passed).toBe(false);
        expect(r.hits).toBe(2);
    });

    it("marks a target with no cut as missed", () => {
        const r = score(exact(goal).slice(0, 3), goal);
        expect(r.results[3].status).toBe("missed");
        expect(summary(r).notes.join(" ")).toMatch(/1 mark got no cut/);
    });

    it("counts a cut far from every beat as a stray and fails the round", () => {
        const t = exact(goal);
        const r = score([...t, t[0] + beatLength(goal.bpm) * 2], goal);
        expect(r.strays).toHaveLength(1);
        expect(r.passed).toBe(false);
        expect(summary(r).notes.join(" ")).toMatch(/1 extra cut landed between beats/);
    });

    it("does not let two cuts claim the same target", () => {
        const t = exact(goal);
        const r = score([t[0], t[0] + 0.02, t[1], t[2], t[3]], goal);
        expect(r.strays).toHaveLength(1);
        expect(r.passed).toBe(false);
    });

    it("reads the habit: mostly early, mostly late, or even", () => {
        const t = exact(goal);
        expect(score(t.map((x) => x - 0.2), goal).bias).toBe("early");
        expect(score(t.map((x) => x + 0.2), goal).bias).toBe("late");
        expect(score(t.map((x, i) => x + (i % 2 ? 0.08 : -0.08)), goal).bias).toBe("even");
        expect(summary(score(t.map((x) => x - 0.2), goal)).notes.join(" ")).toMatch(/came early/);
        expect(summary(score(t.map((x) => x + 0.2), goal)).notes.join(" ")).toMatch(/came late/);
    });

    it("ignores a cut that is further than CLOSE from the target for matching", () => {
        const t = exact(goal);
        const r = score([t[0] + CLOSE + 0.05, t[1], t[2], t[3]], goal);
        expect(r.results[0].status).toBe("missed");
        expect(r.strays).toHaveLength(1);
    });

    it("the build goal needs the busy bar cut on every beat", () => {
        const build = GOALS[2];
        const t = exact(build);
        expect(score(t, build).passed).toBe(true);
        expect(score(t.filter((_, i) => i !== 4), build).passed).toBe(false);
    });

    it("the coach knows what to say: start, retry with the habit, or done", () => {
        expect(nextStep({ goal: 0, attempts: 0, last: null }).type).toBe("start");
        const t = exact(goal);
        const late = score(t.map((x) => x + 0.2), goal);
        expect(nextStep({ goal: 0, attempts: 1, last: late })).toMatchObject({ type: "retry", bias: "late" });
        expect(nextStep({ goal: GOALS.length, attempts: 0, last: null }).type).toBe("done");
    });
});
