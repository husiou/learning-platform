// Unit 5: a capacitor charging through a resistor. The curve is v = 5 (1 - e^(-t/tau)), drawn from the formula.
function RcCurve() {
    const x0 = 60, y0 = 190, w = 480, h = 150; // plot area: t from 0 to 5 tau, v from 0 to 5 V
    const px = (k) => x0 + (k / 5) * w;
    const py = (v) => y0 - (v / 5) * h;
    const pts = [];
    for (let i = 0; i <= 100; i++) {
        const k = (i / 100) * 5;
        pts.push(`${px(k).toFixed(1)},${py(5 * (1 - Math.exp(-k))).toFixed(1)}`);
    }
    const marks = [[1, 3.16], [2, 4.32], [3, 4.75], [5, 4.97]];
    return (
        <svg className="dg" viewBox="0 0 640 240" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d={`M${x0} ${y0} H${x0 + w} M${x0} ${y0} V${y0 - h - 10}`} style={{ fill: "none" }} />
            <path className="line" d={`M${x0} ${py(5)} H${x0 + w}`} style={{ fill: "none", strokeDasharray: "4 4" }} />
            <text className="muted" x={x0 - 8} y={py(5) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>5 V</text>
            <text className="muted" x={x0 - 8} y={y0 + 4} style={{ fontSize: "11px", textAnchor: "end" }}>0</text>
            <polyline className="line accent" points={pts.join(" ")} style={{ fill: "none", strokeWidth: 2 }} />
            {marks.map(([k, v]) => (
                <g key={k}>
                    <circle className="line" cx={px(k)} cy={py(v)} r="4" />
                    <path className="line" d={`M${px(k)} ${y0} V${py(v)}`} style={{ fill: "none", strokeDasharray: "2 3" }} />
                    <text className="mid muted" x={px(k)} y={y0 + 16} style={{ fontSize: "11px" }}>{k}τ</text>
                    <text className="mid" x={px(k)} y={py(v) - 10} style={{ fontSize: "11px" }}>{v} V</text>
                </g>
            ))}
            <text className="muted" x={x0 + w / 2} y="232" style={{ fontSize: "11px", textAnchor: "middle" }}>time, in time constants (τ = R x C)</text>
        </svg>
    );
}

export default {
    id: "rc-curve",
    title: "A capacitor charging through a resistor from a 5 volt supply. The voltage rises quickly at first, then more slowly towards 5 volts: about 3.16 volts after one time constant, 4.32 after two, 4.75 after three and 4.97 after five.",
    Component: RcCurve
};
