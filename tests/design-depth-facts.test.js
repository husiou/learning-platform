import { describe, expect, it } from "vitest";
import { designAndBuildInIncrements as lesson } from "../src/courses/intro-electronics/lessons/design-and-build-in-increments.js";
import { errorPercent, periodForSpeed } from "../src/sim/project.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("design lesson: the error budget", () => {
    const period = periodForSpeed(2.1, 40); // seconds
    const tick = errorPercent(0.001, period);
    const wheel = (10 / 2100) * 100;
    const crystal = 50 / 1e6 * 100;

    it("the pulse period at 40 km/h is 189 ms, the figure the trace uses", () => {
        expect(Math.round(period * 1000)).toBe(189);
    });

    it("each source, the plain sum, and the root sum of squares", () => {
        const rows = find("error-trace").rows.map((r) => answerOf(r[2]));
        expect(rows[0]).toBe(tick.toFixed(2));
        expect(rows[1]).toBe(wheel.toFixed(2));
        expect(rows[2]).toBe(crystal.toFixed(2));
        const sum = tick + wheel + crystal;
        const rss = Math.sqrt(tick ** 2 + wheel ** 2 + crystal ** 2);
        expect(rows[3]).toBe(sum.toFixed(2));
        expect(rows[4]).toBe(rss.toFixed(2));
        // the lesson's point: the sum just misses 1% while the RSS passes
        expect(sum).toBeGreaterThan(1);
        expect(rss).toBeLessThan(1);
    });

    it("a 0.5 ms tick brings the worst case to about 0.75 percent", () => {
        const finer = errorPercent(0.0005, period);
        expect(finer.toFixed(2)).toBe(find("finer-tick").answers[0]);
        expect(finer + wheel + crystal).toBeLessThan(1);
        expect(finer + wheel + crystal).toBeCloseTo(0.75, 2);
    });

    it("the RSS is never larger than the sum (any positive errors)", () => {
        for (const [a, b, c] of [[1, 2, 3], [0.1, 0.1, 0.1], [5, 0, 0], [0.53, 0.48, 0.005]]) {
            expect(Math.sqrt(a * a + b * b + c * c)).toBeLessThanOrEqual(a + b + c + 1e-12);
        }
    });
});
