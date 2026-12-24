// Lesson 4: a full adder is two half adders and an OR gate.
import { Gate, Junction, gatePorts } from "./parts.jsx";

function Half({ x, y, n }) {
    return (
        <g>
            <rect className="box" x={x} y={y} width="80" height="60" rx="4" />
            <text className="mid" x={x + 40} y={y + 26}>Half adder</text>
            <text className="mid muted" x={x + 40} y={y + 44}>{n}</text>
        </g>
    );
}

function FullAdder() {
    const or = gatePorts("or", 344, 120);
    return (
        <svg className="dg" viewBox="0 0 470 190" aria-hidden="true">
            <text className="end" x="18" y="44">A</text>
            <text className="end" x="18" y="64">B</text>
            <text className="end" x="18" y="14">Cin</text>
            <Half x={100} y={20} n="1" />
            <Half x={230} y={20} n="2" />
            <path className="line" d="M24 40 H100" />
            <path className="line" d="M24 60 H100" />
            <path className="line" d="M180 40 H230" />
            <path className="line" d="M24 10 H205 V60 H230" />
            <path className="line" d="M310 40 H410" />
            <path className="line" d="M180 60 H192 V150 H330" />
            <path className="line" d="M310 60 H322 V130 H330" />
            <Gate type="or" x={344} y={120} />
            <path className="line" d={`M${or.out[0]} ${or.out[1]} H410`} />
            <Junction x={205} y={40} />
            <text className="accent" x="418" y="44">Sum</text>
            <text className="accent" x="418" y="144">Cout</text>
            <text className="muted" x="344" y="176">OR</text>
            <text className="muted" x="196" y="110" style={{ fontSize: "11px" }}>carry 1</text>
            <text className="muted" x="326" y="100" style={{ fontSize: "11px" }}>carry 2</text>
        </svg>
    );
}

export default {
    id: "full-adder",
    title: "A full adder built from two half adders and an OR gate. The first half adder adds A and B. The second adds that sum and the carry-in Cin. The OR gate combines the two carries into the carry-out Cout.",
    Component: FullAdder
};
