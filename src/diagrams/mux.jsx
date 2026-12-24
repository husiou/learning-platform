// Lesson 4: a 2-to-1 multiplexer picks one of two inputs.
function Mux() {
    return (
        <svg className="dg" viewBox="0 0 380 170" aria-hidden="true">
            <path className="box" d="M90 10 L170 30 V110 L90 130 Z" />
            <text className="muted" x="98" y="58" style={{ fontSize: "11px" }}>0</text>
            <text className="muted" x="98" y="98" style={{ fontSize: "11px" }}>1</text>
            <path className="line" d="M30 50 H90" />
            <path className="line" d="M30 90 H90" />
            <text className="end" x="24" y="54">A</text>
            <text className="end" x="24" y="94">B</text>
            <path className="line" d="M170 70 H220" />
            <text x="228" y="74">Y</text>
            <path className="line" d="M130 120 V150" />
            <text className="mid" x="130" y="166">S (select)</text>
            <text className="accent" x="250" y="40">S = 0</text>
            <text x="304" y="40">Y = A</text>
            <text className="accent" x="250" y="62">S = 1</text>
            <text x="304" y="62">Y = B</text>
            <text className="mono muted" x="250" y="100" style={{ fontSize: "11px" }}>Y = S'·A + S·B</text>
        </svg>
    );
}

export default {
    id: "mux",
    title: "A 2-to-1 multiplexer with inputs A and B, a select line S and an output Y. When S is 0 the output is A, and when S is 1 the output is B.",
    Component: Mux
};
