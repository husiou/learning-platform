// "Divider lab" lesson: pure logic. A 10 V source feeds R1 = 1 kΩ, then R2 to ground, and the learner picks R2 and a load across R2.
// The numbers use the lesson's own sim/dc.js helpers.
import { divider, parallel, power } from "../sim/dc.js";

export const VIN = 10;
export const R1 = 1000;
export const R2_VALUES = [220, 470, 1000, 2000, 4700, 10000];
export const LOADS = [Infinity, 100000, 22000, 10000, 4700, 2000, 1000, 500, 220]; // Infinity means no load connected
export const START = { r: 1, l: 0, goal: 0 }; // R2 = 470 Ω, no load

export const r2 = (s) => R2_VALUES[s.r];
export const load = (s) => LOADS[s.l];
export const connected = (s) => Number.isFinite(load(s));
const lower = (s) => (connected(s) ? parallel(r2(s), load(s)) : r2(s));
export const unloadedVolts = (s) => divider(VIN, R1, r2(s));
export const outVolts = (s) => divider(VIN, R1, lower(s));
export const sagPercent = (s) => (1 - outVolts(s) / unloadedVolts(s)) * 100;
export const sourceAmps = (s) => VIN / (R1 + lower(s));
export const sourceWatts = (s) => power(VIN, sourceAmps(s));

const near = (a, b) => Math.abs(a - b) < 1e-9;

export const GOALS = [
    { id: "five", prompt: "Make the unloaded output exactly 5 V.", test: (s) => !connected(s) && near(outVolts(s), 5) },
    { id: "light", prompt: "Connect a load, but keep the output within 5% of its unloaded value.", test: (s) => connected(s) && sagPercent(s) < 5 },
    { id: "heavy", prompt: "Connect the 2 kΩ load and still keep the output at 4.5 V or more.", test: (s) => load(s) === 2000 && outVolts(s) >= 4.5 },
    { id: "half", prompt: "Pull the 5 V output down to exactly half, 2.5 V, with a load.", test: (s) => connected(s) && near(outVolts(s), 2.5) }
];

export const isDone = (s) => s.goal >= GOALS.length;
export const meets = (s) => GOALS[s.goal].test(s);

export function step(state, which, direction) {
    const list = which === "r" ? R2_VALUES : LOADS;
    return { ...state, [which]: Math.min(list.length - 1, Math.max(0, state[which] + direction)) };
}

const v = (x) => `${Number(x.toFixed(2))} V`;

export function check(state) {
    const goal = GOALS[state.goal];
    if (!goal.test(state)) {
        const hints = {
            five: connected(state) ? "Take the load off first: the goal is the unloaded output." : `Unloaded you get ${v(outVolts(state))}. The output is 5 V when R2 equals R1.`,
            light: connected(state) ? `The output sags by ${Number(sagPercent(state).toFixed(1))}%. A lighter load (a bigger resistance) sags less.` : "No load is connected yet. Connect one, then make it a big resistance.",
            heavy: load(state) !== 2000 ? "Select the 2 kΩ load first." : `With that load you get ${v(outVolts(state))}. Try a bigger R2, so the load takes a smaller share.`,
            half: !connected(state) ? "Connect a load first." : `You have ${v(outVolts(state))}. For half of 5 V the load and R2 in parallel must equal R1 / 3.`
        };
        return { passed: false, message: hints[goal.id] };
    }
    const messages = {
        five: "Yes: with R2 equal to R1 the source splits evenly, 5 V each.",
        light: "Yes: the load in parallel with R2 is only a small change when the load is at least ten times R2.",
        heavy: "Yes: with a bigger R2 the load pulls on the output less, because R2 and the load share the current and the load is no longer the weak path.",
        half: "Yes: a 500 Ω load in parallel with 1 kΩ is 333 Ω, which is a third of R1, so the output is 10 x 333 / 1333 = 2.5 V."
    };
    return { passed: true, message: messages[goal.id] };
}

export const advance = (state) => ({ ...state, goal: state.goal + 1 });

export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    if (meets(state)) return { type: "check" };
    const key = (s) => `${s.r},${s.l}`;
    const seen = new Set([key(state)]);
    const queue = [{ s: state, first: null }];
    while (queue.length) {
        const { s, first } = queue.shift();
        for (const which of ["r", "l"]) {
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

export const ohms = (x) => (!Number.isFinite(x) ? "no load" : x >= 1000 ? `${x / 1000} kΩ` : `${x} Ω`);
