// Drawing helpers shared by the logic diagrams: gate symbols and a way to find where wires meet them.

const SHAPE = { and: "and", nand: "and", or: "or", nor: "or", xor: "or", not: "not" };
const BODY = {
    and: "M0 0 H22 A20 20 0 0 1 22 40 H0 Z",
    or: "M0 0 Q22 0 42 20 Q22 40 0 40 Q12 20 0 0 Z",
    not: "M0 0 L34 20 L0 40 Z"
};
const BUBBLED = new Set(["nand", "nor", "not"]);

// Where wires attach to a gate drawn with its top-left corner at (x, y).
export function gatePorts(type, x, y) {
    const outEdge = BUBBLED.has(type) ? 50 : 42;
    if (type === "not") {
        return { a: [x - 14, y + 20], out: [x + outEdge + 14, y + 20] };
    }
    return { a: [x - 14, y + 10], b: [x - 14, y + 30], out: [x + outEdge + 14, y + 20] };
}

export function Gate({ type, x, y }) {
    const shape = SHAPE[type];
    const ports = gatePorts(type, x, y);
    const outEdge = BUBBLED.has(type) ? 50 : 42;
    const inEnd = shape === "or" ? x + 3 : x;
    return (
        <g>
            <path className="box" d={BODY[shape]} transform={`translate(${x} ${y})`} />
            {type === "xor" && <path className="line" d="M-7 0 Q5 20 -7 40" transform={`translate(${x} ${y})`} />}
            {BUBBLED.has(type) && (
                <circle className="box" cx={x + (type === "not" ? 38 : 46)} cy={y + 20} r="4" />
            )}
            <path className="line" d={`M${ports.a[0]} ${ports.a[1]} H${type === "xor" ? x - 3 : inEnd}`} />
            {ports.b && <path className="line" d={`M${ports.b[0]} ${ports.b[1]} H${type === "xor" ? x - 3 : inEnd}`} />}
            <path className="line" d={`M${x + outEdge} ${ports.out[1]} H${ports.out[0]}`} />
        </g>
    );
}

// A small filled dot where two wires join.
export function Junction({ x, y }) {
    return <circle cx={x} cy={y} r="2.5" fill="var(--text)" />;
}
