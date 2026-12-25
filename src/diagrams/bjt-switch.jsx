// Unit 6: an NPN transistor switching a lamp from a 5 V logic signal.
function BjtSwitch() {
    return (
        <svg className="dg" viewBox="0 0 640 260" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d="M220 20 V60 M220 110 V150 M220 190 V230" style={{ fill: "none" }} />
            <path className="line" d="M60 150 H100 M160 150 H190" style={{ fill: "none" }} />
            <path className="line" d="M190 130 V170 M190 142 L220 125 M190 158 L220 175" style={{ fill: "none" }} />
            <path className="line" d="M220 125 V110 M220 175 V190" style={{ fill: "none" }} />
            <path className="line" d="M205 168 L220 175 L212 162" style={{ fill: "none" }} />
            <rect className="soft" x="100" y="138" width="60" height="24" />
            <text className="mid mono" x="130" y="154" style={{ fontSize: "12px" }}>RB 390</text>
            <text className="mid mono" x="60" y="140" style={{ fontSize: "12px" }}>5 V in</text>
            <rect className="soft" x="190" y="60" width="60" height="50" />
            <text className="mid mono" x="220" y="82" style={{ fontSize: "12px" }}>lamp</text>
            <text className="mid mono" x="220" y="98" style={{ fontSize: "12px" }}>120 Ω</text>
            <text className="mid mono" x="220" y="12" style={{ fontSize: "12px" }}>+12 V</text>
            <path className="line" d="M200 230 H240" style={{ fill: "none" }} />
            <text className="muted" x="250" y="236" style={{ fontSize: "12px" }}>0 V</text>
            <text className="muted" x="232" y="124" style={{ fontSize: "11px" }}>collector</text>
            <text className="muted" x="232" y="190" style={{ fontSize: "11px" }}>emitter</text>
            <text className="accent" x="340" y="70" style={{ fontSize: "13px" }}>on: base current 11 mA</text>
            <text className="accent" x="340" y="90" style={{ fontSize: "13px" }}>lamp current 98 mA</text>
            <text className="muted" x="340" y="115" style={{ fontSize: "12px" }}>transistor drop 0.2 V,</text>
            <text className="muted" x="340" y="131" style={{ fontSize: "12px" }}>so it dissipates about 20 mW</text>
            <text className="muted" x="340" y="165" style={{ fontSize: "12px" }}>off (input 0 V): no base current,</text>
            <text className="muted" x="340" y="181" style={{ fontSize: "12px" }}>no lamp current</text>
        </svg>
    );
}

export default {
    id: "bjt-switch",
    title: "An NPN transistor used as a switch. A 5 volt logic signal goes through a 390 ohm base resistor to the base. The collector connects to a 120 ohm lamp whose other end is at 12 volts, and the emitter is grounded. When on, the base current is about 11 milliamps and the lamp current about 98 milliamps, with the transistor dropping 0.2 volts. When the input is 0 volts, no current flows.",
    Component: BjtSwitch
};
