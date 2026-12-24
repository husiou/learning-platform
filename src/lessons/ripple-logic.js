// "Add by hand" lesson: pure logic. The learner works out a four-bit addition column by column,
// like a ripple-carry adder: for each column, the sum bit and the carry-out. Columns are left to
// right, so column 0 is the leftmost (bit 3) and column 3 is the rightmost (bit 0).

export const PROBLEMS = [
    { a: [0, 1, 1, 0], b: [0, 0, 1, 1] },
    { a: [0, 1, 1, 1], b: [0, 0, 0, 1] },
    { a: [1, 0, 1, 1], b: [0, 1, 0, 1] }
];

// The right answer for one problem: the sum bit and carry-out of every column.
export function solve({ a, b }) {
    const sum = [0, 0, 0, 0];
    const carry = [0, 0, 0, 0];
    let carryIn = 0;
    for (let col = 3; col >= 0; col--) {
        const total = a[col] + b[col] + carryIn;
        sum[col] = total % 2;
        carry[col] = total >> 1;
        carryIn = carry[col];
    }
    return { sum, carry };
}

export const START = { problem: 0, sum: [0, 0, 0, 0], carry: [0, 0, 0, 0] };

export function flip(state, kind, col) {
    return { ...state, [kind]: state[kind].map((v, i) => (i === col ? 1 - v : v)) };
}

export function isDone(state) {
    return state.problem >= PROBLEMS.length;
}

// Every wrong cell, ordered the way you would work: right to left, sum before carry.
export function wrongCells(state) {
    const want = solve(PROBLEMS[state.problem]);
    const wrong = [];
    for (let col = 3; col >= 0; col--) {
        if (state.sum[col] !== want.sum[col]) {
            wrong.push({ kind: "sum", col });
        }
        if (state.carry[col] !== want.carry[col]) {
            wrong.push({ kind: "carry", col });
        }
    }
    return wrong;
}

// The carry coming into a column is the carry-out of the column on its right.
export function carryIn(state, col) {
    return col === 3 ? 0 : state.carry[col + 1];
}

export function check(state) {
    const wrong = wrongCells(state);
    if (wrong.length === 0) {
        return { passed: true, message: "Every column is right." };
    }
    const first = wrong[0];
    const bit = 3 - first.col;
    return {
        passed: false,
        message: `${wrong.length} cell${wrong.length === 1 ? " is" : "s are"} wrong. Start from the right and look at the column for bit ${bit}: add the two bits and the carry coming in from the right. Two or three 1s make a carry.`
    };
}

export function advance(state) {
    return { problem: state.problem + 1, sum: [0, 0, 0, 0], carry: [0, 0, 0, 0] };
}

// What to do next, used by the coach.
export function nextStep(state) {
    if (isDone(state)) {
        return { type: "done" };
    }
    const wrong = wrongCells(state);
    if (wrong.length) {
        const { kind, col } = wrong[0];
        const want = solve(PROBLEMS[state.problem])[kind][col];
        return { type: "flip", kind, col, to: want };
    }
    return { type: "check" };
}
