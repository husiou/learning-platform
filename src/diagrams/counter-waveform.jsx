// Unit 7: the same 18-edge test run on a saturating counter and on a buggy one that wraps, drawn from the simulator.
import { TESTS, runCounter } from "../sim/tb.js";

function CounterWaveform() {
    const steps = TESTS.find((t) => t.name === "seventeen counts").steps;
    const good = runCounter(steps, false);
    const bad = runCounter(steps, true);
    const x0 = 70, y0 = 170, w = 470, h = 130;
    const n = steps.length;
    const px = (i) => x0 + (i / n) * w;
    const py = (v) => y0 - (v / 15) * h;
    const path = (vals) => {
        let d = `M${px(0)} ${py(vals[0])}`;
        for (let i = 1; i < n; i++) d += ` H${px(i)} V${py(vals[i])}`;
        return d + ` H${px(n)}`;
    };
    return (
        <svg className="dg" viewBox="0 0 640 230" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d={`M${x0} ${y0} H${x0 + w} M${x0} ${y0} V${py(15) - 8}`} style={{ fill: "none" }} />
            <path className="line" d={`M${x0} ${py(15)} H${x0 + w}`} style={{ fill: "none", strokeDasharray: "3 4" }} />
            <path className="line accent" d={path(good)} style={{ fill: "none", strokeWidth: 2 }} />
            <path className="line" d={path(bad)} style={{ fill: "none", strokeWidth: 2, strokeDasharray: "5 3" }} />
            <text className="muted" x={x0 - 8} y={py(15) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>15</text>
            <text className="muted" x={x0 - 8} y={y0 + 4} style={{ fontSize: "11px", textAnchor: "end" }}>0</text>
            <text className="accent" x={px(n) - 160} y={py(15) - 8} style={{ fontSize: "12px" }}>correct: holds at 15</text>
            <text className="mid" x={px(n) - 150} y={py(6)} style={{ fontSize: "12px" }}>buggy: wraps to 0, 1</text>
            <text className="muted" x={x0 + w / 2} y="214" style={{ fontSize: "11px", textAnchor: "middle" }}>clock edge number: reset, then 17 counts</text>
        </svg>
    );
}

export default {
    id: "counter-waveform",
    title: "The count of two counters over reset and 17 enabled clock edges. The correct saturating counter climbs to 15 and then holds at 15. The buggy counter climbs to 15, then wraps to 0 and 1. A test that only counted five times would not see any difference.",
    Component: CounterWaveform
};
