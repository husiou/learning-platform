// PC basics, memory vs storage: the closer to the processor, the faster, smaller and costlier per gigabyte.
function MemoryPyramid() {
    const rows = [
        { y: 30, x1: 150, x2: 210, cls: "hl", name: "Cache", note: "a few MB · fastest · inside the CPU" },
        { y: 78, x1: 120, x2: 240, cls: "hl", name: "RAM", note: "gigabytes · very fast · empties at power off" },
        { y: 126, x1: 80, x2: 280, cls: "soft", name: "SSD", note: "hundreds of GB to TB · fast · keeps files" },
        { y: 174, x1: 30, x2: 330, cls: "soft", name: "Hard drive", note: "terabytes · slowest · cheapest per GB" }
    ];
    return (
        <svg className="dg" viewBox="0 0 640 230" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            {rows.map((r) => (
                <g key={r.name}>
                    <rect className={r.cls} x={r.x1} y={r.y} width={r.x2 - r.x1} height="42" />
                    <text className="mid" x="180" y={r.y + 26} style={{ fontSize: "13px" }}>{r.name}</text>
                    <text className="muted" x="350" y={r.y + 26} style={{ fontSize: "12px" }}>{r.note}</text>
                </g>
            ))}
            <path className="line" d="M600 40 V190" />
            <text className="mid muted" x="600" y="22" style={{ fontSize: "11px" }}>faster</text>
            <text className="mid muted" x="600" y="212" style={{ fontSize: "11px" }}>bigger</text>
        </svg>
    );
}

export default {
    id: "memory-pyramid",
    title: "A pyramid with four layers. From the top: cache, a few megabytes, fastest, inside the CPU. RAM, gigabytes, very fast, empties when the power goes off. SSD, hundreds of gigabytes to terabytes, fast, keeps files. Hard drive, terabytes, slowest and cheapest per gigabyte. Higher layers are faster; lower layers are bigger.",
    Component: MemoryPyramid
};
