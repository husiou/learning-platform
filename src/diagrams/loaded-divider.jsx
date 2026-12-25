// Unit 5: loading. A load across the output of a divider pulls the output voltage down.
function LoadedDivider() {
    return (
        <svg className="dg" viewBox="0 0 640 250" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <path className="line" d="M60 30 H220 V60 M220 100 V120 M220 120 H320 V140 M220 120 V140 M220 180 V220 H60 V30 M320 180 V220 H220" style={{ fill: "none" }} />
            <text className="mid mono" x="34" y="130" style={{ fontSize: "13px" }}>10 V</text>
            <rect className="soft" x="190" y="60" width="60" height="40" />
            <text className="mid mono" x="220" y="85" style={{ fontSize: "13px" }}>R1 1k</text>
            <rect className="soft" x="190" y="140" width="60" height="40" />
            <text className="mid mono" x="220" y="165" style={{ fontSize: "13px" }}>R2 2k</text>
            <rect className="hl" x="290" y="140" width="60" height="40" />
            <text className="mid mono" x="320" y="165" style={{ fontSize: "13px" }}>load 2k</text>
            <circle className="line" cx="220" cy="120" r="4" />
            <text className="muted" x="380" y="70" style={{ fontSize: "12px" }}>Node A, the output</text>
            <text className="muted" x="380" y="105" style={{ fontSize: "13px" }}>without the load: 10 x 2k / 3k = 6.67 V</text>
            <text className="accent" x="380" y="130" style={{ fontSize: "13px" }}>with the load: R2 and load in parallel = 1k,</text>
            <text className="accent" x="380" y="150" style={{ fontSize: "13px" }}>so A = 10 x 1k / 2k = 5 V</text>
            <text className="muted" x="380" y="185" style={{ fontSize: "12px" }}>KCL at A: 5 mA in = 2.5 mA + 2.5 mA out</text>
        </svg>
    );
}

export default {
    id: "loaded-divider",
    title: "A voltage divider with a load. A 10 volt supply drives R1 of 1 kilohm and R2 of 2 kilohms in series, and a 2 kilohm load is connected in parallel with R2. Without the load, the output is 6.67 volts. With the load, R2 and the load in parallel make 1 kilohm, so the output falls to 5 volts. Current balance at the output node: 5 milliamps in, 2.5 plus 2.5 milliamps out.",
    Component: LoadedDivider
};
