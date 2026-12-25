// Unit 3: memory is cut into blocks, and each block can go in only one cache line.
function CacheLines() {
    const blocks = [0, 1, 2, 3, 4];
    return (
        <svg className="dg" viewBox="0 0 640 230" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <text className="muted" x="20" y="20" style={{ fontSize: "11px" }}>Main memory: blocks of 4 words</text>
            {blocks.map((b) => (
                <g key={b}>
                    <rect className={b === 0 || b === 4 ? "hl" : "soft"} x="20" y={30 + b * 36} width="190" height="30" />
                    <text className="mid mono" x="115" y={50 + b * 36} style={{ fontSize: "12px" }}>block {b}: words {b * 4}-{b * 4 + 3}</text>
                </g>
            ))}
            <text className="muted" x="390" y="20" style={{ fontSize: "11px" }}>Cache: 4 lines</text>
            {[0, 1, 2, 3].map((l) => (
                <g key={l}>
                    <rect className={l === 0 ? "hl" : "soft"} x="390" y={30 + l * 36} width="120" height="30" />
                    <text className="mid mono" x="450" y={50 + l * 36} style={{ fontSize: "12px" }}>line {l}</text>
                </g>
            ))}
            {[[0, 0], [1, 1], [2, 2], [3, 3]].map(([b, l]) => (
                <path key={b} className="line" d={`M210 ${45 + b * 36} L390 ${45 + l * 36}`} />
            ))}
            <path className="line" d="M210 189 C300 189 300 60 390 45" />
            <text className="accent" x="525" y="55" style={{ fontSize: "11px" }}>blocks 0 and 4</text>
            <text className="accent" x="525" y="69" style={{ fontSize: "11px" }}>share line 0</text>
        </svg>
    );
}

export default {
    id: "cache-lines",
    title: "Main memory cut into blocks of four words, and a cache with four lines. Block 0 goes to line 0, block 1 to line 1, block 2 to line 2, block 3 to line 3, and block 4 goes back to line 0, so blocks 0 and 4 share line 0 and can push each other out.",
    Component: CacheLines
};
