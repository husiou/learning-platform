// Unit 3: the loop a processor repeats. The program counter picks an instruction in memory, the control
// unit decodes it, the registers and ALU execute it, and the PC moves on (or jumps).
function FetchDecodeExecute() {
    return (
        <svg className="dg" viewBox="0 0 640 250" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <text className="muted" x="20" y="22" style={{ fontSize: "11px" }}>Instruction memory</text>
            {["LI r1, 5", "LI r2, 3", "ADD r3, r1, r2", "HALT"].map((t, i) => (
                <g key={t}>
                    <rect className={i === 2 ? "hl" : "soft"} x="20" y={32 + i * 34} width="150" height="30" />
                    <text className="mono muted" x="28" y={52 + i * 34} style={{ fontSize: "11px" }}>{i}</text>
                    <text className="mono" x="48" y={52 + i * 34} style={{ fontSize: "12px" }}>{t}</text>
                </g>
            ))}
            <rect className="soft" x="20" y="178" width="80" height="44" />
            <text className="mid" x="60" y="196" style={{ fontSize: "11px" }}>PC</text>
            <text className="mid mono accent" x="60" y="214" style={{ fontSize: "14px" }}>2</text>
            <path className="line" d="M100 200 H180 V114 H172" />
            <text className="muted" x="184" y="160" style={{ fontSize: "11px" }}>1 fetch</text>

            <path className="line" d="M172 114 H250" />
            <rect className="soft" x="250" y="84" width="120" height="60" />
            <text className="mid" x="310" y="110">Control</text>
            <text className="mid muted" x="310" y="128" style={{ fontSize: "11px" }}>2 decode</text>

            <path className="line" d="M370 114 H430" />
            <rect className="soft" x="430" y="34" width="190" height="62" />
            <text className="mid" x="525" y="58">Registers</text>
            <text className="mid mono muted" x="525" y="78" style={{ fontSize: "11px" }}>r1=5  r2=3  r3=?</text>
            <rect className="hl" x="430" y="120" width="190" height="52" />
            <text className="mid" x="525" y="144">ALU</text>
            <text className="mid muted" x="525" y="160" style={{ fontSize: "11px" }}>3 execute: 5 + 3</text>
            <path className="line" d="M525 96 V120" />

            <path className="line" d="M525 172 V232 H60 V222" />
            <text className="muted" x="250" y="226" style={{ fontSize: "11px" }}>4 PC becomes 3 (next instruction), or a branch target</text>
        </svg>
    );
}

export default {
    id: "fetch-decode-execute",
    title: "The loop a processor repeats. The program counter, here holding 2, selects the instruction ADD r3, r1, r2 from instruction memory. The control unit decodes it. The registers supply 5 and 3 to the ALU, which adds them. Then the program counter moves on to 3, or to a branch target.",
    Component: FetchDecodeExecute
};
