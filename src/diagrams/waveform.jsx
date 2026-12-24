// Drawing helpers for timing diagrams: digital waveforms drawn as high/low lines.

// A digital signal across time steps. `values` is an array of 0/1, one per step.
// Draws a label at the left, then the waveform, in a row at height `y`.
export function Wave({ label, values, x = 70, y, step = 36, height = 22, accent = false, dashed = false }) {
    const top = y;
    const bottom = y + height;
    let d = `M${x} ${values[0] ? top : bottom}`;
    values.forEach((v, i) => {
        const x0 = x + i * step;
        const x1 = x0 + step;
        const level = v ? top : bottom;
        if (i > 0 && values[i - 1] !== v) {
            d += ` L${x0} ${level}`;
        }
        d += ` L${x1} ${level}`;
    });
    return (
        <g>
            <text className="end" x={x - 8} y={y + height / 2 + 4}>{label}</text>
            <path className="line" d={d} style={accent ? { stroke: "var(--accent)", strokeWidth: 2.25 } : dashed ? { strokeDasharray: "4 3" } : undefined} />
        </g>
    );
}

// Light vertical guide lines at the given time steps (for example, at the rising clock edges).
export function Guides({ steps, x = 70, step = 36, top, bottom, label }) {
    return (
        <g>
            {steps.map((t) => (
                <g key={t}>
                    <path className="soft" d={`M${x + t * step} ${top} V${bottom}`} style={{ strokeDasharray: "3 3" }} />
                    {label && <text className="mid muted" x={x + t * step} y={top - 4} style={{ fontSize: "10px" }}>{label}</text>}
                </g>
            ))}
        </g>
    );
}

// Indexes where the clock goes 0 -> 1.
export function risingEdges(clock) {
    return clock.map((v, i) => (i > 0 && clock[i - 1] === 0 && v === 1 ? i : -1)).filter((i) => i >= 0);
}
