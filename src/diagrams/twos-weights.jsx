// Lesson 2: in two's complement the leftmost bit has a negative weight.
const ROWS = [
    { bits: [1, 1, 1, 1], total: "-8 + 4 + 2 + 1 = -1" },
    { bits: [1, 0, 1, 0], total: "-8 + 0 + 2 + 0 = -6" },
    { bits: [0, 1, 1, 1], total: "0 + 4 + 2 + 1 = 7" }
];
const WEIGHTS = [-8, 4, 2, 1];

function TwosWeights() {
    const x = (i) => 40 + i * 54;
    return (
        <svg className="dg" viewBox="0 0 400 220" aria-hidden="true">
            <text className="muted" x="8" y="16">weights</text>
            {WEIGHTS.map((w, i) => (
                <text key={w} className={i === 0 ? "accent mid" : "mid"} x={x(i) + 20} y="16">{w}</text>
            ))}
            {ROWS.map((row, r) => {
                const y = 28 + r * 62;
                return (
                    <g key={r}>
                        {row.bits.map((bit, i) => (
                            <g key={i}>
                                <rect className={bit ? "hl" : "box"} x={x(i)} y={y} width="40" height="30" rx="4" />
                                <text className="mid mono big" x={x(i) + 20} y={y + 22}>{bit}</text>
                            </g>
                        ))}
                        <text className="mono" x={x(3) + 54} y={y + 21}>{`= ${row.total.split("= ")[1]}`}</text>
                        <text className="muted mono" x={x(0)} y={y + 48}>{row.total}</text>
                    </g>
                );
            })}
        </svg>
    );
}

export default {
    id: "twos-weights",
    title: "Four-bit two's complement weights are -8, 4, 2 and 1. Examples: 1111 is -1, 1010 is -6, and 0111 is 7.",
    Component: TwosWeights
};
