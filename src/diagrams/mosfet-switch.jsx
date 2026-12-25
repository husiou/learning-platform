// Unit 6: an N-channel MOSFET switching a load, with a gate resistor and a pull-down.
function MosfetSwitch() {
    return (
        <svg className="dg" viewBox="0 0 640 260" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d="M260 20 V60 M260 110 V145 H205 M260 175 V230 M160 230 H320" style={{ fill: "none" }} />
            <path className="line" d="M205 175 H260 M205 160 H235 V175" style={{ fill: "none" }} />
            <path className="line" d="M40 160 H80 M140 160 H190 M160 160 V190 M160 215 V230" style={{ fill: "none" }} />
            <path className="line" d="M190 140 V180 M205 140 V150 M205 155 V165 M205 170 V180" style={{ fill: "none" }} />
            <rect className="soft" x="80" y="148" width="60" height="24" />
            <text className="mid mono" x="110" y="164" style={{ fontSize: "12px" }}>Rg 100</text>
            <rect className="soft" x="148" y="190" width="24" height="25" />
            <text className="muted" x="180" y="206" style={{ fontSize: "11px" }}>pull-down 10k</text>
            <text className="mid mono" x="40" y="148" style={{ fontSize: "12px" }}>3.3 V in</text>
            <rect className="soft" x="230" y="60" width="60" height="50" />
            <text className="mid mono" x="260" y="82" style={{ fontSize: "12px" }}>load</text>
            <text className="mid mono" x="260" y="98" style={{ fontSize: "12px" }}>6 Ω</text>
            <text className="mid mono" x="260" y="12" style={{ fontSize: "12px" }}>+12 V</text>
            <text className="muted" x="272" y="125" style={{ fontSize: "11px" }}>drain</text>
            <text className="muted" x="272" y="205" style={{ fontSize: "11px" }}>source</text>
            <text className="muted" x="172" y="134" style={{ fontSize: "11px" }}>gate</text>
            <text className="accent" x="360" y="70" style={{ fontSize: "13px" }}>no DC gate current</text>
            <text className="accent" x="360" y="90" style={{ fontSize: "13px" }}>on when Vgs is well above Vth</text>
            <text className="muted" x="360" y="120" style={{ fontSize: "12px" }}>Rg slows the gate edge a little,</text>
            <text className="muted" x="360" y="136" style={{ fontSize: "12px" }}>the pull-down keeps it off</text>
            <text className="muted" x="360" y="152" style={{ fontSize: "12px" }}>when the input floats</text>
        </svg>
    );
}

export default {
    id: "mosfet-switch",
    title: "An N-channel MOSFET switching a 6 ohm load from 12 volts. A 3.3 volt control signal goes through a 100 ohm gate resistor to the gate, with a 10 kilohm pull-down from gate to ground. The source is grounded and the drain connects to the load. No steady current flows into the gate.",
    Component: MosfetSwitch
};
