// "Op-amp lab" lesson: pure logic. The learner picks an inverting or non-inverting amplifier, the feedback resistor Rf and the input
// voltage. Rg (the resistor to the input or to ground) is fixed at 1 kΩ. Numbers come from the lesson's own sim/opamp.js.
import { bandwidth, invertingGain, nonInvertingGain, output } from "../sim/opamp.js";

export const RG = 1000;
export const RAIL = 10.5;
export const GBW_HZ = 1_000_000;
export const MODES = ["Inverting", "Non-inverting"];
export const RF_VALUES = [1000, 4700, 10000, 22000, 47000, 100000];
export const VIN_VALUES = [-1.5, -1, -0.5, 0.5, 1, 1.5, 2];
export const START = { m: 0, f: 0, v: 3, goal: 0 }; // inverting, Rf = 1 kΩ, 0.5 V

export const rf = (s) => RF_VALUES[s.f];
export const vin = (s) => VIN_VALUES[s.v];
export const gain = (s) => (s.m === 0 ? invertingGain(rf(s), RG) : nonInvertingGain(rf(s), RG));
export const out = (s) => output(vin(s), gain(s), RAIL);
export const clipped = (s) => Math.abs(vin(s) * gain(s)) > RAIL;
// Bandwidth is GBW divided by the noise gain 1 + Rf / Rg, which is the gain itself for a non-inverting amplifier.
export const bandwidthHz = (s) => bandwidth(GBW_HZ, 1 + rf(s) / RG);

const near = (a, b) => Math.abs(a - b) < 1e-9;

export const GOALS = [
    { id: "inv10", prompt: "Build an inverting amplifier with a gain of -10.", test: (s) => s.m === 0 && near(gain(s), -10) },
    { id: "non11", prompt: "Build a non-inverting amplifier that turns 0.5 V into 5.5 V.", test: (s) => s.m === 1 && near(vin(s), 0.5) && near(out(s), 5.5) },
    { id: "clip", prompt: "Drive the output into clipping at the rail.", test: (s) => clipped(s) },
    { id: "wide", prompt: "Use a gain of 10 or more (either sign) and keep the bandwidth at 50 kHz or better.", test: (s) => Math.abs(gain(s)) >= 10 && bandwidthHz(s) >= 50000 }
];

export const isDone = (s) => s.goal >= GOALS.length;
export const meets = (s) => GOALS[s.goal].test(s);

const SIZES = { m: MODES.length, f: RF_VALUES.length, v: VIN_VALUES.length };
export function step(state, which, direction) {
    return { ...state, [which]: Math.min(SIZES[which] - 1, Math.max(0, state[which] + direction)) };
}

const hz = (f) => (f >= 1000 ? `${Number((f / 1000).toFixed(1))} kHz` : `${Number(f.toFixed(1))} Hz`);

export function check(state) {
    const goal = GOALS[state.goal];
    if (!goal.test(state)) {
        const g = Number(gain(state).toFixed(2));
        const hints = {
            inv10: `Your gain is ${g}. An inverting amplifier has gain -Rf / Rg, with Rg = 1 kΩ.`,
            non11: `Your output is ${Number(out(state).toFixed(2))} V. A non-inverting amplifier has gain 1 + Rf / Rg, so for 11 you need Rf = 10 kΩ, and the input must be 0.5 V.`,
            clip: `Your output is ${Number(out(state).toFixed(2))} V, still inside the ±10.5 V limit. More gain or a bigger input pushes it past.`,
            wide: `Your gain is ${g} and your bandwidth is ${hz(bandwidthHz(state))}. Bandwidth is 1 MHz divided by (1 + Rf / Rg), so Rf = 10 kΩ leaves about 91 kHz, but 22 kΩ leaves only 43 kHz.`
        };
        return { passed: false, message: hints[goal.id] };
    }
    const messages = {
        inv10: "Yes: -10 kΩ / 1 kΩ = -10. The output is upside down compared with the input.",
        non11: "Yes: 1 + 10 kΩ / 1 kΩ = 11, and 11 x 0.5 V = 5.5 V. The output has the same sign as the input.",
        clip: "Yes: the ideal output would be past the rail, so the output flattens at ±10.5 V. Gain cannot beat the supply.",
        wide: "Yes: bandwidth is 1 MHz divided by (1 + Rf / Rg), which is 11 here, so about 91 kHz. Bigger gains lose speed."
    };
    return { passed: true, message: messages[goal.id] };
}

export const advance = (state) => ({ ...state, goal: state.goal + 1 });

export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    if (meets(state)) return { type: "check" };
    const key = (s) => `${s.m},${s.f},${s.v}`;
    const seen = new Set([key(state)]);
    const queue = [{ s: state, first: null }];
    while (queue.length) {
        const { s, first } = queue.shift();
        for (const which of ["m", "f", "v"]) {
            for (const direction of [1, -1]) {
                const n = step(s, which, direction);
                if (seen.has(key(n))) continue;
                seen.add(key(n));
                const f = first || { type: "press", which, direction };
                if (GOALS[state.goal].test(n)) return f;
                queue.push({ s: n, first: f });
            }
        }
    }
    return { type: "check" };
}

export const hzLabel = hz;
export const ohmLabel = (x) => (x >= 1000 ? `${x / 1000} kΩ` : `${x} Ω`);
