import { describe, expect, it } from "vitest";
import { transistorSwitchDetails as lesson } from "../src/courses/intro-electronics/lessons/transistor-switch-details.js";
import { VCE_SAT, loadCurrent, power } from "../src/sim/bjt.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Transistor switch details lesson: every number checked", () => {
    it("the base pull-down current at 0.7 V is 70 microamps", () => {
        expect(Math.round((0.7 / 10000) * 1e6)).toBe(Number(find("pulldown-current").answers[0]));
    });

    it("a PNP with its emitter at 12 V and a 3.3 V base is 8.7 V on, far above 0.7 V", () => {
        const veb = 12 - 3.3;
        expect(veb.toFixed(1)).toBe(find("pnp-vbe").answers[0]);
        expect(veb).toBeGreaterThan(0.7);
        expect((12 - 0.7).toFixed(1)).toBe("11.3");
    });

    it("junction temperatures for the saturated and half-on lamp switch", () => {
        const sat = power(VCE_SAT, loadCurrent(12, 120));
        const half = power(6, (12 - 6) / 120);
        expect(sat).toBeCloseTo(0.0197, 3);
        expect(half).toBeCloseTo(0.3, 9);
        const [r1, r2] = find("temp-trace").rows;
        expect(Number(answerOf(r1[2]))).toBe(Math.round(25 + 0.02 * 200));
        expect(Number(answerOf(r2[2]))).toBe(Math.round(25 + 0.3 * 200));
    });
});
