// A small simulator for the sequential circuits in Unit 2. Pure functions, no DOM, so the lessons,
// the interactives and the tests all use the same behavior.

const nor = (a, b) => (a | b) ^ 1;

// --- SR latch: two cross-coupled NOR gates ---------------------------------------------------
// Q = NOR(R, Qn) and Qn = NOR(S, Q). With zero gate delay both gates update at once, so some
// inputs never settle. We repeat until nothing changes, and report if it never does.
export function srLatch(s, r, q, qn) {
    let a = q;
    let b = qn;
    for (let i = 0; i < 8; i++) {
        const nq = nor(r, b);
        const nqn = nor(s, a);
        if (nq === a && nqn === b) {
            return { q: a, qn: b, stable: true };
        }
        a = nq;
        b = nqn;
    }
    return { q: a, qn: b, stable: false };
}

// --- Gated D latch: follows D while enable is 1, holds while it is 0 ------------------------
export function dLatch(enable, d, q) {
    return enable ? d : q;
}

// --- Edge-triggered D flip-flop, built as a master-slave pair of D latches --------------------
// The master is open while the clock is 0 and the slave is open while it is 1, so Q changes only
// when the clock rises. State is { master, q }, and clock/d are the new input values.
export function dFlipFlopStep(state, clock, d) {
    const master = dLatch(clock ? 0 : 1, d, state.master);
    const q = dLatch(clock, master, state.q);
    return { master, q };
}

// Run a whole waveform. `clock` and `d` are arrays of 0/1, one value per time step.
export function runDFlipFlop(clock, d, initial = { master: 0, q: 0 }) {
    let state = initial;
    const q = [];
    for (let t = 0; t < clock.length; t++) {
        state = dFlipFlopStep(state, clock[t], d[t]);
        q.push(state.q);
    }
    return q;
}

// What the lesson says a rising-edge D flip-flop does: sample D at each 0 -> 1 clock change.
export function idealRisingEdgeQ(clock, d, initialQ = 0) {
    let q = initialQ;
    const out = [];
    for (let t = 0; t < clock.length; t++) {
        if (t > 0 && clock[t - 1] === 0 && clock[t] === 1) {
            q = d[t - 1]; // the value D had just before the edge
        }
        out.push(q);
    }
    return out;
}

// --- Characteristic equations of the other flip-flops (next Q from the current Q) ------------
export const nextT = (t, q) => q ^ t;
export const nextJK = (j, k, q) => (j & (q ^ 1)) | ((k ^ 1) & q);
export const nextSR = (s, r, q) => (s ? 1 : r ? 0 : q); // S = R = 1 is not allowed

// --- Register with enable and reset ------------------------------------------------------------
// One edge of a clocked register. Reset wins over enable. Without enable the value is held.
export function registerStep({ value }, { reset = 0, enable = 1, d }) {
    if (reset) {
        return { value: 0 };
    }
    return { value: enable ? d : value };
}

// --- Counter: counts up by 1 on each edge, wrapping around ----------------------------------
export function counterStep({ value }, { reset = 0, enable = 1 }, bits) {
    if (reset) {
        return { value: 0 };
    }
    return { value: enable ? (value + 1) % 2 ** bits : value };
}

// --- Shift register: bits move one place per edge ---------------------------------------------
// `bits` is an array, left to right. A new bit enters on the left, and the right-hand bit falls off.
export function shiftStep(bits, inBit) {
    return [inBit, ...bits.slice(0, -1)];
}

// --- Finite-state machine -------------------------------------------------------------------
// machine = { start, transitions: { state: { input: nextState } }, outputs: { state: out } }
// (a Moore machine: the output depends only on the state).
export function runFsm(machine, inputs) {
    let state = machine.start;
    const states = [state];
    const outputs = [machine.outputs[state]];
    for (const input of inputs) {
        const row = machine.transitions[state] || {};
        state = input in row ? row[input] : state;
        states.push(state);
        outputs.push(machine.outputs[state]);
    }
    return { states, outputs };
}

// --- Timing -------------------------------------------------------------------------------------
// Smallest clock period that works: the slowest path between two flip-flops must settle, and
// then still leave the setup time before the next edge.  T >= t_clk-to-q + t_logic + t_setup.
export function minClockPeriod({ clkToQ, logic, setup }) {
    return clkToQ + logic + setup;
}

export function maxFrequencyMHz(timing) {
    return 1000 / minClockPeriod(timing); // delays in nanoseconds -> MHz
}

// Hold check: the new data must not arrive before the old data has been held long enough.
// The earliest a change can reach the next flip-flop is t_clk-to-q (fastest) + t_logic (fastest).
export function holdMet({ clkToQMin, logicMin, hold }) {
    return clkToQMin + logicMin >= hold;
}
