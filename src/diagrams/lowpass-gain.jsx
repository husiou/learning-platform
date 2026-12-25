// Unit 5: gain of an RC low-pass filter against frequency (log axis), drawn from the formula.
function LowpassGain() {
    const fc = 1591.5; // R = 1 kOhm, C = 100 nF
    const x0 = 60, y0 = 190, w = 480, h = 150; // 10 Hz to 100 kHz, gain 0 to 1
    const px = (f) => x0 + ((Math.log10(f) - 1) / 4) * w;
    const py = (g) => y0 - g * h;
    const gain = (f) => 1 / Math.sqrt(1 + (f / fc) ** 2);
    const pts = [];
    for (let i = 0; i <= 100; i++) {
        const f = 10 ** (1 + (i / 100) * 4);
        pts.push(`${px(f).toFixed(1)},${py(gain(f)).toFixed(1)}`);
    }
    const ticks = [[10, "10"], [100, "100"], [1000, "1k"], [10000, "10k"], [100000, "100k"]];
    return (
        <svg className="dg" viewBox="0 0 640 240" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d={`M${x0} ${y0} H${x0 + w} M${x0} ${y0} V${py(1) - 6}`} style={{ fill: "none" }} />
            <polyline className="line accent" points={pts.join(" ")} style={{ fill: "none", strokeWidth: 2 }} />
            <path className="line" d={`M${px(fc)} ${y0} V${py(0.707)} H${x0}`} style={{ fill: "none", strokeDasharray: "3 3" }} />
            <circle className="line" cx={px(fc)} cy={py(0.707)} r="4" />
            <text className="muted" x={x0 - 8} y={py(1) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>1</text>
            <text className="muted" x={x0 - 8} y={py(0.707) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>0.707</text>
            <text className="muted" x={x0 - 8} y={y0 + 4} style={{ fontSize: "11px", textAnchor: "end" }}>0</text>
            {ticks.map(([f, label]) => (
                <text key={f} className="muted" x={px(f)} y={y0 + 16} style={{ fontSize: "11px", textAnchor: "middle" }}>{label}</text>
            ))}
            <text className="accent" x={px(fc) + 10} y={py(0.707) - 12} style={{ fontSize: "12px" }}>cutoff 1.59 kHz</text>
            <text className="muted" x={x0 + w / 2} y="232" style={{ fontSize: "11px", textAnchor: "middle" }}>frequency in hertz (R = 1 kΩ, C = 100 nF)</text>
        </svg>
    );
}

export default {
    id: "lowpass-gain",
    title: "Gain of an RC low-pass filter with R of 1 kilohm and C of 100 nanofarads, against frequency on a log axis. The gain is close to 1 at low frequency, falls to 0.707 at the cutoff of 1.59 kilohertz, and keeps falling above it.",
    Component: LowpassGain
};
