// Unit 2, lesson 3: a state diagram for a turnstile, the worked example for finite-state machines.
function FsmTurnstile() {
    return (
        <svg className="dg" viewBox="0 0 460 230" aria-hidden="true" style={{ maxWidth: "34rem" }}>
            <defs>
                <marker id="fsm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" fill="var(--text)" />
                </marker>
            </defs>
            {/* start arrow */}
            <path className="line" d="M14 110 H62" markerEnd="url(#fsm-arrow)" />
            <text className="muted" x="8" y="100" style={{ fontSize: "11px" }}>start</text>
            {/* states */}
            <circle className="box" cx="110" cy="110" r="44" />
            <text className="mid" x="110" y="106">Locked</text>
            <text className="mid muted" x="110" y="124" style={{ fontSize: "11px" }}>out = 0</text>
            <circle className="hl" cx="350" cy="110" r="44" />
            <text className="mid" x="350" y="106">Unlocked</text>
            <text className="mid muted" x="350" y="124" style={{ fontSize: "11px" }}>out = 1</text>
            {/* coin: Locked -> Unlocked (upper arrow) */}
            <path className="line" d="M146 84 Q230 40 314 84" markerEnd="url(#fsm-arrow)" />
            <text className="accent mid" x="230" y="52">coin</text>
            {/* push: Unlocked -> Locked (lower arrow) */}
            <path className="line" d="M314 136 Q230 180 146 136" markerEnd="url(#fsm-arrow)" />
            <text className="accent mid" x="230" y="190">push</text>
            {/* self loops */}
            <path className="line" d="M88 70 C70 16 150 16 132 70" markerEnd="url(#fsm-arrow)" />
            <text className="accent mid" x="110" y="22">push</text>
            <path className="line" d="M328 70 C310 16 390 16 372 70" markerEnd="url(#fsm-arrow)" />
            <text className="accent mid" x="350" y="22">coin</text>
        </svg>
    );
}

export default {
    id: "fsm-turnstile",
    title: "A state diagram for a turnstile with two states. In Locked the output is 0; in Unlocked it is 1. A coin takes Locked to Unlocked, and a push takes Unlocked back to Locked. A push while Locked, or a coin while Unlocked, leaves the state unchanged. The machine starts in Locked.",
    Component: FsmTurnstile
};
