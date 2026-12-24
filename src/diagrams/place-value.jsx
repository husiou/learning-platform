// Lesson 1: how a binary number adds up from its place values.
const COLUMNS = [
    { power: "2³", weight: 8, bit: 1 },
    { power: "2²", weight: 4, bit: 1 },
    { power: "2¹", weight: 2, bit: 0 },
    { power: "2⁰", weight: 1, bit: 1 }
];

function PlaceValue() {
    return (
        <svg className="dg" viewBox="0 0 360 190" aria-hidden="true">
            <text className="muted" x="8" y="24">power of 2</text>
            <text className="muted" x="8" y="62">weight</text>
            <text className="muted" x="8" y="104">bit</text>
            <text className="muted" x="8" y="148">adds up</text>
            {COLUMNS.map((c, i) => {
                const x = 120 + i * 64;
                return (
                    <g key={c.weight}>
                        <text className="muted mid" x={x} y="24">{c.power}</text>
                        <text className="mid big" x={x} y="64">{c.weight}</text>
                        <rect className={c.bit ? "hl" : "box"} x={x - 24} y="76" width="48" height="40" rx="4" />
                        <text className="mid big mono" x={x} y="103">{c.bit}</text>
                        <text className="mid mono" x={x} y="150">{c.bit ? c.weight : 0}</text>
                    </g>
                );
            })}
            <path className="soft" d="M112 132 H368" />
            <text className="accent mid" x="240" y="180">8 + 4 + 0 + 1 = 13</text>
        </svg>
    );
}

export default {
    id: "place-value",
    title: "Binary place values: the bits 1101 sit under the weights 8, 4, 2 and 1, and add up to 8 + 4 + 0 + 1 = 13.",
    Component: PlaceValue
};
