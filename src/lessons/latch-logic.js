// "Latch lab" lesson: pure logic. The learner drives an SR latch (from the simulator) through
// set, hold, reset, hold, the forbidden state, and then releasing S and R at the same moment.
import { srLatch } from "../sim/sequential.js";

export const GOALS = [
    { id: "set", inputs: [1, 0], prompt: "Set the latch: make Q equal 1." },
    { id: "hold1", inputs: [0, 0], prompt: "Now make the latch remember. Turn S and R off and check that Q is still 1." },
    { id: "reset", inputs: [0, 1], prompt: "Reset the latch: make Q equal 0." },
    { id: "hold0", inputs: [0, 0], prompt: "Remember again. Turn S and R off and check that Q is still 0." },
    { id: "forbidden", inputs: [1, 1], prompt: "Turn both S and R on. What happens to Q and Q'?" },
    { id: "release", inputs: [1, 1], prompt: "Now press \"Release both at once\" and read what the simulator says." }
];

export const START = { s: 0, r: 0, q: 0, qn: 1, stable: true, goal: 0 };

// Flip S (which = "s") or R (which = "r") and let the latch settle.
export function toggle(state, which) {
    const next = { ...state, [which]: 1 - state[which] };
    const result = srLatch(next.s, next.r, state.q, state.qn);
    return { ...next, q: result.q, qn: result.qn, stable: result.stable };
}

// Take both S and R from 1 to 0 in the same instant.
export function releaseBoth(state) {
    const result = srLatch(0, 0, state.q, state.qn);
    // A zero-delay model never settles here; keep a definite value so the lab can carry on.
    return { ...state, s: 0, r: 0, q: 0, qn: 0, stable: result.stable, raced: true };
}

export function isDone(state) {
    return state.goal >= GOALS.length;
}

export function goalMet(state) {
    const goal = GOALS[state.goal];
    const [s, r] = goal.inputs;
    switch (goal.id) {
        case "set": return state.s === s && state.r === r && state.q === 1;
        case "hold1": return state.s === 0 && state.r === 0 && state.q === 1;
        case "reset": return state.s === s && state.r === r && state.q === 0;
        case "hold0": return state.s === 0 && state.r === 0 && state.q === 0;
        case "forbidden": return state.s === 1 && state.r === 1;
        case "release": return state.raced === true && state.stable === false;
        default: return false;
    }
}

export function check(state) {
    if (goalMet(state)) {
        return { passed: true, message: "That is right." };
    }
    const goal = GOALS[state.goal];
    const tips = {
        set: "Turn S on (1) and keep R off (0).",
        hold1: "First make Q = 1 with S, then turn S off. Q should stay at 1.",
        reset: "Turn R on and S off.",
        hold0: "Turn R off. Q should stay at 0.",
        forbidden: "Turn both S and R on.",
        release: "First turn S and R both on, then press Release both at once."
    };
    return { passed: false, message: `Not yet. ${tips[goal.id]}` };
}

export function advance(state) {
    return { ...state, goal: state.goal + 1 };
}

// What to do next, used by the coach.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    if (goalMet(state)) {
        return { type: "check" };
    }
    const goal = GOALS[state.goal];
    if (goal.id === "release" && state.s === 1 && state.r === 1) {
        return { type: "release" };
    }
    const [s, r] = goal.inputs;
    if (state.s !== s) {
        return { type: "toggle", which: "s", to: s };
    }
    if (state.r !== r) {
        return { type: "toggle", which: "r", to: r };
    }
    // Inputs are right but the goal is not met: for the hold goals, Q must have been set first.
    return { type: "toggle", which: goal.id === "hold1" ? "s" : "r", to: 1 };
}
