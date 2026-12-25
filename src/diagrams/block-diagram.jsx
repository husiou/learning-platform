// Unit 8: a block diagram of the example project, with the order in which each block is built and tested.
function BlockDiagram() {
    const blocks = [
        { x: 20, label: "sensor", sub: "1 pulse per turn", step: 4 },
        { x: 150, label: "input", sub: "debounce", step: 5 },
        { x: 280, label: "timer", sub: "pulse interval", step: 1 },
        { x: 410, label: "speed", sub: "2.1 m / period", step: 2 },
        { x: 540, label: "display", sub: "show km/h", step: 3 }
    ];
    return (
        <svg className="dg" viewBox="0 0 700 190" aria-hidden="true" style={{ maxWidth: "46rem" }}>
            {blocks.map((b, i) => (
                <g key={b.label}>
                    <rect className={b.step === 1 ? "hl" : "soft"} x={b.x} y="50" width="110" height="64" />
                    <text className="mid mono" x={b.x + 55} y="78" style={{ fontSize: "13px" }}>{b.label}</text>
                    <text className="muted" x={b.x + 55} y="98" style={{ fontSize: "10px", textAnchor: "middle" }}>{b.sub}</text>
                    <text className="accent" x={b.x + 55} y="40" style={{ fontSize: "12px" }}>build step {b.step}</text>
                    {i < blocks.length - 1 && <path className="line" d={`M${b.x + 110} 82 H${b.x + 130} l-6 -4 m6 4 l-6 4`} style={{ fill: "none" }} />}
                </g>
            ))}
            <text className="muted" x="20" y="150" style={{ fontSize: "12px" }}>Build order is marked above each block: a fake pulse generator drives the timer first, and each step is tested before the next.</text>
            <text className="muted" x="20" y="170" style={{ fontSize: "12px" }}>The shaded block sets the accuracy, so it is built and tested first.</text>
        </svg>
    );
}

export default {
    id: "block-diagram",
    title: "A block diagram of a bicycle speed display with five blocks in a row: a sensor giving one pulse per wheel turn, an input stage that debounces, a timer that measures the time between pulses, a speed calculation, and a display. Each block is labelled with the step in which it is built and tested, and the timer block is highlighted because it sets the accuracy.",
    Component: BlockDiagram
};
