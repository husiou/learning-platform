// Unit 6: a diode's current against voltage, drawn from the Shockley equation.
function DiodeCurve() {
    const x0 = 300, y0 = 190, w = 500, h = 160; // v from -1 to 1 V, i from 0 to 50 mA
    const px = (v) => x0 + (v / 1) * (w / 2);
    const py = (mA) => y0 - (mA / 50) * h;
    const is = 1e-13, n = 1, vt = 0.02585;
    const cur = (v) => Math.min(50, is * (Math.exp(v / (n * vt)) - 1) * 1000);
    const pts = [];
    for (let i = 0; i <= 200; i++) {
        const v = -1 + i / 100;
        const c = cur(v);
        if (c < 50) pts.push(`${px(v).toFixed(1)},${py(c).toFixed(1)}`);
    }
    const vTop = n * vt * Math.log(50 / 1000 / is + 1);
    pts.push(`${px(vTop).toFixed(1)},${py(50).toFixed(1)}`);
    return (
        <svg className="dg" viewBox="0 0 640 240" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d={`M${px(-1)} ${y0} H${px(1)} M${x0} ${y0 + 6} V${py(50) - 6}`} style={{ fill: "none" }} />
            <polyline className="line accent" points={pts.join(" ")} style={{ fill: "none", strokeWidth: 2 }} />
            <path className="line" d={`M${px(0.7)} ${y0} V${py(cur(0.7))}`} style={{ fill: "none", strokeDasharray: "3 3" }} />
            <text className="mid" x={px(0.7)} y={y0 + 16} style={{ fontSize: "11px" }}>0.7 V</text>
            <text className="muted" x={px(-0.5)} y={y0 - 8} style={{ fontSize: "12px", textAnchor: "middle" }}>reverse: almost no current</text>
            <text className="accent" x={x0 + 14} y={py(42)} style={{ fontSize: "12px" }}>forward: current rises</text>
            <text className="accent" x={x0 + 14} y={py(42) + 16} style={{ fontSize: "12px" }}>steeply near 0.7 V</text>
            <text className="muted" x={x0 - 8} y={py(50) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>50 mA</text>
            <text className="muted" x={x0 - 8} y={y0 + 4} style={{ fontSize: "11px", textAnchor: "end" }}>0</text>
            <text className="muted" x={px(0)} y="232" style={{ fontSize: "11px", textAnchor: "middle" }}>voltage across the diode</text>
        </svg>
    );
}

export default {
    id: "diode-curve",
    title: "A diode's current against voltage. For negative voltage almost no current flows. For positive voltage the current stays tiny until about 0.7 volts, then rises very steeply, so the voltage across a conducting diode stays near 0.7 volts.",
    Component: DiodeCurve
};
