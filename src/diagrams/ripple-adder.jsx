// Lesson 4: four full adders in a row make a four-bit ripple-carry adder.
const BOX_X = [70, 180, 290, 400]; // left to right: bit 3, 2, 1, 0
const BIT = [3, 2, 1, 0];

function RippleAdder() {
    return (
        <svg className="dg" viewBox="0 0 560 200" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <defs>
                <marker id="ripple-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
                </marker>
            </defs>
            {BOX_X.map((x, k) => {
                const bit = BIT[k];
                return (
                    <g key={bit}>
                        <rect className="box" x={x} y="60" width="70" height="60" rx="4" />
                        <text className="mid" x={x + 35} y="86">Full</text>
                        <text className="mid" x={x + 35} y="102">adder</text>
                        <path className="line" d={`M${x + 20} 28 V60`} />
                        <path className="line" d={`M${x + 50} 28 V60`} />
                        <text className="mid" x={x + 20} y="20">{`A${bit}`}</text>
                        <text className="mid" x={x + 50} y="20">{`B${bit}`}</text>
                        <path className="line" d={`M${x + 35} 120 V156`} />
                        <text className="accent mid" x={x + 35} y="174">{`S${bit}`}</text>
                    </g>
                );
            })}
            {[0, 1, 2].map((k) => (
                <g key={k}>
                    <path className="line" style={{ stroke: "var(--accent)" }} markerEnd="url(#ripple-arrow)" d={`M${BOX_X[k + 1]} 90 H${BOX_X[k] + 70 + 4}`} />
                    <text className="accent mid" x={BOX_X[k] + 90} y="82" style={{ fontSize: "11px" }}>{`c${3 - k}`}</text>
                </g>
            ))}
            <path className="line" style={{ stroke: "var(--accent)" }} markerEnd="url(#ripple-arrow)" d="M70 90 H40" />
            <text className="end accent" x="36" y="86">Cout</text>
            <path className="line" style={{ stroke: "var(--accent)" }} markerEnd="url(#ripple-arrow)" d="M500 90 H474" />
            <text className="accent" x="506" y="94">Cin = 0</text>
            <text className="muted" x="40" y="196" style={{ fontSize: "11px" }}>the carry ripples from the rightmost bit to the left</text>
        </svg>
    );
}

export default {
    id: "ripple-adder",
    title: "A four-bit ripple-carry adder: four full adders in a row for bits 3, 2, 1 and 0. Each takes two input bits and gives a sum bit. The carry from each adder passes left to the next one, starting with a carry-in of 0 at the right.",
    Component: RippleAdder
};
