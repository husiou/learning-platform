// "Overflow lab" lesson: pure logic. The learner sets two four-bit numbers A and B and watches
// the sum, the carry-out and the signed overflow flag. Bits are left to right: -8, 4, 2, 1.

export const WEIGHTS = [-8, 4, 2, 1];

export const GOALS = [
    { id: "carry", carry: true, overflow: false, prompt: "Make a sum with a carry-out but no signed overflow.", canonical: { a: [1, 1, 1, 1], b: [0, 0, 0, 1] } },
    { id: "overflow", carry: false, overflow: true, prompt: "Make a sum with signed overflow but no carry-out.", canonical: { a: [0, 1, 0, 1], b: [0, 0, 1, 1] } },
    { id: "both", carry: true, overflow: true, prompt: "Make a sum with both a carry-out and signed overflow.", canonical: { a: [1, 0, 0, 0], b: [1, 0, 0, 0] } }
];

export const START = { a: [0, 0, 0, 0], b: [0, 0, 0, 0], goal: 0 };

const unsigned = (bits) => bits.reduce((n, bit) => n * 2 + bit, 0);
export const signed = (bits) => unsigned(bits) - (bits[0] ? 16 : 0);
export const toBits = (n) => [8, 4, 2, 1].map((w) => (n & w ? 1 : 0));

// Add two four-bit patterns the way the hardware does.
export function add4(a, b) {
    const total = unsigned(a) + unsigned(b);
    const sum = toBits(total & 15);
    const carry = total > 15;
    const overflow = a[0] === b[0] && sum[0] !== a[0];
    return { sum, carry, overflow };
}

export function flip(state, which, index) {
    return { ...state, [which]: state[which].map((bit, i) => (i === index ? 1 - bit : bit)) };
}

export function isDone(state) {
    return state.goal >= GOALS.length;
}

export function meets(state) {
    const goal = GOALS[state.goal];
    const result = add4(state.a, state.b);
    return result.carry === goal.carry && result.overflow === goal.overflow;
}

export function check(state) {
    if (meets(state)) {
        return { passed: true, message: "That does it." };
    }
    const goal = GOALS[state.goal];
    const result = add4(state.a, state.b);
    const got = (flag) => (flag ? "yes" : "no");
    return {
        passed: false,
        message: `This sum has carry-out: ${got(result.carry)}, signed overflow: ${got(result.overflow)}. You need carry-out: ${got(goal.carry)}, signed overflow: ${got(goal.overflow)}.`
    };
}

export function advance(state) {
    return { ...state, goal: state.goal + 1 };
}

// What to do next, used by the coach: head for the goal's example, but stop early if it already works.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    if (meets(state)) {
        return { type: "check" };
    }
    const target = GOALS[state.goal].canonical;
    for (const which of ["a", "b"]) {
        const index = state[which].findIndex((bit, i) => bit !== target[which][i]);
        if (index !== -1) {
            return { type: "flip", which, index, to: target[which][index], weight: WEIGHTS[index] };
        }
    }
    return { type: "check" };
}
