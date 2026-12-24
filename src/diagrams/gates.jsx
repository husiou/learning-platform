// Lesson 3: the basic gates, each with its symbol and what it outputs.
import { Gate } from "./parts.jsx";

// Outputs for the inputs 00, 01, 10, 11 (A then B).
const GATES = [
    { type: "and", name: "AND", rule: "1 only if both are 1", out: "0001" },
    { type: "or", name: "OR", rule: "1 if either is 1", out: "0111" },
    { type: "not", name: "NOT", rule: "flips the input", out: null },
    { type: "nand", name: "NAND", rule: "AND, then flipped", out: "1110" },
    { type: "nor", name: "NOR", rule: "OR, then flipped", out: "1000" },
    { type: "xor", name: "XOR", rule: "1 if inputs differ", out: "0110" }
];
const INPUTS = ["00", "01", "10", "11"];

function Gates() {
    return (
        <svg className="dg" viewBox="0 0 520 300" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            {GATES.map((g, i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const ox = 36 + col * 170;
                const oy = 14 + row * 146;
                return (
                    <g key={g.name}>
                        <Gate type={g.type} x={ox + 24} y={oy} />
                        <text className="accent" x={ox} y={oy + 66}>{g.name}</text>
                        <text className="muted" x={ox} y={oy + 82} style={{ fontSize: "11px" }}>{g.rule}</text>
                        {g.out ? (
                            <text className="mono" x={ox} y={oy + 102} style={{ fontSize: "11px" }}>
                                {INPUTS.map((inp, k) => `${inp}→${g.out[k]}`).join(" ")}
                            </text>
                        ) : (
                            <text className="mono" x={ox} y={oy + 102} style={{ fontSize: "11px" }}>0→1  1→0</text>
                        )}
                    </g>
                );
            })}
        </svg>
    );
}

export default {
    id: "gates",
    title: "Symbols for the gates AND, OR, NOT, NAND, NOR and XOR, each with a short rule and its outputs for the inputs 00, 01, 10 and 11.",
    Component: Gates
};
