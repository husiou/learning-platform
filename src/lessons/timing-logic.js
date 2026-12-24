// "Timing budget" lesson: pure logic. The learner hunts for the fastest clock that still meets
// setup for two designs, then fixes a hold violation (which no clock period can fix).
import { holdMet, minClockPeriod } from "../sim/sequential.js";

export const DESIGNS = [
    { id: "a", kind: "setup", name: "Design A", clkToQ: 1, logic: 7, setup: 1 },
    { id: "b", kind: "setup", name: "Design B", clkToQ: 2, logic: 9, setup: 1 },
    { id: "c", kind: "hold", name: "Design C", clkToQMin: 1, logicMin: 0, hold: 3 }
];

export const GOALS = [
    { prompt: "Design A: find the shortest clock period that still meets setup. Move the period until the slack is exactly 0 and the status says it passes." },
    { prompt: "Design B: do the same. Predict the answer from clk-to-q + logic + setup first, then see if the lab agrees." },
    { prompt: "Design C: this flip-flop pair fails its hold check. Try changing the clock period, and see that it does nothing. Then add delay to the fast path until hold is met." }
];

export const MIN_PERIOD = 1;
export const MAX_PERIOD = 20;
export const START = { goal: 0, period: 14, delay: 0, touchedPeriod: false };

export const design = (state) => DESIGNS[state.goal];
export const isDone = (state) => state.goal >= GOALS.length;

export function tMin(d) {
    return minClockPeriod({ clkToQ: d.clkToQ, logic: d.logic, setup: d.setup });
}

export function slack(state) {
    return state.period - tMin(design(state));
}

export function holdOk(state) {
    const d = design(state);
    return holdMet({ clkToQMin: d.clkToQMin, logicMin: d.logicMin + state.delay, hold: d.hold });
}

export function stepPeriod(state, by) {
    const period = Math.min(MAX_PERIOD, Math.max(MIN_PERIOD, state.period + by));
    return { ...state, period, touchedPeriod: true };
}

export function stepDelay(state, by) {
    return { ...state, delay: Math.max(0, state.delay + by) };
}

export function met(state) {
    const d = design(state);
    return d.kind === "setup" ? slack(state) === 0 : holdOk(state) && state.touchedPeriod;
}

export function check(state) {
    if (met(state)) {
        return { passed: true, message: "That is right." };
    }
    const d = design(state);
    if (d.kind === "setup") {
        const s = slack(state);
        return { passed: false, message: s < 0 ? "That period is too short: the data would not arrive a setup time before the next edge. Make it longer." : `It passes, but not by the smallest margin: ${s} ns of slack is wasted. Can you go faster?` };
    }
    if (!state.touchedPeriod) {
        return { passed: false, message: "First try changing the clock period and watch the hold status." };
    }
    return { passed: false, message: "Hold is still not met. The fastest change must be later than the hold time after the edge. Add delay to the fast path." };
}

export function advance(state) {
    return { ...START, goal: state.goal + 1 };
}

export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    const d = design(state);
    if (d.kind === "setup") {
        const s = slack(state);
        if (s > 0) return { type: "period", by: -1 };
        if (s < 0) return { type: "period", by: 1 };
        return { type: "check" };
    }
    if (!state.touchedPeriod) {
        return { type: "period", by: -1 };
    }
    const need = Math.max(0, d.hold - (d.clkToQMin + d.logicMin));
    if (state.delay < need) return { type: "delay", by: 1 };
    if (state.delay > need) return { type: "delay", by: -1 };
    return { type: "check" };
}
