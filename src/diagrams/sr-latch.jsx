// Unit 2, lesson 1: an SR latch built from two cross-coupled NOR gates.
import { Gate } from "./parts.jsx";

function SrLatch() {
    return (
        <svg className="dg" viewBox="0 0 440 210" aria-hidden="true" style={{ maxWidth: "32rem" }}>
            {/* top gate gives Q from R and Qn; bottom gate gives Qn from S and Q */}
            <Gate type="nor" x={130} y={30} />
            <Gate type="nor" x={130} y={130} />
            <text className="end" x="24" y="44">R</text>
            <text className="end" x="24" y="164">S</text>
            <path className="line" d="M30 40 H116" />
            <path className="line" d="M30 160 H116" />
            {/* outputs */}
            <path className="line" d="M194 50 H300" />
            <path className="line" d="M194 150 H300" />
            <text className="accent" x="308" y="54">Q</text>
            <text className="accent" x="308" y="154">Q&#x2032; (not Q)</text>
            {/* feedback: Q goes down to the lower gate's top input; Qn goes up to the upper gate's bottom input */}
            <path className="line" d="M240 50 V108 H100 V140 H116" />
            <path className="line" d="M262 150 V92 H100 V60 H116" />
            <circle cx="240" cy="50" r="2.5" fill="var(--text)" />
            <circle cx="262" cy="150" r="2.5" fill="var(--text)" />
            <text className="muted" x="30" y="200" style={{ fontSize: "11px" }}>each output is wired back into the other gate</text>
        </svg>
    );
}

export default {
    id: "sr-latch",
    title: "An SR latch: two NOR gates wired in a loop. R and S are the inputs. The output of each gate feeds one input of the other gate, and the outputs are Q and not Q.",
    Component: SrLatch
};
