// A call stack for a recursive function, one event at a time.
// factorial(n) = n * factorial(n - 1), with factorial(1) = 1. Each call pushes a frame; each return pops one.
export function factEvents(n) {
    const events = [];
    function call(k, depth) {
        events.push({ type: "call", n: k, depth });
        const value = k <= 1 ? 1 : k * call(k - 1, depth + 1);
        events.push({ type: "return", n: k, depth: depth - 1, value });
        return value;
    }
    call(n, 1);
    return events;
}

export const maxDepth = (events) => Math.max(...events.map((e) => e.depth));

// Stack memory used if every frame takes `frameBytes`.
export const stackBytes = (depth, frameBytes) => depth * frameBytes;

// How many nested calls fit in a stack of this size.
export const callsThatFit = (stackBytesTotal, frameBytes) => Math.floor(stackBytesTotal / frameBytes);
