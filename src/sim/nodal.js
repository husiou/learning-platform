// A small DC nodal solver for resistor networks with voltage sources tied to ground.
// circuit = { fixed: { nodeName: volts }, resistors: [{ id, a, b, ohms }] }. Node "0" is ground (0 V).
// Unknown node voltages come from KCL: the currents leaving each unknown node sum to zero.

function solveLinear(A, b) {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
        let pivot = col;
        for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
        [M[col], M[pivot]] = [M[pivot], M[col]];
        for (let r = col + 1; r < n; r++) {
            const f = M[r][col] / M[col][col];
            for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c];
        }
    }
    const x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let s = M[i][n];
        for (let c = i + 1; c < n; c++) s -= M[i][c] * x[c];
        x[i] = s / M[i][i];
    }
    return x;
}

export function solve(circuit) {
    const known = { 0: 0, ...circuit.fixed };
    const names = [...new Set(circuit.resistors.flatMap((r) => [r.a, r.b]))].map(String);
    const unknown = names.filter((n) => !(n in known));
    const index = Object.fromEntries(unknown.map((n, i) => [n, i]));
    const A = unknown.map(() => unknown.map(() => 0));
    const rhs = unknown.map(() => 0);
    for (const r of circuit.resistors) {
        const g = 1 / r.ohms;
        for (const [here, there] of [[String(r.a), String(r.b)], [String(r.b), String(r.a)]]) {
            if (!(here in index)) continue;
            A[index[here]][index[here]] += g;
            if (there in index) A[index[here]][index[there]] -= g;
            else rhs[index[here]] += g * known[there];
        }
    }
    const solved = unknown.length ? solveLinear(A, rhs) : [];
    const volts = { ...known };
    unknown.forEach((n, i) => { volts[n] = solved[i]; });
    // current through each resistor, positive from a to b
    const currents = Object.fromEntries(circuit.resistors.map((r) => [r.id, (volts[r.a] - volts[r.b]) / r.ohms]));
    return { volts, currents };
}

// Power each resistor dissipates, and the total.
export function resistorPower(circuit, result) {
    const each = Object.fromEntries(circuit.resistors.map((r) => [r.id, result.currents[r.id] ** 2 * r.ohms]));
    return { each, total: Object.values(each).reduce((a, b) => a + b, 0) };
}

// Net current leaving a node through resistors (should be 0 at every unknown node).
export function netCurrent(circuit, result, node) {
    let sum = 0;
    for (const r of circuit.resistors) {
        if (String(r.a) === String(node)) sum += result.currents[r.id];
        if (String(r.b) === String(node)) sum -= result.currents[r.id];
    }
    return sum;
}

// Current the source at a fixed node delivers (what leaves that node through resistors).
export const sourceCurrent = (circuit, result, node) => netCurrent(circuit, result, node);

// Example A: a 10 V source, R1 = 1k from the source to node A, and R2 = 2k from A to ground, plus a load R3 = 2k from A to ground.
export const LOADED = {
    fixed: { S: 10 },
    resistors: [{ id: "R1", a: "S", b: "A", ohms: 1000 }, { id: "R2", a: "A", b: "0", ohms: 2000 }, { id: "R3", a: "A", b: "0", ohms: 2000 }]
};
export const UNLOADED = { fixed: { S: 10 }, resistors: LOADED.resistors.slice(0, 2) };

// Example B: two unknown nodes. 12 V source; R1 = 1k (S to A), R2 = 1k (A to ground), R3 = 1k (A to B), R4 = 2k (B to ground).
export const TWO_NODE = {
    fixed: { S: 12 },
    resistors: [
        { id: "R1", a: "S", b: "A", ohms: 1000 }, { id: "R2", a: "A", b: "0", ohms: 1000 },
        { id: "R3", a: "A", b: "B", ohms: 1000 }, { id: "R4", a: "B", b: "0", ohms: 2000 }
    ]
};
