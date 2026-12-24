// "Find the fault" lesson: pure logic. A full adder has one broken gate. The learner tests inputs,
// compares outputs with what a correct adder gives, probes gates, and blames the faulty one.
import { FULL_ADDER, allInputs, evaluate, outputsDiffer } from "../sim/netlist.js";

export const CIRCUIT = FULL_ADDER;

export const LEVELS = [
    { fault: { gate: "x2", type: "or" }, goal: "Something is wrong with this adder. Find the faulty gate." },
    { fault: { gate: "a2", stuck: 0 }, goal: "A different adder, a different fault. Find the faulty gate." },
    { fault: { gate: "x1", type: "or" }, goal: "One more. The wrong values may show up far from the real fault." }
];

export const START = { level: 0, inputs: { a: 0, b: 0, cin: 0 }, selected: null, probed: [], probesTotal: 0, wrong: 0, message: "" };

export const isDone = (state) => state.level >= LEVELS.length;
export const faultOf = (state) => LEVELS[state.level].fault;

export function setInput(state, name, value) {
    return { ...state, inputs: { ...state.inputs, [name]: value }, message: "" };
}

export function readings(state) {
    const fault = faultOf(state);
    return { expected: evaluate(CIRCUIT, state.inputs), actual: evaluate(CIRCUIT, state.inputs, fault) };
}

export function mismatch(state) {
    return outputsDiffer(CIRCUIT, state.inputs, faultOf(state));
}

// Select a gate to probe it. The first time a gate is probed it counts toward the probe total.
export function select(state, gateId) {
    const first = !state.probed.includes(gateId);
    return {
        ...state,
        selected: gateId,
        probed: first ? [...state.probed, gateId] : state.probed,
        probesTotal: state.probesTotal + (first ? 1 : 0),
        message: ""
    };
}

// What probing a gate shows for the current inputs.
export function probeReading(state, gateId) {
    const gate = CIRCUIT.gates.find((g) => g.id === gateId);
    const { expected, actual } = readings(state);
    return {
        gate,
        inputs: gate.in.map((net) => ({ net, expected: expected[net], actual: actual[net] })),
        output: { net: gate.out, expected: expected[gate.out], actual: actual[gate.out] },
        inputsOk: gate.in.every((net) => expected[net] === actual[net]),
        outputOk: expected[gate.out] === actual[gate.out]
    };
}

// Blame the selected gate.
export function blame(state) {
    if (!state.selected) {
        return { ...state, message: "Select a gate first, then say it is the faulty one." };
    }
    if (state.selected === faultOf(state).gate) {
        return {
            ...START,
            level: state.level + 1,
            probesTotal: state.probesTotal,
            wrong: state.wrong,
            message: `Found it: ${state.selected} was the faulty gate.`
        };
    }
    return { ...state, wrong: state.wrong + 1, message: `Not ${state.selected}. Look for a gate whose inputs are right but whose output is wrong.` };
}

// The input combination that shows the fault with the fewest switches flipped.
function nearestExposing(state) {
    const fault = faultOf(state);
    const flips = (row) => CIRCUIT.inputs.filter((name) => row[name] !== state.inputs[name]).length;
    return allInputs(CIRCUIT)
        .filter((row) => outputsDiffer(CIRCUIT, row, fault))
        .sort((a, b) => flips(a) - flips(b))[0];
}

// What to do next, used by the coach.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    if (!mismatch(state)) {
        const target = nearestExposing(state);
        const name = CIRCUIT.inputs.find((n) => target[n] !== state.inputs[n]);
        return { type: "input", name, to: target[name] };
    }
    const culprit = faultOf(state).gate;
    if (state.selected !== culprit) {
        return { type: "select", gate: culprit };
    }
    return { type: "blame" };
}
