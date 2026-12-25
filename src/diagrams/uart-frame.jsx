// Unit 7: one UART frame (8N1) carrying the letter A, drawn from the same frame helper the lesson uses.
import { uartFrame } from "../sim/serial.js";

function UartFrame() {
    const bits = uartFrame(0x41);
    const x0 = 70, bw = 46, yHigh = 40, yLow = 100;
    const labels = ["start", "1", "0", "0", "0", "0", "0", "1", "0", "stop"];
    let d = `M${x0 - 40} ${yHigh}`;
    let level = 1;
    bits.forEach((b, i) => {
        const x = x0 + i * bw;
        if (b !== level) d += ` H${x} V${b ? yHigh : yLow}`;
        level = b;
    });
    d += ` H${x0 + bits.length * bw + 40}`;
    return (
        <svg className="dg" viewBox="0 0 640 190" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line accent" d={d} style={{ fill: "none", strokeWidth: 2 }} />
            {bits.map((b, i) => (
                <g key={i}>
                    <path className="line" d={`M${x0 + i * bw} ${yLow + 12} V${yLow + 20}`} style={{ fill: "none" }} />
                    <text className="mid mono" x={x0 + i * bw + bw / 2} y={yLow + 38} style={{ fontSize: "12px" }}>{labels[i]}</text>
                </g>
            ))}
            <path className="line" d={`M${x0 + bits.length * bw} ${yLow + 12} V${yLow + 20}`} style={{ fill: "none" }} />
            <text className="muted" x={x0 + bw * 5} y={yLow + 64} style={{ fontSize: "12px", textAnchor: "middle" }}>8 data bits, least significant first: 0x41 is the letter A (01000001)</text>
            <text className="muted" x="20" y="30" style={{ fontSize: "11px" }}>idle high</text>
            <text className="muted" x={x0 + bw * 10 + 6} y="30" style={{ fontSize: "11px" }}>idle</text>
        </svg>
    );
}

export default {
    id: "uart-frame",
    title: "One UART frame carrying the letter A. The line idles high, drops low for the start bit, then sends the eight data bits 1, 0, 0, 0, 0, 0, 1, 0 least significant bit first, and ends with a high stop bit before returning to idle.",
    Component: UartFrame
};
