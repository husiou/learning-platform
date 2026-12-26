import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { simulate, hits, missRate } from "../src/sim/cache.js";
import { counterStep, holdMet, maxFrequencyMHz, minClockPeriod, nextJK, nextSR, nextT, registerStep, runFsm, shiftStep } from "../src/sim/sequential.js";

const bit = fc.constantFrom(0, 1);

describe("flip-flop equations (properties)", () => {
    it("JK matches its characteristic table: hold, reset, set, toggle", () => {
        fc.assert(fc.property(bit, (q) => {
            expect(nextJK(0, 0, q)).toBe(q);
            expect(nextJK(0, 1, q)).toBe(0);
            expect(nextJK(1, 0, q)).toBe(1);
            expect(nextJK(1, 1, q)).toBe(q ^ 1);
        }));
    });

    it("T toggles when 1 and holds when 0, and toggling twice is the identity", () => {
        fc.assert(fc.property(bit, (q) => {
            expect(nextT(0, q)).toBe(q);
            expect(nextT(1, nextT(1, q))).toBe(q);
        }));
    });

    it("SR sets, resets and holds", () => {
        fc.assert(fc.property(bit, (q) => {
            expect(nextSR(1, 0, q)).toBe(1);
            expect(nextSR(0, 1, q)).toBe(0);
            expect(nextSR(0, 0, q)).toBe(q);
        }));
    });
});

describe("registers, counters and shifting (properties)", () => {
    it("a counter always stays within its width, and counts one at a time", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 8 }), fc.array(fc.record({ reset: bit, enable: bit }), { maxLength: 60 }), (bits, inputs) => {
            let value = 0;
            for (const input of inputs) {
                const next = counterStep({ value }, input, bits).value;
                expect(next).toBeGreaterThanOrEqual(0);
                expect(next).toBeLessThan(2 ** bits);
                if (input.reset) expect(next).toBe(0);
                else if (!input.enable) expect(next).toBe(value);
                else expect(next).toBe((value + 1) % 2 ** bits);
                value = next;
            }
        }));
    });

    it("a counter that runs 2^n enabled edges is back where it started", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 8 }), fc.nat({ max: 255 }), (bits, start) => {
            let state = { value: start % 2 ** bits };
            for (let i = 0; i < 2 ** bits; i++) state = counterStep(state, {}, bits);
            expect(state.value).toBe(start % 2 ** bits);
        }));
    });

    it("reset beats enable, and a disabled register holds", () => {
        fc.assert(fc.property(fc.nat({ max: 255 }), fc.nat({ max: 255 }), (value, d) => {
            expect(registerStep({ value }, { reset: 1, enable: 1, d }).value).toBe(0);
            expect(registerStep({ value }, { enable: 0, d }).value).toBe(value);
            expect(registerStep({ value }, { enable: 1, d }).value).toBe(d);
        }));
    });

    it("a shift register keeps its length, and a bit reaches the far end after n shifts", () => {
        fc.assert(fc.property(fc.array(bit, { minLength: 1, maxLength: 8 }), bit, (bits, inBit) => {
            expect(shiftStep(bits, inBit)).toHaveLength(bits.length);
            let state = bits;
            for (let i = 0; i < bits.length; i++) state = shiftStep(state, inBit);
            expect(state).toEqual(bits.map(() => inBit));
        }));
    });
});

