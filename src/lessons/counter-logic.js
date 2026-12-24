// "Counter bench" lesson: pure logic. A 3-bit counter with reset and enable. The learner must
// predict the next count before each clock edge, and then works through five goals.
import { counterStep } from "../sim/sequential.js";

export const BITS = 3;
export const MAX = 2 ** BITS - 1;

export const GOALS = [
    { id: "reset", prompt: "Clear the counter: turn reset on, predict the count, and clock it." },
    { id: "count", prompt: "Count up to 3: turn reset off and enable on, then clock it until the count reaches 3. Predict before every edge." },
    { id: "hold", prompt: "Make it hold: with the count above 0, turn enable off and clock once. The count should not change." },
    { id: "rollover", prompt: "Roll it over: count all the way up and clock it once more after 7." },
    { id: "priority", prompt: "Reset wins over enable: with the count above 0, turn reset and enable both on and clock it once." }
];

export const START = { value: 0, reset: 0, enable: 1, prediction: null, goal: 0, last: null, right: 0, total: 0, note: "" };

export function setSwitch(state, which, to) {
    return { ...state, [which]: to, note: "" };
}

export function predict(state, n) {
    return { ...state, prediction: n, note: "" };
}

export function nextValue(state) {
    return counterStep({ value: state.value }, { reset: state.reset, enable: state.enable }, BITS).value;
}

export function isDone(state) {
    return state.goal >= GOALS.length;
}

function goalMet(goalId, edge) {
    switch (goalId) {
        case "reset": return edge.reset === 1 && edge.after === 0;
        case "count": return edge.reset === 0 && edge.enable === 1 && edge.after === 3;
        case "hold": return edge.reset === 0 && edge.enable === 0 && edge.before > 0 && edge.after === edge.before;
        case "rollover": return edge.reset === 0 && edge.enable === 1 && edge.before === MAX && edge.after === 0;
        case "priority": return edge.reset === 1 && edge.enable === 1 && edge.before > 0 && edge.after === 0;
        default: return false;
    }
}

// One clock edge. The learner has to have predicted first.
export function clock(state) {
    if (state.prediction === null) {
        return { ...state, note: "Predict the next count first, then clock." };
    }
    const before = state.value;
    const after = nextValue(state);
    const edge = { reset: state.reset, enable: state.enable, before, after };
    const correct = state.prediction === after;
    let next = {
        ...state,
        value: after,
        prediction: null,
        last: { ...edge, predicted: state.prediction, correct },
        right: state.right + (correct ? 1 : 0),
        total: state.total + 1,
        note: ""
    };
    if (!isDone(state) && goalMet(GOALS[state.goal].id, edge)) {
        next = { ...next, goal: state.goal + 1 };
    }
    return next;
}

// What to do next, used by the coach.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    const id = GOALS[state.goal].id;
    let want;
    if (id === "reset") {
        want = { reset: 1 };
    } else if (id === "count" || id === "rollover") {
        want = { reset: 0, enable: 1 };
    } else if (id === "hold") {
        want = state.value === 0 ? { reset: 0, enable: 1 } : { reset: 0, enable: 0 };
    } else {
        want = state.value === 0 ? { reset: 0, enable: 1 } : { reset: 1, enable: 1 };
    }
    for (const which of ["reset", "enable"]) {
        if (which in want && state[which] !== want[which]) {
            return { type: "switch", which, to: want[which] };
        }
    }
    if (state.prediction === null) {
        return { type: "predict", value: nextValue(state) };
    }
    return { type: "clock" };
}
