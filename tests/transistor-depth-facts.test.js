import { describe, expect, it } from "vitest";
import { transistorSwitches as lesson } from "../src/courses/intro-electronics/lessons/transistor-switches.js";
import { VCE_SAT, loadCurrent, power } from "../src/sim/bjt.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("transistor lesson: the added numbers", () => {
    it("the base pull-down current at 0.7 V is 70 microamps", () => {
        expect(Math.round((0.7 / 10000) * 1e6)).toBe(Number(find("pulldown-current").answers[0]));
    });

    it("a PNP with its emitter at 12 V and a 3.3 V base is 8.7 V on, far above 0.7 V", () => {
        const veb = 12 - 3.3;
        expect(veb.toFixed(1)).toBe(find("pnp-vbe").answers[0]);
        expect(veb).toBeGreaterThan(0.7);
        expect((12 - 0.7).toFixed(1)).toBe("11.3"); // base voltage needed to switch it off
    });

    it("junction temperatures for the saturated and half-on lamp switch", () => {
        const ic = loadCurrent(12, 120);
        const sat = power(VCE_SAT, ic);
        const half = power(6, (12 - 6) / 120);
        expect(sat).toBeCloseTo(0.0197, 3); // the lesson's earlier figure: about 20 mW
        expect(half).toBeCloseTo(0.3, 9); // 300 mW
        const [r1, r2] = find("temp-trace").rows;
        expect(Number(answerOf(r1[2]))).toBe(Math.round(25 + 0.02 * 200));
        expect(Number(answerOf(r2[2]))).toBe(Math.round(25 + 0.3 * 200));
        expect(25 + 0.3 * 200).toBeLessThan(150); // still inside the maximum junction temperature
    });
});
