// Unit 2, lesson 1: a D latch is transparent while enabled; a flip-flop samples once per edge.
import { Guides, Wave, risingEdges } from "./waveform.jsx";
import { dLatch, runDFlipFlop } from "../sim/sequential.js";

const CLOCK = [0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0];
const D = [0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1];

function LatchVsFf() {
    let latch = 0;
    const latchQ = CLOCK.map((en, t) => (latch = dLatch(en, D[t], latch)));
    const ffQ = runDFlipFlop(CLOCK, D);
    return (
        <svg className="dg" viewBox="0 0 600 240" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <Guides steps={risingEdges(CLOCK)} top={16} bottom={206} />
            <Wave label="Clock" values={CLOCK} y={22} />
            <Wave label="D" values={D} y={72} />
            <Wave label="Latch Q" values={latchQ} y={122} />
            <Wave label="Flip-flop Q" values={ffQ} y={172} accent />
            <text className="muted" x="70" y="232" style={{ fontSize: "11px" }}>The latch follows D whenever the clock is high. The flip-flop only looks at D at the rising edge.</text>
        </svg>
    );
}

export default {
    id: "latch-vs-ff",
    title: "Four waveforms compared: the clock, an input D, the output of a D latch and the output of a rising-edge D flip-flop. While the clock is high the latch output follows every change in D. The flip-flop output changes only at the rising clock edges.",
    Component: LatchVsFf
};
