// "RC lab" lesson: pure logic. The learner picks a resistor and a capacitor and watches a capacitor charge from 0 to 5 V.
import { fractionDone, timeToFraction } from "../sim/rc.js";

export const R_VALUES = [100, 220, 470, 1000, 2200, 4700, 10000]; // ohms
export const C_VALUES = [0.1, 1, 10, 100]; // microfarads
export const WINDOW_MS = 100;
export const START = { r: 3, c: 1, goal: 0 }; // 1 kΩ and 1 µF: tau = 1 ms

export const tauMs = (state) => (R_VALUES[state.r] * C_VALUES[state.c]) / 1000;
export const t90Ms = (state) => timeToFraction(tauMs(state), 0.9);
export const settleMs = (state) => 5 * tauMs(state);

export const GOALS = [
    { id: "tau10", prompt: "Build a circuit with a time constant of exactly 10 ms.", test: (s) => Math.abs(tauMs(s) - 10) < 1e-9 },
    { id: "fast", prompt: "Build a circuit that reaches 90% of 5 V in under 5 ms.", test: (s) => t90Ms(s) < 5 },
    { id: "slow", prompt: "Build a circuit that takes more than 100 ms to settle (five time constants).", test: (s) => settleMs(s) > 100 }
];

export const isDone = (state) => state.goal >= GOALS.length;
export const meets = (state) => GOALS[state.goal].test(state);

export function step(state, which, direction) {
    const list = which === "r" ? R_VALUES : C_VALUES;
    const next = Math.min(list.length - 1, Math.max(0, state[which] + direction));
    return { ...state, [which]: next };
}

export function check(state) {
    if (!meets(state)) {
        const goal = GOALS[state.goal];
        const tau = tauMs(state);
        const hints = {
            tau10: `Your time constant is ${tau} ms. It is R x C, so you want 10 ms.`,
            fast: `Your circuit takes ${t90Ms(state).toFixed(1)} ms to reach 90%. Make R x C smaller.`,
            slow: `Your circuit settles in ${settleMs(state).toFixed(1)} ms. Make R x C bigger.`
        };
        return { passed: false, message: hints[goal.id] };
    }
    const messages = {
        tau10: "Right: 1 kΩ x 10 µF, 10 kΩ x 1 µF and 100 Ω x 100 µF all give 10 ms. Only the product R x C matters.",
        fast: "Yes: a small R x C charges fast. 90% takes 2.3 time constants.",
        slow: "Yes: five time constants is how long the circuit takes to settle."
    };
    return { passed: true, message: messages[GOALS[state.goal].id] };
}

export const advance = (state) => ({ ...state, goal: state.goal + 1 });

// Breadth-first search for the shortest list of button presses that meets the current goal.
export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    if (meets(state)) return { type: "check" };
    const seen = new Set([`${state.r},${state.c}`]);
    const queue = [{ s: state, first: null }];
    while (queue.length) {
        const { s, first } = queue.shift();
        for (const move of [["r", 1], ["r", -1], ["c", 1], ["c", -1]]) {
            const n = step(s, move[0], move[1]);
            const key = `${n.r},${n.c}`;
            if (seen.has(key)) continue;
            seen.add(key);
            const f = first || { type: "press", which: move[0], direction: move[1] };
            if (GOALS[state.goal].test(n)) return f;
            queue.push({ s: n, first: f });
        }
    }
    return { type: "check" };
}

// Points of the charging curve across the plot window, as { t, v } with v in volts.
export function curvePoints(tau, count = 80) {
    const points = [];
    for (let i = 0; i <= count; i++) {
        const t = (i / count) * WINDOW_MS;
        points.push({ t, v: 5 * fractionDone(tau, t) });
    }
    return points;
}

export const label = {
    r: (ohms) => (ohms >= 1000 ? `${ohms / 1000} kΩ` : `${ohms} Ω`),
    c: (uf) => `${uf} µF`
};
