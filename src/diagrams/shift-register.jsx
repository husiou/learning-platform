// Unit 2, lesson 2: a four-bit shift register made of D flip-flops in a chain.
function ShiftRegister() {
    const boxes = [0, 1, 2, 3];
    return (
        <svg className="dg" viewBox="0 0 560 190" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <text className="end" x="38" y="76">In</text>
            <path className="line" d="M46 72 H80" />
            {boxes.map((i) => {
                const x = 80 + i * 110;
                return (
                    <g key={i}>
                        <rect className="box" x={x} y="40" width="70" height="64" rx="4" />
                        <text className="mid accent" x={x + 35} y="68">D flip-flop</text>
                        <text className="mid muted" x={x + 35} y="86" style={{ fontSize: "11px" }}>{`Q${i}`}</text>
                        <path className="line" d={`M${x + 35} 104 V128`} />
                        <path className="line" d={`M${x + 70} 72 H${x + 110}`} />
                        {/* clock input with the usual triangle */}
                        <path className="line" d={`M${x + 28} 98 L${x + 35} 90 L${x + 42} 98`} />
                    </g>
                );
            })}
            <path className="line" d="M80 150 H520" />
            <text className="muted" x="80" y="172" style={{ fontSize: "11px" }}>one shared clock: every flip-flop updates on the same edge</text>
            {boxes.map((i) => (
                <path key={i} className="line" d={`M${115 + i * 110} 150 V128`} />
            ))}
            <text className="accent" x="524" y="76">Out</text>
        </svg>
    );
}

export default {
    id: "shift-register",
    title: "A four-bit shift register: four D flip-flops in a row, with the output of each connected to the input of the next, and one clock shared by all of them. On every clock edge each bit moves one place to the right and a new bit enters on the left.",
    Component: ShiftRegister
};
