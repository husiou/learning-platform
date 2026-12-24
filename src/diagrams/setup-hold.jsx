// Unit 2, lesson 4: setup and hold windows around a rising clock edge.
function SetupHold() {
    const edge = 250;
    return (
        <svg className="dg" viewBox="0 0 560 250" aria-hidden="true" style={{ maxWidth: "38rem" }}>
            {/* the forbidden window */}
            <rect x={edge - 70} y="14" width="110" height="170" fill="color-mix(in srgb, var(--accent) 12%, var(--surface))" stroke="var(--accent)" strokeDasharray="4 3" />
            <text className="accent mid" x={edge - 35} y="30" style={{ fontSize: "11px" }}>setup</text>
            <text className="accent mid" x={edge + 15} y="30" style={{ fontSize: "11px", display: "none" }}>hold</text>
            <path className="line" d={`M${edge} 14 V184`} style={{ strokeDasharray: "3 3" }} />
            <text className="accent mid" x={edge + 20} y="30" style={{ fontSize: "11px" }}>hold</text>
            {/* clock */}
            <text className="end" x="92" y="70">Clock</text>
            <path className="line" d={`M100 80 H${edge} V56 H500`} />
            {/* D that is stable: changes well before the window */}
            <text className="end" x="92" y="130">D (stable)</text>
            <path className="line" d={`M100 146 H120 L128 126 H500`} />
            {/* D that changes inside the window */}
            <text className="end" x="92" y="190">D (too late)</text>
            <path className="line" d={`M100 206 H${edge - 14} L${edge - 6} 186 H500`} style={{ strokeDasharray: "5 3" }} />
            <text className="muted" x="100" y="238" style={{ fontSize: "11px" }}>D must be steady from the setup time before the edge to the hold time after it.</text>
            {/* dimension for setup */}
            <path className="line" d={`M${edge - 70} 100 H${edge}`} />
            <text className="mid muted" x={edge - 35} y="96" style={{ fontSize: "10px" }}>t_setup</text>
            <path className="line" d={`M${edge} 100 H${edge + 40}`} />
            <text className="mid muted" x={edge + 20} y="96" style={{ fontSize: "10px" }}>t_hold</text>
        </svg>
    );
}

export default {
    id: "setup-hold",
    title: "A timing diagram around a rising clock edge. A shaded window starts a setup time before the edge and ends a hold time after it. One version of D changes well before the window and is safe. A second version of D changes inside the window, which can make the flip-flop capture an unpredictable value.",
    Component: SetupHold
};
