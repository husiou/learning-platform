// Unit 4: the call stack while factorial(3) runs. Each call adds a frame on top; a return removes it.
function CallStack() {
    const frames = [
        { name: "fact(1)", note: "n = 1 · returns 1", top: true },
        { name: "fact(2)", note: "n = 2 · waiting for fact(1)" },
        { name: "fact(3)", note: "n = 3 · waiting for fact(2)" },
        { name: "main", note: "waiting for fact(3)" }
    ];
    return (
        <svg className="dg" viewBox="0 0 640 240" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <text className="muted" x="20" y="18" style={{ fontSize: "11px" }}>The stack at the deepest point of fact(3). Newest frame on top.</text>
            {frames.map((f, i) => (
                <g key={f.name}>
                    <rect className={f.top ? "hl" : "soft"} x="20" y={30 + i * 50} width="200" height="44" />
                    <text className="mid mono" x="120" y={58 + i * 50} style={{ fontSize: "14px" }}>{f.name}</text>
                    <text className="muted" x="240" y={58 + i * 50} style={{ fontSize: "12px" }}>{f.note}</text>
                </g>
            ))}
            <path className="line" d="M600 40 V210" />
            <text className="mid muted" x="600" y="30" style={{ fontSize: "11px" }}>newest</text>
            <text className="mid muted" x="600" y="226" style={{ fontSize: "11px" }}>oldest</text>
        </svg>
    );
}

export default {
    id: "call-stack",
    title: "The call stack at the deepest point of factorial of 3. From the top, newest first: fact(1) with n equal to 1, which returns 1; fact(2) with n equal to 2, waiting for fact(1); fact(3) with n equal to 3, waiting for fact(2); and main at the bottom, waiting for fact(3). Each call adds a frame and each return removes one.",
    Component: CallStack
};
