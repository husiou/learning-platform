// Unit 3: memory is a row of words, each with a byte address that goes up by 4.
function MemoryWords() {
    const words = [
        { addr: 0, v: "?" }, { addr: 4, v: "?" }, { addr: 8, v: "21" }, { addr: 12, v: "42" }
    ];
    return (
        <svg className="dg" viewBox="0 0 640 190" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <text className="muted" x="20" y="22" style={{ fontSize: "11px" }}>Memory: one word (4 bytes) per box, the address is a byte number</text>
            {words.map((w, i) => (
                <g key={w.addr}>
                    <rect className={w.addr === 8 ? "hl" : w.addr === 12 ? "hl" : "soft"} x={30 + i * 140} y="40" width="128" height="50" />
                    <text className="mid mono" x={94 + i * 140} y="72" style={{ fontSize: "16px" }}>{w.v}</text>
                    <text className="mid mono muted" x={94 + i * 140} y="112" style={{ fontSize: "12px" }}>address {w.addr}</text>
                </g>
            ))}
            <text className="muted" x="20" y="152" style={{ fontSize: "12px" }}>lw x5, 8(x10) with x10 = 0 reads address 0 + 8, the word holding 21.</text>
            <text className="muted" x="20" y="172" style={{ fontSize: "12px" }}>sw x5, 12(x10) writes x5 (42) to address 0 + 12.</text>
        </svg>
    );
}

export default {
    id: "memory-words",
    title: "Four memory words side by side at addresses 0, 4, 8 and 12. The word at address 8 holds 21 and the word at 12 holds 42. The load instruction lw x5, 8(x10) with x10 equal to 0 reads address 8. The store sw x5, 12(x10) writes 42 to address 12.",
    Component: MemoryWords
};
