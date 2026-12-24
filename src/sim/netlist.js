// A tiny gate-level circuit simulator, for labs where the learner probes a circuit and hunts a fault.
// A circuit is { inputs: [net names], gates: [{ id, type, in: [nets], out: net }], outputs: [nets] },
// with the gates listed so that every gate's inputs are ready before it (inputs first, outputs last).
// A fault changes one gate: { gate, type } makes it behave like a different gate, and
// { gate, stuck } makes its output a constant.

const GATE_FUNCTIONS = {
    and: (a, b) => a & b,
    or: (a, b) => a | b,
    xor: (a, b) => a ^ b,
    nand: (a, b) => 1 - (a & b),
    nor: (a, b) => 1 - (a | b),
    xnor: (a, b) => 1 - (a ^ b),
    not: (a) => 1 - a
};

export function gateValue(type, values) {
    return GATE_FUNCTIONS[type](...values);
}

// The value on every net for one set of input values (an object like { a: 1, b: 0, cin: 1 }).
export function evaluate(circuit, inputs, fault) {
    const nets = { ...inputs };
    for (const gate of circuit.gates) {
        const values = gate.in.map((net) => nets[net]);
        if (fault && fault.gate === gate.id && "stuck" in fault) {
            nets[gate.out] = fault.stuck;
        } else {
            const type = fault && fault.gate === gate.id && fault.type ? fault.type : gate.type;
            nets[gate.out] = gateValue(type, values);
        }
    }
    return nets;
}

// All 2^n input combinations, as objects.
export function allInputs(circuit) {
    const n = circuit.inputs.length;
    const rows = [];
    for (let i = 0; i < 2 ** n; i++) {
        const row = {};
        circuit.inputs.forEach((name, k) => {
            row[name] = (i >> (n - 1 - k)) & 1;
        });
        rows.push(row);
    }
    return rows;
}

// Do the circuit's outputs differ from the correct circuit's for these inputs?
export function outputsDiffer(circuit, inputs, fault) {
    const good = evaluate(circuit, inputs);
    const bad = evaluate(circuit, inputs, fault);
    return circuit.outputs.some((net) => good[net] !== bad[net]);
}

// A gate is a culprit for these inputs when its own output is wrong but every input to it is right.
export function culpritsFor(circuit, inputs, fault) {
    const good = evaluate(circuit, inputs);
    const bad = evaluate(circuit, inputs, fault);
    return circuit.gates
        .filter((gate) => gate.in.every((net) => good[net] === bad[net]) && good[gate.out] !== bad[gate.out])
        .map((gate) => gate.id);
}

// The full adder from the lessons: sum = a XOR b XOR cin; carry out = a.b + (a XOR b).cin
export const FULL_ADDER = {
    inputs: ["a", "b", "cin"],
    gates: [
        { id: "x1", type: "xor", in: ["a", "b"], out: "p" },
        { id: "x2", type: "xor", in: ["p", "cin"], out: "sum" },
        { id: "a1", type: "and", in: ["a", "b"], out: "g" },
        { id: "a2", type: "and", in: ["p", "cin"], out: "t" },
        { id: "o1", type: "or", in: ["g", "t"], out: "cout" }
    ],
    outputs: ["sum", "cout"]
};
