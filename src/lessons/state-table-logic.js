// "State table" lesson: pure logic. The learner fills in the transition table of a small
// automatic-door machine, then predicts where a run of inputs ends. Answers come from runFsm.
import { runFsm } from "../sim/sequential.js";

export const STATES = ["Closed", "Open", "Held"];
export const INPUTS = ["press", "timeout"];

export const MACHINE = {
    start: "Closed",
    transitions: {
        Closed: { press: "Open" },
        Open: { press: "Held", timeout: "Closed" },
        Held: { press: "Closed" }
    },
    outputs: { Closed: 0, Open: 1, Held: 1 }
};

export const RUN = ["press", "timeout", "press", "press", "timeout", "press"];

export const cellKey = (state, input) => `${state}|${input}`;
export const CELLS = STATES.flatMap((s) => INPUTS.map((i) => ({ key: cellKey(s, i), state: s, input: i })));

export function correctNext(state, input) {
    return runFsm({ ...MACHINE, start: state }, [input]).states[1];
}

export const FINAL = runFsm(MACHINE, RUN).states.at(-1);

export const GOALS = [
    { id: "table", prompt: "Fill in the next state for every row. The door starts Closed. Remember: an input with no arrow in the diagram leaves the state unchanged." },
    { id: "run", prompt: "Now use your table. Start Closed and apply press, timeout, press, press, timeout, press. Which state is it in at the end?" }
];

export const START = { cells: {}, final: null, goal: 0, wrong: [] };

// Click a cell: cycle blank -> Closed -> Open -> Held -> blank.
export function cycleCell(state, key) {
    const order = [null, ...STATES];
    const next = order[(order.indexOf(state.cells[key] ?? null) + 1) % order.length];
    return { ...state, cells: { ...state.cells, [key]: next }, wrong: [] };
}

export function chooseFinal(state, name) {
    return { ...state, final: name };
}

export function isDone(state) {
    return state.goal >= GOALS.length;
}

export function check(state) {
    if (state.goal === 0) {
        const blank = CELLS.filter((c) => !state.cells[c.key]);
        if (blank.length) {
            return { passed: false, wrong: [], message: `Fill in every row first. ${blank.length} still blank.` };
        }
        const wrong = CELLS.filter((c) => state.cells[c.key] !== correctNext(c.state, c.input)).map((c) => c.key);
        if (wrong.length) {
            return { passed: false, wrong, message: `${wrong.length} of ${CELLS.length} rows are wrong. Check the ones marked. Is there an arrow for that input, or is it a self-loop?` };
        }
        return { passed: true, wrong: [], message: "The table is complete and correct." };
    }
    if (!state.final) {
        return { passed: false, wrong: [], message: "Choose a state first." };
    }
    return state.final === FINAL
        ? { passed: true, wrong: [], message: "Right." }
        : { passed: false, wrong: [], message: "Not quite. Trace it one input at a time, using your table, and write down the state after each edge." };
}

export function advance(state) {
    return { ...state, goal: state.goal + 1, wrong: [] };
}

export function markWrong(state, wrong) {
    return { ...state, wrong };
}

// What to do next, used by the coach.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    if (state.goal === 0) {
        const bad = CELLS.find((c) => state.cells[c.key] !== correctNext(c.state, c.input));
        if (bad) {
            return { type: "cell", key: bad.key, state: bad.state, input: bad.input, to: correctNext(bad.state, bad.input) };
        }
        return { type: "check" };
    }
    if (state.final !== FINAL) {
        return { type: "final", to: FINAL };
    }
    return { type: "check" };
}
