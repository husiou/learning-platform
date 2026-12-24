// Unit 2, lesson 1: a rising-edge D flip-flop. Q only changes at a rising clock edge.
import { Guides, Wave, risingEdges } from "./waveform.jsx";
import { runDFlipFlop } from "../sim/sequential.js";

const CLOCK = [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0];
const D = [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1];

function DffTiming() {
    const q = runDFlipFlop(CLOCK, D);
    const edges = risingEdges(CLOCK);
    return (
        <svg className="dg" viewBox="0 0 600 200" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <Guides steps={edges} top={20} bottom={170} label="edge" />
            <Wave label="Clock" values={CLOCK} y={26} />
            <Wave label="D" values={D} y={76} />
            <Wave label="Q" values={q} y={126} accent />
            <text className="muted" x="70" y="192" style={{ fontSize: "11px" }}>Q copies the value D has at each rising edge, and holds it until the next one.</text>
        </svg>
    );
}

export default {
    id: "dff-timing",
    title: "A timing diagram for a rising-edge D flip-flop. At each of three rising clock edges, Q takes the value D has at that moment, and then holds it. Changes in D between edges, such as D dropping to 0 and coming back, do not change Q.",
    Component: DffTiming
};
