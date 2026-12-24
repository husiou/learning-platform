// PC basics, CPUs: how long eight equal tasks take as the number of cores grows. Bars come from taskTime.
import { taskTime } from "../sim/pc.js";

const TASKS = 8;
const MINUTES = 2;
const CORES = [1, 2, 4, 8, 16];

function CoreScaling() {
    const worst = taskTime(TASKS, MINUTES, 1);
    return (
        <svg className="dg" viewBox="0 0 560 250" aria-hidden="true" style={{ maxWidth: "36rem" }}>
            <text className="muted" x="40" y="22" style={{ fontSize: "11px" }}>{`${TASKS} equal tasks of ${MINUTES} minutes each, all able to run at the same time`}</text>
            {CORES.map((cores, i) => {
                const t = taskTime(TASKS, MINUTES, cores);
                const y = 40 + i * 40;
                const width = (t / worst) * 330;
                return (
                    <g key={cores}>
                        <text className="end" x="100" y={y + 17}>{cores === 1 ? "1 core" : `${cores} cores`}</text>
                        <rect className={cores === 16 ? "box" : "hl"} x="110" y={y} width={width} height="26" />
                        <text x={116 + width} y={y + 18} className="mono" style={{ fontSize: "12px" }}>{`${t} min`}</text>
                    </g>
                );
            })}
            <text className="muted" x="110" y="244" style={{ fontSize: "11px" }}>16 cores is no faster than 8: there are only 8 tasks to share out.</text>
        </svg>
    );
}

export default {
    id: "core-scaling",
    title: "A bar chart of how long eight equal two-minute tasks take on 1, 2, 4, 8 and 16 cores: 16, 8, 4, 2 and 2 minutes. Doubling the cores halves the time until there are more cores than tasks, and then more cores stop helping.",
    Component: CoreScaling
};
