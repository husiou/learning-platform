// Lesson 2: four-bit values sit on a ring, so counting past the top wraps around.
const bits4 = (n) => (n & 15).toString(2).padStart(4, "0");
const signed4 = (n) => (n >= 8 ? n - 16 : n);

function NumberRing() {
    const cx = 170;
    const cy = 170;
    const point = (i, radius) => {
        const angle = ((-90 + i * 22.5) * Math.PI) / 180;
        return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
    };
    return (
        <svg className="dg" viewBox="0 0 340 350" aria-hidden="true" style={{ maxWidth: "26rem" }}>
            <circle className="soft" cx={cx} cy={cy} r="104" />
            {Array.from({ length: 16 }, (_, i) => {
                const [dx, dy] = point(i, 104);
                const [lx, ly] = point(i, 132);
                const [bx, by] = point(i, 84);
                const edge = i === 7 || i === 8 || i === 15 || i === 0;
                return (
                    <g key={i}>
                        <circle className={edge ? "hl" : "box"} cx={dx} cy={dy} r="5" />
                        <text className={`mid ${edge ? "accent" : ""}`} x={lx} y={ly + 4}>{signed4(i)}</text>
                        <text className="mid muted mono" x={bx} y={by + 3} style={{ fontSize: "9px" }}>{bits4(i)}</text>
                    </g>
                );
            })}
            <text className="mid" x={cx} y={cy - 6}>count up</text>
            <text className="mid muted" x={cx} y={cy + 12}>(clockwise)</text>
            <text className="accent mid" x={cx} y="334">7 + 1 wraps to -8: signed overflow</text>
            <text className="accent mid" x={cx} y="16">-1 + 1 wraps to 0: carry-out</text>
        </svg>
    );
}

export default {
    id: "number-ring",
    title: "A ring of the sixteen four-bit patterns, counting up clockwise from 0 to 7, then -8 up to -1. Adding 1 to 7 wraps around to -8, which is signed overflow. Adding 1 to -1 wraps to 0, which is a carry-out.",
    Component: NumberRing
};
