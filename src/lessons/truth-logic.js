// "Truth table" lesson: pure logic. The learner fills in the output column of a truth table
// for three expressions. Inputs are listed in counting order, A as the leftmost bit.

export const GOALS = [
    { id: "xor", inputs: ["A", "B"], label: "A XOR B", f: (a, b) => a ^ b,
        hint: "XOR is 1 only when its two inputs are different." },
    { id: "nand", inputs: ["A", "B"], label: "NOT (A AND B)", f: (a, b) => 1 - (a & b),
        hint: "Work out A AND B first, then flip it." },
    { id: "mixed", inputs: ["A", "B", "C"], label: "(A AND B) OR C", f: (a, b, c) => (a & b) | c,
        hint: "The output is 1 when C is 1, or when A and B are both 1." }
];

export function rowsOf(goal) {
    const n = goal.inputs.length;
    return Array.from({ length: 2 ** n }, (_, row) =>
        Array.from({ length: n }, (_, i) => (row >> (n - 1 - i)) & 1));
}

export function expected(goalIndex) {
    const goal = GOALS[goalIndex];
    return rowsOf(goal).map((inputs) => goal.f(...inputs));
}

export const START = { goal: 0, out: [0, 0, 0, 0] };

export function flip(state, row) {
    return { ...state, out: state.out.map((v, i) => (i === row ? 1 - v : v)) };
}

export function isDone(state) {
    return state.goal >= GOALS.length;
}

export function wrongRows(state) {
    const want = expected(state.goal);
    return state.out.map((v, i) => (v === want[i] ? -1 : i)).filter((i) => i !== -1);
}

export function check(state) {
    const wrong = wrongRows(state);
    if (wrong.length === 0) {
        return { passed: true, message: "Every row is right." };
    }
    const goal = GOALS[state.goal];
    const first = rowsOf(goal)[wrong[0]];
    const where = goal.inputs.map((name, i) => `${name}=${first[i]}`).join(", ");
    return {
        passed: false,
        message: `${wrong.length} row${wrong.length === 1 ? " is" : "s are"} wrong. Look at the row where ${where}. ${goal.hint}`
    };
}

// Move to the next expression, with a fresh column of zeros for its table.
export function advance(state) {
    const goal = state.goal + 1;
    return { goal, out: isDone({ goal }) ? [] : new Array(2 ** GOALS[goal].inputs.length).fill(0) };
}

// What to do next, used by the coach.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    const wrong = wrongRows(state);
    if (wrong.length) {
        return { type: "flip", row: wrong[0], to: expected(state.goal)[wrong[0]] };
    }
    return { type: "check" };
}
