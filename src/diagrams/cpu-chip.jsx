// PC basics, CPUs: the parts of a CPU chip and how it talks to RAM.
function CpuChip() {
    const cores = [0, 1, 2, 3];
    return (
        <svg className="dg" viewBox="0 0 560 230" aria-hidden="true" style={{ maxWidth: "38rem" }}>
            <rect className="box" x="40" y="20" width="330" height="190" rx="4" />
            <text className="muted" x="52" y="40" style={{ fontSize: "11px" }}>CPU chip</text>
            {cores.map((i) => {
                const x = 56 + i * 78;
                return (
                    <g key={i}>
                        <rect className="hl" x={x} y="54" width="66" height="70" />
                        <text className="mid accent" x={x + 33} y="84">{`Core ${i + 1}`}</text>
                        <text className="mid muted" x={x + 33} y="104" style={{ fontSize: "10px" }}>one worker</text>
                        <path className="line" d={`M${x + 33} 124 V142`} />
                    </g>
                );
            })}
            <rect className="soft" x="56" y="142" width="300" height="44" />
            <text className="mid" x="206" y="168">Cache: small and very fast, shared</text>
            <path className="line" d="M370 164 H430" />
            <rect className="box" x="430" y="120" width="100" height="90" rx="4" />
            <text className="mid" x="480" y="162">RAM</text>
            <text className="mid muted" x="480" y="180" style={{ fontSize: "10px" }}>bigger, slower</text>
            <text className="muted" x="52" y="202" style={{ fontSize: "10px" }}>each core runs its own instructions; the clock sets how fast</text>
        </svg>
    );
}

export default {
    id: "cpu-chip",
    title: "A diagram of a CPU chip with four cores side by side, each one a worker that runs its own instructions, all sharing a small, very fast cache. The cache connects to RAM, which is bigger but slower and sits outside the chip.",
    Component: CpuChip
};
