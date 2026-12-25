// Unit 8: a 20 hour budget as bars, and the same plan scaled from a person's own past overrun.
import { scaled, sum } from "../sim/project.js";

const PHASES = ["requirements", "design", "build", "test", "write-up"];
const BUDGET = [2, 3, 8, 4, 3];
const ESTIMATE = [1, 2, 5, 2, 1.5];

function Bar({ hours, y, scale, label, note }) {
    let x = 130;
    return (
        <g>
            <text className="mid mono" x="64" y={y + 18} style={{ fontSize: "12px" }}>{label}</text>
            {hours.map((h, i) => {
                const w = h * scale;
                const rect = (
                    <g key={PHASES[i]}>
                        <rect className={i === 2 ? "hl" : "soft"} x={x} y={y} width={w} height="30" />
                        <text className="mid mono" x={x + w / 2} y={y + 19} style={{ fontSize: "10px" }}>{h}</text>
                    </g>
                );
                x += w;
                return rect;
            })}
            <text className="muted" x={x + 10} y={y + 19} style={{ fontSize: "12px" }}>{note}</text>
        </g>
    );
}

function TimeBudget() {
    const scale = 20;
    const factor = 1.6;
    const scaledHours = ESTIMATE.map((h) => Math.round(h * factor * 100) / 100);
    return (
        <svg className="dg" viewBox="0 0 640 210" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <Bar hours={BUDGET} y={30} scale={scale} label="budget" note={`${sum(BUDGET)} h`} />
            <Bar hours={ESTIMATE} y={90} scale={scale} label="my guess" note={`${sum(ESTIMATE)} h`} />
            <Bar hours={scaledHours} y={150} scale={scale} label="guess x 1.6" note={`${scaled(ESTIMATE, factor).toFixed(1)} h`} />
            <text className="muted" x="130" y="20" style={{ fontSize: "11px" }}>requirements, design, build (shaded), test, write-up; hours in each block</text>
        </svg>
    );
}

export default {
    id: "time-budget",
    title: "Three bars of hours across five phases: requirements, design, build, test and write-up. The 20 hour budget splits 2, 3, 8, 4 and 3. A first guess of the work totals 11.5 hours. Scaling that guess by 1.6, from how much similar past work overran, gives 18.4 hours, which just fits inside the budget.",
    Component: TimeBudget
};
