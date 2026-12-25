// Unit 4: an array in memory, and a pointer that holds the address of one element.
function PointerArray() {
    const cells = [10, 20, 30, 40];
    return (
        <svg className="dg" viewBox="0 0 640 200" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <text className="muted" x="30" y="20" style={{ fontSize: "11px" }}>int a[4], each int is 4 bytes, a starts at address 4096</text>
            {cells.map((v, i) => (
                <g key={i}>
                    <rect className={i === 1 ? "hl" : "soft"} x={30 + i * 120} y="34" width="110" height="46" />
                    <text className="mid mono" x={85 + i * 120} y="63" style={{ fontSize: "16px" }}>{v}</text>
                    <text className="mid mono muted" x={85 + i * 120} y="98" style={{ fontSize: "11px" }}>a[{i}]</text>
                    <text className="mid mono muted" x={85 + i * 120} y="114" style={{ fontSize: "11px" }}>{4096 + i * 4}</text>
                </g>
            ))}
            <rect className="soft" x="30" y="146" width="120" height="40" />
            <text className="mid mono" x="90" y="164" style={{ fontSize: "12px" }}>int *p</text>
            <text className="mid mono accent" x="90" y="179" style={{ fontSize: "11px" }}>4100</text>
            <path className="line" d="M150 166 H245 V82" />
            <text className="muted" x="262" y="166" style={{ fontSize: "12px" }}>p = &amp;a[1], so *p is 20 and p + 1 is 4104 (a[2])</text>
        </svg>
    );
}

export default {
    id: "pointer-array",
    title: "An array of four 4-byte integers, 10, 20, 30 and 40, at addresses 4096, 4100, 4104 and 4108. A pointer p holds the address 4100, which is the address of the second element, a[1]. Dereferencing p gives 20, and p plus one is address 4104, the third element.",
    Component: PointerArray
};
