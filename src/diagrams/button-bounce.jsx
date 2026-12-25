// Unit 7: the sampled signal of one button press with contact bounce, drawn from the same data the lesson counts.
import { BOUNCY_PRESS } from "../sim/gpio.js";

function ButtonBounce() {
    const x0 = 50, w = 540, yHigh = 40, yLow = 130;
    const n = BOUNCY_PRESS.length;
    const px = (i) => x0 + (i / n) * w;
    const py = (c) => (c === "1" ? yHigh : yLow);
    let d = `M${px(0)} ${py(BOUNCY_PRESS[0])}`;
    for (let i = 1; i < n; i++) {
        if (BOUNCY_PRESS[i] !== BOUNCY_PRESS[i - 1]) d += ` H${px(i)} V${py(BOUNCY_PRESS[i])}`;
    }
    d += ` H${px(n)}`;
    return (
        <svg className="dg" viewBox="0 0 640 220" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line accent" d={d} style={{ fill: "none", strokeWidth: 2 }} />
            <text className="muted" x={x0 - 8} y={yHigh + 4} style={{ fontSize: "11px", textAnchor: "end" }}>high</text>
            <text className="muted" x={x0 - 8} y={yLow + 4} style={{ fontSize: "11px", textAnchor: "end" }}>low</text>
            <path className="line" d={`M${px(4)} ${yLow + 14} V${yLow + 26} M${px(11)} ${yLow + 14} V${yLow + 26} M${px(4)} ${yLow + 20} H${px(11)}`} style={{ fill: "none" }} />
            <text className="mid" x={(px(4) + px(11)) / 2} y={yLow + 40} style={{ fontSize: "11px" }}>bounce, about 7 ms</text>
            <text className="muted" x={px(30)} y={yLow - 12} style={{ fontSize: "11px" }}>held down, settled low</text>
            <text className="muted" x={px(51)} y={yHigh - 8} style={{ fontSize: "11px" }}>release also bounces</text>
            <text className="muted" x={x0 + w / 2} y="212" style={{ fontSize: "11px", textAnchor: "middle" }}>time, one sample per millisecond (pull-up: pressed reads low)</text>
        </svg>
    );
}

export default {
    id: "button-bounce",
    title: "The sampled signal of one button press with a pull-up resistor. The line is high, then flips between high and low for about 7 milliseconds as the contacts bounce, settles low while the button is held, and bounces again briefly on release before returning high.",
    Component: ButtonBounce
};
