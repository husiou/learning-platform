import { describe, expect, it } from "vitest";
import {
    counterStep, dLatch, holdMet, idealRisingEdgeQ, maxFrequencyMHz, minClockPeriod, nextJK, nextSR, nextT,
    registerStep, runDFlipFlop, runFsm, shiftStep, srLatch
} from "../src/sim/sequential.js";

describe("SR latch", () => {
    it("sets, resets and holds, from either stored value", () => {
        for (const q of [0, 1]) {
            const start = { q, qn: 1 - q };
            expect(srLatch(1, 0, start.q, start.qn)).toMatchObject({ q: 1, qn: 0, stable: true });
            expect(srLatch(0, 1, start.q, start.qn)).toMatchObject({ q: 0, qn: 1, stable: true });
            expect(srLatch(0, 0, start.q, start.qn)).toMatchObject({ q, qn: 1 - q, stable: true });
        }
    });
    it("S = R = 1 forces both outputs to 0", () => {
        expect(srLatch(1, 1, 0, 1)).toMatchObject({ q: 0, qn: 0, stable: true });
    });
    it("releasing S and R together from the forbidden state never settles (zero-delay model)", () => {
        expect(srLatch(0, 0, 0, 0).stable).toBe(false);
    });
    it("releasing one input first lands in a definite state", () => {
        expect(srLatch(1, 0, 0, 0)).toMatchObject({ q: 1, qn: 0, stable: true }); // R released first: set wins
        expect(srLatch(0, 1, 0, 0)).toMatchObject({ q: 0, qn: 1, stable: true });
    });
});

describe("D latch", () => {
    it("follows D while enabled and holds while not", () => {
        expect(dLatch(1, 1, 0)).toBe(1);
        expect(dLatch(1, 0, 1)).toBe(0);
        expect(dLatch(0, 1, 0)).toBe(0);
        expect(dLatch(0, 0, 1)).toBe(1);
    });
});

describe("D flip-flop (master-slave)", () => {
    const clock = [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0];
    it("matches the ideal rising-edge behavior for random inputs", () => {
        let seed = 7;
        const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
        for (let trial = 0; trial < 200; trial++) {
            // data changes only while the clock is low or high, but never at the same instant as the edge
            const d = clock.map(() => (rnd() < 0.5 ? 0 : 1));
            // Keep D steady across each rising edge (setup and hold): copy the value from one step before the edge.
            for (let t = 1; t < clock.length; t++) {
                if (clock[t - 1] === 0 && clock[t] === 1) {
                    d[t] = d[t - 1];
                }
            }
            expect(runDFlipFlop(clock, d)).toEqual(idealRisingEdgeQ(clock, d));
        }
    });
    it("Q changes only at a rising edge", () => {
        const d = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0];
        const q = runDFlipFlop(clock, d);
        for (let t = 1; t < q.length; t++) {
            if (q[t] !== q[t - 1]) {
                expect(clock[t - 1] === 0 && clock[t] === 1, `Q changed at step ${t}`).toBe(true);
            }
        }
    });
    it("ignores D changes between edges", () => {
        expect(runDFlipFlop([0, 0, 1, 1, 0, 0], [1, 1, 1, 1, 0, 0])).toEqual([0, 0, 1, 1, 1, 1]);
        expect(runDFlipFlop([0, 1, 1, 1, 1, 1], [1, 1, 0, 1, 0, 1])).toEqual([0, 1, 1, 1, 1, 1]);
    });
});

describe("other flip-flops", () => {
    it("T toggles when T = 1 and holds when T = 0", () => {
        expect(nextT(1, 0)).toBe(1);
        expect(nextT(1, 1)).toBe(0);
        expect(nextT(0, 1)).toBe(1);
        expect(nextT(0, 0)).toBe(0);
    });
    it("JK: hold, reset, set, toggle", () => {
        for (const q of [0, 1]) {
            expect(nextJK(0, 0, q)).toBe(q);
            expect(nextJK(0, 1, q)).toBe(0);
            expect(nextJK(1, 0, q)).toBe(1);
            expect(nextJK(1, 1, q)).toBe(1 - q);
        }
    });
    it("a D flip-flop can be built from JK (J = D, K = D') and T from JK (J = K = T)", () => {
        for (const d of [0, 1]) for (const q of [0, 1]) {
            expect(nextJK(d, 1 - d, q)).toBe(d);
        }
        for (const t of [0, 1]) for (const q of [0, 1]) {
            expect(nextJK(t, t, q)).toBe(nextT(t, q));
        }
    });
    it("SR sets, resets and holds", () => {
        expect(nextSR(1, 0, 0)).toBe(1);
        expect(nextSR(0, 1, 1)).toBe(0);
        expect(nextSR(0, 0, 1)).toBe(1);
    });
});

