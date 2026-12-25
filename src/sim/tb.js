// A 4-bit saturating counter (counts 0..15 and holds at 15) and a buggy copy that wraps instead.
// Before the first reset the register holds "x" (unknown), shown here as null.
export function runCounter(steps, bug = false) {
    let count = null;
    return steps.map(({ rst, en }) => {
        if (rst) count = 0;
        else if (en && count !== null) count = count === 15 ? (bug ? 0 : 15) : count + 1;
        return count;
    });
}

const reset = { rst: 1, en: 0 };
const inc = { rst: 0, en: 1 };
const repeat = (step, n) => Array(n).fill(step);

// Requirement-driven tests: name, stimulus, and the expected final value written from the requirement, not from the code.
export const TESTS = [
    { name: "reset to zero", steps: [reset], expected: 0 },
    { name: "count five", steps: [reset, ...repeat(inc, 5)], expected: 5 },
    { name: "reach the top", steps: [reset, ...repeat(inc, 15)], expected: 15 },
    { name: "one past the top", steps: [reset, ...repeat(inc, 16)], expected: 15 },
    { name: "seventeen counts", steps: [reset, ...repeat(inc, 17)], expected: 15 }
];

export const finalValue = (steps, bug) => runCounter(steps, bug).at(-1);
export const passes = (test, bug) => finalValue(test.steps, bug) === test.expected;
// Simulated time: one clock edge per step, with a clock period in nanoseconds (half period = 5 ns for 10 ns).
export const simTimeNs = (steps, periodNs = 10) => steps.length * periodNs;
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
