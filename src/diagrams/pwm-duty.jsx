// Unit 7: three PWM duty cycles from a timer with top = 249, drawn from the same waveform helper the lesson uses.
import { duty, waveform } from "../sim/pwm.js";

function PwmDuty() {
    const top = 249;
    const rows = [25, 125, 200];
    const x0 = 120, w = 400, rowH = 60;
    return (
        <svg className="dg" viewBox="0 0 640 230" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            {rows.map((compare, r) => {
                const wave = waveform(compare, top, 2);
                const y1 = 30 + r * rowH, y0 = y1 + 32;
                const n = wave.length;
                let d = `M${x0} ${wave[0] ? y1 : y0}`;
                for (let i = 1; i < n; i++) if (wave[i] !== wave[i - 1]) d += ` H${x0 + (i / n) * w} V${wave[i] ? y1 : y0}`;
                d += ` H${x0 + w}`;
                const d2 = duty(compare, top);
                return (
                    <g key={compare}>
                        <path className="line accent" d={d} style={{ fill: "none", strokeWidth: 2 }} />
                        <text className="mid mono" x="58" y={y1 + 20} style={{ fontSize: "12px" }}>compare {compare}</text>
                        <text className="muted" x={x0 + w + 12} y={y1 + 14} style={{ fontSize: "12px" }}>{Math.round(d2 * 100)}% high</text>
                        <text className="muted" x={x0 + w + 12} y={y1 + 30} style={{ fontSize: "12px" }}>average {(d2 * 3.3).toFixed(2)} V</text>
                    </g>
                );
            })}
            <text className="muted" x={x0 + w / 2} y="222" style={{ fontSize: "11px", textAnchor: "middle" }}>two periods of 1 ms each; the pin is high while the counter is below the compare value</text>
        </svg>
    );
}

export default {
    id: "pwm-duty",
    title: "Three PWM signals with the same 1 millisecond period but different compare values. A compare value of 25 out of 250 gives 10 percent high and an average of 0.33 volts. 125 gives 50 percent and 1.65 volts. 200 gives 80 percent and 2.64 volts.",
    Component: PwmDuty
};
