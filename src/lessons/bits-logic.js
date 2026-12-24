// "Flip the bits" lesson: pure logic. The learner flips eight bits to make three target numbers.
// Bits are stored left to right, so bits[0] is the 128 place and bits[7] is the 1 place.

export const WIDTH = 8;
export const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

export const GOALS = [
    { id: "decimal", value: 37, prompt: "Make the number 37 (decimal)." },
    { id: "hex", value: 0xb6, prompt: "Make the hex value B6. Each hex digit is four bits: B is 1011 and 6 is 0110." },
    { id: "max", value: 255, prompt: "Make the biggest number eight bits can hold." }
];

export const START = { bits: [0, 0, 0, 0, 0, 0, 0, 0], goal: 0 };

export function valueOf(bits) {
    return bits.reduce((sum, bit, i) => sum + bit * WEIGHTS[i], 0);
}

export function toBinary(bits) {
    return `${bits.slice(0, 4).join("")} ${bits.slice(4).join("")}`;
}

export function toHex(bits) {
    return valueOf(bits).toString(16).toUpperCase().padStart(2, "0");
}

export function bitsOf(value) {
    return WEIGHTS.map((weight, i) => (Math.floor(value / weight) % 2));
}

export function flip(state, index) {
    const bits = state.bits.map((bit, i) => (i === index ? 1 - bit : bit));
    return { ...state, bits };
}

export function isDone(state) {
    return state.goal >= GOALS.length;
}

export function check(state) {
    if (isDone(state)) {
        return { passed: true, message: "All three goals are done." };
    }
    const goal = GOALS[state.goal];
    const value = valueOf(state.bits);
    if (value === goal.value) {
        return { passed: true, message: `That is ${goal.value}. ` };
    }
    const direction = value < goal.value ? "too small" : "too big";
    return { passed: false, message: `Your bits make ${value}, which is ${direction}. The goal is ${goal.value}.` };
}

// Move to the next goal. The bits stay as they are, so the learner has to change them.
export function advance(state) {
    return { ...state, goal: state.goal + 1 };
}

// What to do next, used by the coach. Flip the leftmost bit that is wrong.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    const target = bitsOf(GOALS[state.goal].value);
    const index = state.bits.findIndex((bit, i) => bit !== target[i]);
    if (index === -1) {
        return { type: "check" };
    }
    return { type: "flip", index, to: target[index], weight: WEIGHTS[index] };
}
