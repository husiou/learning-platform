// Unit 4: a mask keeps the bits you want and clears the rest. Here: the middle 3 bits of an 8-bit value.
function BitMask() {
    const rows = [
        { label: "x", bits: "10110101", note: "x" },
        { label: "mask", bits: "00111000", note: "0x38" },
        { label: "x & mask", bits: "00110000", note: "keeps bits 5, 4, 3" },
        { label: ">> 3", bits: "00000110", note: "the field, as a plain number: 6" }
    ];
    return (
        <svg className="dg" viewBox="0 0 640 190" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <text className="muted" x="130" y="16" style={{ fontSize: "10px" }}>bit 7</text>
            <text className="muted" x="320" y="16" style={{ fontSize: "10px" }}>bit 0</text>
            {rows.map((r, i) => (
                <g key={r.label}>
                    <text className="mid muted" x="20" y={52 + i * 36} style={{ fontSize: "13px", textAnchor: "start" }}>{r.label}</text>
                    {r.bits.split("").map((b, k) => {
                        const inField = (r.label === "mask" || r.label === "x & mask") && k >= 2 && k <= 4;
                        return (
                            <g key={k}>
                                <rect className={inField ? "hl" : "soft"} x={130 + k * 26} y={32 + i * 36} width="24" height="28" />
                                <text className="mid mono" x={142 + k * 26} y={51 + i * 36} style={{ fontSize: "14px" }}>{b}</text>
                            </g>
                        );
                    })}
                    <text className="muted" x="350" y={52 + i * 36} style={{ fontSize: "12px" }}>{r.note}</text>
                </g>
            ))}
        </svg>
    );
}

export default {
    id: "bit-mask",
    title: "Extracting a 3-bit field from an 8-bit value. x is 10110101. The mask 00111000, which is hexadecimal 38, has ones over bits 5, 4 and 3. x AND mask gives 00110000, which keeps just those bits. Shifting right by 3 moves the field down to give 00000110, which is the number 6.",
    Component: BitMask
};
