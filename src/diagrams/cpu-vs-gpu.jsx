// PC basics, GPUs: a few strong cores against thousands of small ones.
function CpuVsGpu() {
    const small = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 14; c++) small.push([c, r]);
    return (
        <svg className="dg" viewBox="0 0 560 230" aria-hidden="true" style={{ maxWidth: "38rem" }}>
            <text className="accent" x="30" y="24">CPU</text>
            <text className="muted" x="30" y="42" style={{ fontSize: "11px" }}>a few strong cores</text>
            {[0, 1].map((r) => [0, 1].map((c) => (
                <rect key={`${r}${c}`} className="hl" x={30 + c * 56} y={56 + r * 70} width="48" height="58" />
            )))}
            <text className="muted" x="30" y="214" style={{ fontSize: "11px" }}>each can do almost anything, quickly</text>

            <path className="soft" d="M300 20 V210" />

            <text className="accent" x="330" y="24">GPU</text>
            <text className="muted" x="330" y="42" style={{ fontSize: "11px" }}>thousands of small cores (a few shown)</text>
            {small.map(([c, r]) => (
                <rect key={`${c}-${r}`} className="hl" x={330 + c * 16} y={56 + r * 18} width="12" height="14" />
            ))}
            <text className="muted" x="330" y="214" style={{ fontSize: "11px" }}>each does one simple job, all at once</text>
        </svg>
    );
}

export default {
    id: "cpu-vs-gpu",
    title: "A side by side picture. On the left, a CPU drawn as four large, strong cores. On the right, a GPU drawn as a dense grid of many small cores. The CPU can do almost any job quickly one at a time, while the GPU does thousands of simple jobs at once.",
    Component: CpuVsGpu
};
