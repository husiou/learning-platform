// Unit 2, lesson 2: a two-bit counter. The count changes only on rising clock edges.
import { Guides, Wave, risingEdges } from "./waveform.jsx";
import { counterStep } from "../sim/sequential.js";

const CLOCK = Array.from({ length: 5 }, () => [0, 0, 1, 1]).flat();

function CounterTiming() {
    // count after each time step: it changes only at a rising edge
    let state = { value: 0 };
    const q1 = [];
    const q0 = [];
    const counts = [];
    CLOCK.forEach((c, t) => {
        if (t > 0 && CLOCK[t - 1] === 0 && c === 1) {
            state = counterStep(state, {}, 2);
        }
        q1.push((state.value >> 1) & 1);
        q0.push(state.value & 1);
        counts.push(state.value);
    });
    const edges = risingEdges(CLOCK);
    return (
        <svg className="dg" viewBox="0 0 600 220" aria-hidden="true" style={{ maxWidth: "40rem" }}>
            <Guides steps={edges} top={20} bottom={160} step={28} />
            <Wave label="Clock" values={CLOCK} y={26} step={28} />
            <Wave label="Q0 (ones)" values={q0} y={76} step={28} accent />
            <Wave label="Q1 (twos)" values={q1} y={126} step={28} accent />
            {edges.map((t, i) => (
                <text key={t} className="mid mono" x={70 + t * 28 + 28} y="190" style={{ fontSize: "12px" }}>{counts[t]}</text>
            ))}
            <text className="muted" x="70" y="190" style={{ fontSize: "11px" }}>count:</text>
            <text className="muted" x="70" y="210" style={{ fontSize: "11px" }}>0 before the first edge, then 1, 2, 3, and back to 0 after the fourth edge (rollover)</text>
        </svg>
    );
}

export default {
    id: "counter-timing",
    title: "Timing diagram of a two-bit counter. The clock rises four times; after each rising edge the count steps up by one: 1, 2, 3, then 0 again (rollover). The Q0 output toggles at every edge, and Q1 toggles at every second edge.",
    Component: CounterTiming
};
