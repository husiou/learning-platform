// Lesson 3: a three-variable Karnaugh map for F = C (the minterms 1, 3, 5, 7), with one group of four.
const COLS = ["00", "01", "11", "10"]; // BC in Gray-code order: neighbors differ by one bit
const ROWS = [0, 1]; // A
const ones = (a, bc) => bc[1] === "1"; // F = C

function KMap() {
    const x0 = 120;
    const y0 = 58;
    const w = 64;
    const h = 44;
    return (
        <svg className="dg" viewBox="0 0 440 210" aria-hidden="true" style={{ maxWidth: "30rem" }}>
            <text className="muted" x="8" y="42">columns: B C</text>
            <text className="muted" x="8" y="62">rows: A</text>
            {COLS.map((bc, c) => (
                <text key={bc} className="mid mono" x={x0 + c * w + w / 2} y="48">{bc}</text>
            ))}
            {ROWS.map((a, r) => (
                <g key={a}>
                    <text className="mid mono" x={x0 - 18} y={y0 + r * h + h / 2 + 5}>{a}</text>
                    {COLS.map((bc, c) => (
                        <g key={bc}>
                            <rect className={ones(a, bc) ? "hl" : "box"} x={x0 + c * w} y={y0 + r * h} width={w} height={h} />
                            <text className="mid mono big" x={x0 + c * w + w / 2} y={y0 + r * h + h / 2 + 6}>{ones(a, bc) ? 1 : 0}</text>
                            <text className="mid muted mono" x={x0 + c * w + w - 10} y={y0 + r * h + 14} style={{ fontSize: "9px" }}>{parseInt(`${a}${bc}`, 2)}</text>
                        </g>
                    ))}
                </g>
            ))}
            <rect x={x0 + w + 3} y={y0 + 3} width={w * 2 - 6} height={h * 2 - 6} rx="8" fill="none" stroke="var(--accent)" strokeWidth="3" />
            <text className="accent mid" x={x0 + w * 2} y="172">one group of four: F = C</text>
            <text className="muted mid" x={x0 + w * 2} y="192" style={{ fontSize: "11px" }}>the small numbers are the row numbers of the truth table</text>
        </svg>
    );
}

export default {
    id: "kmap",
    title: "A Karnaugh map with rows A = 0 and A = 1 and columns B C = 00, 01, 11, 10. The cells where C is 1, the two middle columns, hold 1s and are circled in a single group of four, which simplifies to F = C.",
    Component: KMap
};
