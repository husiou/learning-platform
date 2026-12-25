// Unit 6: a non-inverting op-amp amplifier and its gain.
function OpampAmplifier() {
    return (
        <svg className="dg" viewBox="0 0 640 250" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line soft" d="M200 60 V160 L320 110 Z" style={{ fill: "none" }} />
            <text className="mid" x="212" y="92" style={{ fontSize: "16px" }}>+</text>
            <text className="mid" x="212" y="142" style={{ fontSize: "16px" }}>−</text>
            <path className="line" d="M60 84 H200 M320 110 H420 M360 110 V200 H300 M240 200 H150 V134 H200" style={{ fill: "none" }} />
            <rect className="hl" x="240" y="188" width="60" height="24" />
            <text className="mid mono" x="270" y="204" style={{ fontSize: "12px" }}>Rf 10k</text>
            <path className="line" d="M150 134 H100 V150 M100 190 V225 M85 225 H115" style={{ fill: "none" }} />
            <rect className="hl" x="88" y="150" width="24" height="40" />
            <text className="mid mono" x="64" y="174" style={{ fontSize: "12px", textAnchor: "end" }}>Rg 1k</text>
            <text className="mid mono" x="60" y="74" style={{ fontSize: "12px" }}>Vin</text>
            <text className="mid mono" x="420" y="100" style={{ fontSize: "12px" }}>Vout</text>
            <text className="accent" x="450" y="70" style={{ fontSize: "13px" }}>gain = 1 + Rf / Rg</text>
            <text className="accent" x="450" y="90" style={{ fontSize: "13px" }}>= 1 + 10k / 1k = 11</text>
            <text className="muted" x="450" y="145" style={{ fontSize: "12px" }}>feedback holds − equal to +,</text>
            <text className="muted" x="450" y="161" style={{ fontSize: "12px" }}>so the divider Rf, Rg sees Vin</text>
            <text className="muted" x="450" y="177" style={{ fontSize: "12px" }}>and Vout = Vin x 11</text>
        </svg>
    );
}

export default {
    id: "opamp-amplifier",
    title: "A non-inverting op-amp amplifier. The input signal goes to the plus input. A feedback resistor Rf of 10 kilohms runs from the output to the minus input, and a resistor Rg of 1 kilohm runs from the minus input to ground. The gain is 1 plus Rf over Rg, which is 11.",
    Component: OpampAmplifier
};
