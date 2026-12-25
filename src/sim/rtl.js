// Tiny models of clocked Verilog behaviour, one entry per rising clock edge.

// always @(posedge clk) begin q1 <= d; q2 <= q1; end   (nonblocking: every right side is read before any update)
export function chainNonblocking(inputs) {
    let q1 = 0, q2 = 0;
    return inputs.map((d) => {
        const next1 = d, next2 = q1;
        q1 = next1; q2 = next2;
        return { d, q1, q2 };
    });
}

// always @(posedge clk) begin q1 = d; q2 = q1; end     (blocking: q1 updates first, so q2 sees the new q1)
export function chainBlocking(inputs) {
    let q1 = 0, q2 = 0;
    return inputs.map((d) => {
        q1 = d;
        q2 = q1;
        return { d, q1, q2 };
    });
}

// A decade counter: synchronous reset, counts when enabled, wraps from 9 to 0.
export function decadeCounter(steps, start = 0) {
    let count = start;
    return steps.map(({ rst, en }) => {
        if (rst) count = 0;
        else if (en) count = count === 9 ? 0 : count + 1;
        return { rst, en, count };
    });
}

// A rising-edge detector: pulse = d & ~prev (combinational), prev <= d (registered).
export function edgeDetector(inputs) {
    let prev = 0;
    return inputs.map((d) => {
        const pulse = d & (prev ^ 1);
        prev = d;
        return { d, pulse };
    });
}

// A combinational block that forgets a branch keeps its old value: a latch.
export const missingElse = (sel, a, previous) => (sel ? a : previous);
export const mux = (sel, a, b) => (sel ? a : b);
