// Unit 7: two flip-flops in a chain, the hardware that nonblocking assignments describe.
function FlopChain() {
    const flop = (x, label, sub) => (
        <g>
            <rect className="soft" x={x} y="60" width="80" height="80" />
            <text className="mid mono" x={x + 40} y="96" style={{ fontSize: "14px" }}>{label}</text>
            <text className="muted" x={x + 40} y="116" style={{ fontSize: "11px" }}>{sub}</text>
            <path className="line" d={`M${x} 124 l10 -6 l-10 -6`} style={{ fill: "none" }} />
        </g>
    );
    return (
        <svg className="dg" viewBox="0 0 640 230" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            {flop(150, "q1", "D flip-flop")}
            {flop(300, "q2", "D flip-flop")}
            <path className="line" d="M70 100 H150 M230 100 H300 M380 100 H450 M120 180 H400 M150 124 H120 V180 M300 124 H270 V180" style={{ fill: "none" }} />
            <text className="mid mono" x="70" y="90" style={{ fontSize: "12px" }}>d</text>
            <text className="mid mono" x="450" y="90" style={{ fontSize: "12px" }}>q2</text>
            <text className="muted" x="260" y="198" style={{ fontSize: "11px", textAnchor: "middle" }}>clk</text>
            <text className="accent" x="30" y="30" style={{ fontSize: "13px" }}>q1 {"<="} d;  q2 {"<="} q1;   two flip-flops: q2 is d delayed by two clock edges</text>
            <text className="muted" x="30" y="50" style={{ fontSize: "12px" }}>with blocking "=" the second line reads the already updated q1, so q2 equals d after one edge</text>
        </svg>
    );
}

export default {
    id: "flop-chain",
    title: "Two D flip-flops in a chain sharing one clock. The input d feeds the first flip-flop q1, whose output feeds the second flip-flop q2. With nonblocking assignments, q2 is the input delayed by two clock edges. With blocking assignments the second line would read the new value of q1 and the chain would collapse to one stage.",
    Component: FlopChain
};
