// "Run the ALU" lesson: pure logic. The learner works out what a four-bit ALU produces for four
// operations: the four result bits and the flags Z (zero), N (negative), C (carry), V (overflow).
// ADD adds. SUB computes A + (NOT B) + 1, so C is the carry-out of that addition (C = 1 means
// "no borrow"). AND is a plain logic operation, so C and V are 0.

export const PROBLEMS = [
    { op: "ADD", a: [0, 1, 1, 1], b: [0, 0, 0, 1] },
    { op: "SUB", a: [0, 1, 0, 1], b: [0, 1, 0, 1] },
    { op: "AND", a: [1, 1, 0, 0], b: [1, 0, 1, 0] },
    { op: "SUB", a: [0, 0, 1, 1], b: [0, 1, 0, 0] }
];

export const FLAG_NAMES = ["Z", "N", "C", "V"];

const toBits = (n) => [8, 4, 2, 1].map((w) => (n & w ? 1 : 0));
const toNumber = (bits) => bits.reduce((n, bit) => n * 2 + bit, 0);

export function solve({ op, a, b }) {
    if (op === "AND") {
        const r = a.map((bit, i) => bit & b[i]);
        return { r, flags: [r.every((x) => x === 0) ? 1 : 0, r[0], 0, 0] };
    }
    const bEff = op === "SUB" ? b.map((bit) => 1 - bit) : b;
    const total = toNumber(a) + toNumber(bEff) + (op === "SUB" ? 1 : 0);
    const r = toBits(total & 15);
    const carry = total > 15 ? 1 : 0;
    const overflow = a[0] === bEff[0] && r[0] !== a[0] ? 1 : 0;
    return { r, flags: [r.every((x) => x === 0) ? 1 : 0, r[0], carry, overflow] };
}

export const START = { problem: 0, r: [0, 0, 0, 0], flags: [0, 0, 0, 0] };

export function flip(state, kind, index) {
    return { ...state, [kind]: state[kind].map((v, i) => (i === index ? 1 - v : v)) };
}

export function isDone(state) {
    return state.problem >= PROBLEMS.length;
}

// Wrong cells in the order you would work them out: result bits, then flags.
export function wrongCells(state) {
    const want = solve(PROBLEMS[state.problem]);
    const wrong = [];
    state.r.forEach((v, i) => v !== want.r[i] && wrong.push({ kind: "r", index: i }));
    state.flags.forEach((v, i) => v !== want.flags[i] && wrong.push({ kind: "flags", index: i }));
    return wrong;
}

export function check(state) {
    const wrong = wrongCells(state);
    if (wrong.length === 0) {
        return { passed: true, message: "Result and flags are right." };
    }
    const first = wrong[0];
    const where = first.kind === "r"
        ? "the result bits first"
        : `the ${FLAG_NAMES[first.index]} flag`;
    return { passed: false, message: `${wrong.length} cell${wrong.length === 1 ? " is" : "s are"} wrong. Look at ${where}. Z is 1 if the result is all zeros, N is its top bit, C is the adder's carry-out, V is signed overflow.` };
}

export function advance(state) {
    return { problem: state.problem + 1, r: [0, 0, 0, 0], flags: [0, 0, 0, 0] };
}

export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    const wrong = wrongCells(state);
    if (wrong.length) {
        const { kind, index } = wrong[0];
        return { type: "flip", kind, index, to: solve(PROBLEMS[state.problem])[kind][index] };
    }
    return { type: "check" };
}
