// Lesson 1: one hex digit stands for four bits.
const BITS = [1, 1, 0, 1, 0, 1, 1, 0];
const NIBBLES = [
    { from: 0, hex: "D", value: 13 },
    { from: 4, hex: "6", value: 6 }
];

function HexNibbles() {
    const bitX = (i) => 28 + i * 40 + (i >= 4 ? 16 : 0);
    return (
        <svg className="dg" viewBox="0 0 380 150" aria-hidden="true">
            <text className="muted" x="8" y="14">one byte (8 bits)</text>
            {BITS.map((bit, i) => (
                <g key={i}>
                    <rect className={bit ? "hl" : "box"} x={bitX(i)} y="26" width="34" height="34" rx="4" />
                    <text className="mid big mono" x={bitX(i) + 17} y="50">{bit}</text>
                </g>
            ))}
            {NIBBLES.map((n) => {
                const left = bitX(n.from);
                const right = bitX(n.from + 3) + 34;
                const mid = (left + right) / 2;
                return (
                    <g key={n.hex}>
                        <path className="line" d={`M${left} 68 V74 H${right} V68`} />
                        <path className="line" d={`M${mid} 74 V84`} />
                        <text className="accent mid big mono" x={mid} y="108">{n.hex}</text>
                        <text className="muted mid" x={mid} y="128">{`4 bits = ${n.value}`}</text>
                    </g>
                );
            })}
        </svg>
    );
}

export default {
    id: "hex-nibbles",
    title: "The byte 1101 0110 split into two groups of four bits. Each group is one hex digit: 1101 is D (13) and 0110 is 6.",
    Component: HexNibbles
};