describe("runFsm (properties)", () => {
    const machine = {
        start: "Locked",
        transitions: { Locked: { coin: "Unlocked" }, Unlocked: { push: "Locked" } },
        outputs: { Locked: 0, Unlocked: 1 }
    };
    const inputs = fc.array(fc.constantFrom("coin", "push"), { maxLength: 30 });

    it("one state and output per input, plus the start", () => {
        fc.assert(fc.property(inputs, (xs) => {
            const { states, outputs } = runFsm(machine, xs);
            expect(states).toHaveLength(xs.length + 1);
            expect(outputs).toHaveLength(xs.length + 1);
        }));
    });

    it("an input with no arrow leaves the state alone", () => {
        fc.assert(fc.property(inputs, (xs) => {
            const { states } = runFsm(machine, xs);
            xs.forEach((x, i) => {
                const row = machine.transitions[states[i]];
                expect(states[i + 1]).toBe(x in row ? row[x] : states[i]);
            });
        }));
    });

    it("running in two halves gives the same answer as running at once", () => {
        fc.assert(fc.property(inputs, fc.nat({ max: 30 }), (xs, cut) => {
            const whole = runFsm(machine, xs).states.at(-1);
            const first = runFsm(machine, xs.slice(0, cut)).states.at(-1);
            const second = runFsm({ ...machine, start: first }, xs.slice(cut)).states.at(-1);
            expect(second).toBe(whole);
        }));
    });

    it("the output always matches the state it is in (Moore)", () => {
        fc.assert(fc.property(inputs, (xs) => {
            const { states, outputs } = runFsm(machine, xs);
            states.forEach((s, i) => expect(outputs[i]).toBe(machine.outputs[s]));
        }));
    });
});

describe("timing (properties)", () => {
    const ns = fc.double({ min: 0.01, max: 50, noNaN: true });

    it("max frequency times the minimum period is always 1000 MHz*ns", () => {
        fc.assert(fc.property(ns, ns, ns, (clkToQ, logic, setup) => {
            const t = { clkToQ, logic, setup };
            expect(maxFrequencyMHz(t) * minClockPeriod(t)).toBeCloseTo(1000, 6);
        }));
    });

    it("more logic delay never raises the maximum frequency", () => {
        fc.assert(fc.property(ns, ns, ns, ns, (clkToQ, logic, setup, extra) => {
            expect(maxFrequencyMHz({ clkToQ, logic: logic + extra, setup })).toBeLessThanOrEqual(maxFrequencyMHz({ clkToQ, logic, setup }));
        }));
    });

    it("whether hold is met does not depend on the clock period at all", () => {
        fc.assert(fc.property(ns, ns, ns, (clkToQMin, logicMin, hold) => {
            expect(holdMet({ clkToQMin, logicMin, hold })).toBe(clkToQMin + logicMin >= hold);
        }));
    });
});

describe("direct-mapped cache (properties)", () => {
    const config = fc.record({ lines: fc.integer({ min: 1, max: 8 }), lineWords: fc.integer({ min: 1, max: 8 }) });
    const addresses = fc.array(fc.nat({ max: 200 }), { minLength: 1, maxLength: 60 });

    it("the first access to any address is a miss", () => {
        fc.assert(fc.property(config, addresses, (c, as) => {
            expect(simulate(c, as)[0].hit).toBe(false);
        }));
    });

    it("touching the same address twice in a row is a hit the second time", () => {
        fc.assert(fc.property(config, addresses, (c, as) => {
            const doubled = as.flatMap((a) => [a, a]);
            const results = simulate(c, doubled);
            for (let i = 1; i < results.length; i += 2) expect(results[i].hit).toBe(true);
        }));
    });

    it("hits plus misses is the number of accesses, and the miss rate is between 0 and 1", () => {
        fc.assert(fc.property(config, addresses, (c, as) => {
            const results = simulate(c, as);
            expect(results).toHaveLength(as.length);
            expect(missRate(results)).toBeGreaterThanOrEqual(0);
            expect(missRate(results)).toBeLessThanOrEqual(1);
            expect(hits(results)).toBeLessThanOrEqual(as.length);
        }));
    });

    it("every access uses the line its block number maps to", () => {
        fc.assert(fc.property(config, addresses, (c, as) => {
            simulate(c, as).forEach((r) => expect(r.line).toBe(Math.floor(r.address / c.lineWords) % c.lines));
        }));
    });

    it("walking forward through memory misses once per block", () => {
        fc.assert(fc.property(config, fc.integer({ min: 1, max: 100 }), (c, n) => {
            const results = simulate(c, Array.from({ length: n }, (_, i) => i));
            expect(results.length - hits(results)).toBe(Math.ceil(n / c.lineWords));
        }));
    });
});
