import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { cutoff, lowpassGain, reactanceC, reactanceL, resonance } from "../src/sim/ac.js";
import { current, divider, parallel, series, voltage } from "../src/sim/dc.js";
import { fractionDone, response, timeToFraction } from "../src/sim/rc.js";

const r = fc.double({ min: 1, max: 1e6, noNaN: true });
const near = (a, b, rel = 1e-9) => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b), 1e-12);

describe("dc helpers (properties)", () => {
    it("Ohm's law round-trips", () => {
        fc.assert(fc.property(r, r, (v, ohms) => {
            expect(near(voltage(current(v, ohms), ohms), v)).toBe(true);
        }));
    });

    it("parallel is smaller than the smallest branch, series is larger than the largest", () => {
        fc.assert(fc.property(fc.array(r, { minLength: 2, maxLength: 5 }), (rs) => {
            expect(parallel(...rs)).toBeLessThan(Math.min(...rs));
            expect(series(...rs)).toBeGreaterThan(Math.max(...rs));
        }));
    });

    it("parallel of equal resistors is R / n", () => {
        fc.assert(fc.property(r, fc.integer({ min: 2, max: 8 }), (ohms, n) => {
            expect(near(parallel(...Array(n).fill(ohms)), ohms / n)).toBe(true);
        }));
    });

    it("the two halves of a divider add back up to the input", () => {
        fc.assert(fc.property(r, r, r, (vin, r1, r2) => {
            expect(near(divider(vin, r1, r2) + divider(vin, r2, r1), vin)).toBe(true);
        }));
    });

    it("a divider output is never more than the input", () => {
        fc.assert(fc.property(r, r, r, (vin, r1, r2) => {
            const out = divider(vin, r1, r2);
            expect(out).toBeGreaterThan(0);
            expect(out).toBeLessThan(vin);
        }));
    });
});

describe("RC transients (properties)", () => {
    const tau = fc.double({ min: 1e-6, max: 10, noNaN: true });

    it("the response starts at start, and heads to final", () => {
        fc.assert(fc.property(fc.double({ min: -10, max: 10, noNaN: true }), fc.double({ min: -10, max: 10, noNaN: true }), tau, (start, final, t) => {
            // Rounding error scales with the larger of the two values, not with start alone.
            expect(Math.abs(response(start, final, t, 0) - start)).toBeLessThanOrEqual(1e-9 * Math.max(Math.abs(start), Math.abs(final), 1e-12));
            expect(Math.abs(response(start, final, t, 50 * t) - final)).toBeLessThan(1e-9 * 20);
        }));
    });

    it("the fraction done only goes up with time and stays between 0 and 1", () => {
        fc.assert(fc.property(tau, fc.double({ min: 0, max: 20, noNaN: true }), fc.double({ min: 0, max: 20, noNaN: true }), (t0, a, b) => {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            expect(fractionDone(t0, lo * t0)).toBeLessThanOrEqual(fractionDone(t0, hi * t0));
            expect(fractionDone(t0, hi * t0)).toBeGreaterThanOrEqual(0);
            expect(fractionDone(t0, hi * t0)).toBeLessThanOrEqual(1);
        }));
    });

    it("timeToFraction is the inverse of fractionDone", () => {
        fc.assert(fc.property(tau, fc.double({ min: 0.01, max: 0.99, noNaN: true }), (t0, f) => {
            expect(near(fractionDone(t0, timeToFraction(t0, f)), f, 1e-6)).toBe(true);
        }));
    });

    it("after one time constant the circuit is about 63 percent of the way", () => {
        fc.assert(fc.property(tau, (t0) => {
            expect(fractionDone(t0, t0)).toBeCloseTo(1 - Math.exp(-1), 9);
        }));
    });
});

describe("AC helpers (properties)", () => {
    const hz = fc.double({ min: 1, max: 1e6, noNaN: true });
    const farads = fc.double({ min: 1e-9, max: 1e-3, noNaN: true });
    const henries = fc.double({ min: 1e-6, max: 1, noNaN: true });

    it("a low-pass filter passes about 70.7 percent at its cutoff", () => {
        fc.assert(fc.property(r, farads, (ohms, c) => {
            expect(lowpassGain(cutoff(ohms, c), ohms, c)).toBeCloseTo(Math.SQRT1_2, 9);
        }));
    });

    it("a low-pass gain falls as the frequency rises, and never exceeds 1", () => {
        fc.assert(fc.property(r, farads, hz, hz, (ohms, c, a, b) => {
            const [lo, hi] = a < b ? [a, b] : [b, a];
            expect(lowpassGain(hi, ohms, c)).toBeLessThanOrEqual(lowpassGain(lo, ohms, c) + 1e-12);
            expect(lowpassGain(lo, ohms, c)).toBeLessThanOrEqual(1);
        }));
    });

    it("at resonance a coil and a capacitor have equal reactance", () => {
        fc.assert(fc.property(henries, farads, (l, c) => {
            const f = resonance(l, c);
            expect(near(reactanceL(f, l), reactanceC(f, c), 1e-6)).toBe(true);
        }));
    });
});
