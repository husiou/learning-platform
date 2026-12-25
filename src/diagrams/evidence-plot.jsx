// Unit 8: measured error at several speeds against the ±1% criterion, drawn from the verification helper.
import { errorPct } from "../sim/verify.js";

const SPEEDS = [5, 10, 13, 20, 25, 30, 37, 40, 43];

function EvidencePlot() {
    const x0 = 70, y0 = 105, w = 480, h = 70; // y: -1.5 to +1.5 percent
    const px = (kmh) => x0 + ((kmh - 0) / 45) * w;
    const py = (e) => y0 - (e / 1.5) * h;
    return (
        <svg className="dg" viewBox="0 0 640 230" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <rect className="soft" x={x0} y={py(1)} width={w} height={py(-1) - py(1)} style={{ opacity: 0.5 }} />
            <path className="line" d={`M${x0} ${y0} H${x0 + w}`} style={{ fill: "none" }} />
            <path className="line" d={`M${x0} ${py(1)} H${x0 + w} M${x0} ${py(-1)} H${x0 + w}`} style={{ fill: "none", strokeDasharray: "4 4" }} />
            <text className="muted" x={x0 - 8} y={py(1) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>+1%</text>
            <text className="muted" x={x0 - 8} y={y0 + 4} style={{ fontSize: "11px", textAnchor: "end" }}>0</text>
            <text className="muted" x={x0 - 8} y={py(-1) + 4} style={{ fontSize: "11px", textAnchor: "end" }}>−1%</text>
            {SPEEDS.map((v) => (
                <g key={v}>
                    <circle className="line accent" cx={px(v)} cy={py(errorPct(v))} r="4" />
                    <text className="muted" x={px(v)} y={y0 + 82} style={{ fontSize: "11px", textAnchor: "middle" }}>{v}</text>
                </g>
            ))}
            <text className="muted" x={x0 + w / 2} y={y0 + 100} style={{ fontSize: "11px", textAnchor: "middle" }}>true speed, km/h (each dot is one test run)</text>
            <text className="accent" x={x0 + 8} y={py(1) - 8} style={{ fontSize: "12px" }}>criterion: within ±1%, every dot inside the band</text>
        </svg>
    );
}

export default {
    id: "evidence-plot",
    title: "Measured error at nine test speeds from 5 to 43 kilometres per hour, plotted against the band of plus or minus 1 percent. Every point is within about 0.2 percent of zero, well inside the band.",
    Component: EvidencePlot
};
