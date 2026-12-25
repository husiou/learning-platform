// Unit 5: a voltage divider. Two resistors in series share the supply voltage in proportion to their sizes.
function VoltageDivider() {
    return (
        <svg className="dg" viewBox="0 0 640 250" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <path className="line" d="M120 30 H220 M220 30 V60 M220 100 V140 M220 180 V230 H120 M120 230 V30" style={{ fill: "none" }} />
            <rect className="soft" x="100" y="105" width="40" height="40" />
            <text className="mid mono" x="120" y="130" style={{ fontSize: "13px" }}>9 V</text>
            <rect className="soft" x="190" y="60" width="60" height="40" />
            <text className="mid mono" x="220" y="85" style={{ fontSize: "13px" }}>R1 1k</text>
            <rect className="hl" x="190" y="140" width="60" height="40" />
            <text className="mid mono" x="220" y="165" style={{ fontSize: "13px" }}>R2 2k</text>
            <path className="line" d="M220 120 H320" />
            <circle className="line" cx="320" cy="120" r="4" />
            <text className="accent" x="334" y="116" style={{ fontSize: "14px" }}>Vout = 9 x 2k / (1k + 2k) = 6 V</text>
            <text className="muted" x="334" y="140" style={{ fontSize: "12px" }}>current: 9 V / 3k = 3 mA</text>
            <text className="muted" x="334" y="160" style={{ fontSize: "12px" }}>across R1: 3 V, across R2: 6 V</text>
            <text className="muted" x="334" y="180" style={{ fontSize: "12px" }}>the two voltages add up to the supply</text>
        </svg>
    );
}

export default {
    id: "voltage-divider",
    title: "A voltage divider. A 9 volt supply drives two resistors in series, R1 of 1 kilohm and R2 of 2 kilohms. The current is 9 volts divided by 3 kilohms, which is 3 milliamps. R1 drops 3 volts and R2 drops 6 volts, so the output taken across R2 is 6 volts.",
    Component: VoltageDivider
};
