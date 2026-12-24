// Lesson 5: inside an ALU. An adder, a logic unit and a mux, and how subtraction reuses the adder.
import { Gate, Junction } from "./parts.jsx";

function AluInside() {
    return (
        <svg className="dg" viewBox="0 0 560 250" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            <text x="2" y="59">A</text>
            <text x="2" y="99">B</text>
            {/* A feeds the adder and the logic unit */}
            <path className="line" d="M16 55 H230" />
            <path className="line" d="M40 55 V180 H230" />
            <Junction x={40} y={55} />
            {/* B goes through an XOR with Sub, into the adder, and also to the logic unit */}
            <path className="line" d="M16 95 H136" />
            <path className="line" d="M70 95 V200 H230" />
            <Junction x={70} y={95} />
            <Gate type="xor" x={150} y={85} />
            <path className="line" d="M206 105 H230" />
            <text className="end" x="114" y="119">Sub</text>
            <path className="line" d="M118 115 H136" />
            <text className="muted" x="150" y="140" style={{ fontSize: "11px" }}>XOR flips B</text>
            <text className="muted" x="150" y="153" style={{ fontSize: "11px" }}>when Sub = 1</text>
            {/* adder */}
            <rect className="box" x="230" y="30" width="110" height="100" rx="4" />
            <text className="mid accent" x="285" y="72">Adder</text>
            <text className="mid muted" x="285" y="92" style={{ fontSize: "11px" }}>A + B + carry-in</text>
            <path className="line" d="M285 146 V130" />
            <text className="mid" x="285" y="159" style={{ fontSize: "11px" }}>Sub = carry-in</text>
            {/* logic unit */}
            <rect className="box" x="230" y="166" width="110" height="60" rx="4" />
            <text className="mid accent" x="285" y="192">Logic unit</text>
            <text className="mid muted" x="285" y="210" style={{ fontSize: "11px" }}>AND, OR, XOR</text>
            {/* mux */}
            <polygon className="box" points="400,50 450,65 450,195 400,210" />
            <text className="mid accent" x="425" y="134">Mux</text>
            <path className="line" d="M340 80 H400" />
            <path className="line" d="M340 196 H400" />
            <path className="line" d="M425 14 V57" />
            <text className="mid" x="425" y="10">Op</text>
            <path className="line" d="M450 130 H510" />
            <text className="accent" x="516" y="134">Result</text>
        </svg>
    );
}

export default {
    id: "alu-inside",
    title: "Inside an ALU. A and B go to an adder and to a logic unit that does AND, OR and XOR. B passes through an XOR gate controlled by a Sub line, which also drives the adder's carry-in, so the same adder can subtract. A multiplexer controlled by Op picks the adder's result or the logic unit's result.",
    Component: AluInside
};