describe("registers, counters and shift registers", () => {
    it("a register holds without enable, loads with it, and reset wins", () => {
        expect(registerStep({ value: 5 }, { enable: 0, d: 9 }).value).toBe(5);
        expect(registerStep({ value: 5 }, { enable: 1, d: 9 }).value).toBe(9);
        expect(registerStep({ value: 5 }, { reset: 1, enable: 1, d: 9 }).value).toBe(0);
    });
    it("a 2-bit counter counts 0 1 2 3 0 and rolls over", () => {
        let state = { value: 0 };
        const seen = [0];
        for (let i = 0; i < 6; i++) {
            state = counterStep(state, {}, 2);
            seen.push(state.value);
        }
        expect(seen).toEqual([0, 1, 2, 3, 0, 1, 2]);
    });
    it("a counter holds when disabled and resets to 0", () => {
        expect(counterStep({ value: 2 }, { enable: 0 }, 2).value).toBe(2);
        expect(counterStep({ value: 2 }, { reset: 1 }, 2).value).toBe(0);
    });
    it("an n-bit counter has 2^n states", () => {
        for (const bits of [1, 2, 3, 4]) {
            let state = { value: 0 };
            const seen = new Set([0]);
            for (let i = 0; i < 2 ** bits + 3; i++) {
                state = counterStep(state, {}, bits);
                seen.add(state.value);
            }
            expect(seen.size).toBe(2 ** bits);
        }
    });
    it("a shift register moves bits one place per edge", () => {
        let bits = [0, 0, 0, 0];
        const history = [];
        for (const input of [1, 0, 1, 1]) {
            bits = shiftStep(bits, input);
            history.push(bits.join(""));
        }
        expect(history).toEqual(["1000", "0100", "1010", "1101"]);
    });
});

describe("finite-state machine", () => {
    // A turnstile: it starts locked. A coin unlocks it, and a push locks it again.
    const turnstile = {
        start: "Locked",
        transitions: { Locked: { coin: "Unlocked", push: "Locked" }, Unlocked: { coin: "Unlocked", push: "Locked" } },
        outputs: { Locked: 0, Unlocked: 1 }
    };
    it("follows its transitions", () => {
        expect(runFsm(turnstile, ["push", "coin", "coin", "push"]).states).toEqual(["Locked", "Locked", "Unlocked", "Unlocked", "Locked"]);
    });
    it("reports the output of each state", () => {
        expect(runFsm(turnstile, ["coin", "push"]).outputs).toEqual([0, 1, 0]);
    });
    it("stays put on an input it has no transition for", () => {
        expect(runFsm(turnstile, ["kick"]).states).toEqual(["Locked", "Locked"]);
    });
});

describe("timing", () => {
    it("minimum clock period is clock-to-Q plus logic delay plus setup", () => {
        expect(minClockPeriod({ clkToQ: 1, logic: 3, setup: 0.5 })).toBe(4.5);
    });
    it("converts a period in ns to a frequency in MHz", () => {
        expect(maxFrequencyMHz({ clkToQ: 1, logic: 3, setup: 1 })).toBe(200);
        expect(maxFrequencyMHz({ clkToQ: 2, logic: 6, setup: 2 })).toBe(100);
    });
    it("a shorter logic path means a higher maximum frequency", () => {
        expect(maxFrequencyMHz({ clkToQ: 1, logic: 2, setup: 1 })).toBeGreaterThan(maxFrequencyMHz({ clkToQ: 1, logic: 5, setup: 1 }));
    });
    it("hold is met when the fastest new data arrives after the hold time", () => {
        expect(holdMet({ clkToQMin: 0.5, logicMin: 0.2, hold: 0.4 })).toBe(true);
        expect(holdMet({ clkToQMin: 0.2, logicMin: 0.1, hold: 0.4 })).toBe(false);
    });
});
