import { describe, expect, it } from "vitest";
import { BUDGET, CANONICAL, PARTS, SLOTS, START, check, draw, neededWatts, nextStep, totalPrice } from "../src/lessons/pc-logic.js";

function allBuilds() {
    let builds = [{}];
    for (const slot of SLOTS) {
        builds = builds.flatMap((b) => PARTS[slot].map((p) => ({ ...b, [slot]: p.id })));
    }
    return builds;
}

describe("build a PC", () => {
    it("starts broken in several ways", () => {
        const result = check(START);
        expect(result.passed).toBe(false);
        expect(result.failed).toEqual(expect.arrayContaining(["socket", "ramsize", "storage", "gpu"]));
    });

    it("the planned build passes and is within budget", () => {
        expect(check(CANONICAL).passed).toBe(true);
        expect(totalPrice(CANONICAL)).toBeLessThanOrEqual(BUDGET);
    });

    it("explains a socket mismatch and a weak power supply", () => {
        expect(check({ ...CANONICAL, cpu: "cpuB" }).messages.join(" ")).toMatch(/sockets/);
        const weak = check({ ...CANONICAL, gpu: "high" });
        expect(weak.failed).toContain("psu");
        expect(weak.messages.join(" ")).toMatch(/30% spare/);
    });

    it("lets a strong build pass too: a high-end card with a big enough power supply", () => {
        const build = { ...CANONICAL, gpu: "high", psu: "psu650" };
        expect(draw(build)).toBe(435);
        expect(neededWatts(build)).toBe(566);
        expect(check(build).passed).toBe(true);
    });

    it("fails a build that is over budget", () => {
        const build = { cpu: "cpuB", board: "boardB", ram: "ram16d5", storage: "ssd1t", gpu: "high", psu: "psu850" };
        expect(check(build).failed).toContain("budget");
    });

    it("lets the coach lead EVERY possible build to a pass", () => {
        const builds = allBuilds();
        expect(builds).toHaveLength(2 * 2 * 3 * 3 * 3 * 3);
        for (const start of builds) {
            let build = start;
            let steps = 0;
            while (!check(build).passed) {
                const step = nextStep(build);
                expect(step.type, JSON.stringify(start)).toBe("set");
                build = { ...build, [step.slot]: step.id };
                steps += 1;
                expect(steps, JSON.stringify(start)).toBeLessThanOrEqual(10);
            }
        }
    });

    it("tells a passing build to check", () => {
        expect(nextStep(CANONICAL)).toEqual({ type: "check" });
    });
});
