// Lesson 4: a 3-to-8 decoder turns a number into one active line.
const OUTPUT_Y = (i) => 24 + i * 24;
const ACTIVE = 5; // the input 101 is five

function Decoder() {
    return (
        <svg className="dg" viewBox="0 0 360 230" aria-hidden="true" style={{ maxWidth: "28rem" }}>
            <rect className="box" x="110" y="8" width="90" height="214" rx="4" />
            <text className="mid" x="155" y="120">3-to-8</text>
            <text className="mid muted" x="155" y="136">decoder</text>
            {[["A2", 1, 60], ["A1", 0, 115], ["A0", 1, 170]].map(([name, value, y]) => (
                <g key={name}>
                    <path className="line" d={`M50 ${y} H110`} />
                    <text className="end" x="44" y={y + 4}>{name}</text>
                    <text className="accent mono" x="58" y={y - 6}>{value}</text>
                </g>
            ))}
            {Array.from({ length: 8 }, (_, i) => (
                <g key={i}>
                    <path className={i === ACTIVE ? "line" : "soft"} d={`M200 ${OUTPUT_Y(i)} H250`} style={i === ACTIVE ? { stroke: "var(--accent)", strokeWidth: 2.5 } : undefined} />
                    <text className={i === ACTIVE ? "accent" : "muted"} x="258" y={OUTPUT_Y(i) + 4}>{`Y${i} = ${i === ACTIVE ? 1 : 0}`}</text>
                </g>
            ))}
            <text className="muted" x="8" y="216" style={{ fontSize: "11px" }}>101 is 5</text>
        </svg>
    );
}

export default {
    id: "decoder",
    title: "A 3-to-8 decoder with inputs A2, A1 and A0 set to 1, 0, 1 (the number 5). Only the output Y5 is 1; the other seven outputs are 0.",
    Component: Decoder
};
