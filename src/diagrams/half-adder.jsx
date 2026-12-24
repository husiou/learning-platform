// Lesson 4: a half adder is an XOR gate and an AND gate.
import { Gate, Junction, gatePorts } from "./parts.jsx";

const ROWS = [["0", "0", "0", "0"], ["0", "1", "1", "0"], ["1", "0", "1", "0"], ["1", "1", "0", "1"]];

function HalfAdder() {
    const xor = gatePorts("xor", 130, 30);
    const and = gatePorts("and", 130, 110);
    return (
        <svg className="dg" viewBox="0 0 440 190" aria-hidden="true">
            <text x="8" y="44">A</text>
            <text x="8" y="64">B</text>
            <path className="line" d="M24 40 H116" />
            <path className="line" d="M24 60 H116" />
            <path className="line" d="M60 40 V120 H116" />
            <path className="line" d="M80 60 V140 H116" />
            <Junction x={60} y={40} />
            <Junction x={80} y={60} />
            <Gate type="xor" x={130} y={30} />
            <Gate type="and" x={130} y={110} />
            <path className="line" d={`M${xor.out[0]} ${xor.out[1]} H210`} />
            <path className="line" d={`M${and.out[0]} ${and.out[1]} H210`} />
            <text className="accent" x="216" y="54">Sum</text>
            <text className="accent" x="216" y="134">Carry</text>
            <text className="muted" x="130" y="88">XOR</text>
            <text className="muted" x="130" y="168">AND</text>
            {["A", "B", "Sum", "Carry"].map((h, c) => (
                <text key={h} className="accent" x={[292, 312, 342, 388][c]} y="24">{h}</text>
            ))}
            {ROWS.map((row, r) => (
                <g key={r}>
                    {row.map((value, c) => (
                        <text key={c} className="mono" x={[292, 312, 342, 388][c]} y={50 + r * 22}>{value}</text>
                    ))}
                </g>
            ))}
            <path className="soft" d="M288 32 H430" />
        </svg>
    );
}

export default {
    id: "half-adder",
    title: "A half adder: inputs A and B feed an XOR gate that gives the sum and an AND gate that gives the carry. For 1 + 1 the sum is 0 and the carry is 1.",
    Component: HalfAdder
};
