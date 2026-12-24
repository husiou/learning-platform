// Lesson 5: what goes into and comes out of an ALU.
const FLAGS = [["Z", 180], ["N", 200], ["C", 220], ["V", 240]];

function AluBlock() {
    return (
        <svg className="dg" viewBox="0 0 500 240" aria-hidden="true" style={{ maxWidth: "36rem" }}>
            <polygon className="box" points="150,50 250,85 250,155 150,190 150,135 168,120 150,105" />
            <text className="accent mid big" x="205" y="126">ALU</text>
            <path className="line" d="M90 77 H150" />
            <path className="line" d="M90 163 H150" />
            <text className="end" x="84" y="81">A</text>
            <text className="end" x="84" y="167">B</text>
            <text className="muted end" x="84" y="95" style={{ fontSize: "11px" }}>4 bits</text>
            <text className="muted end" x="84" y="181" style={{ fontSize: "11px" }}>4 bits</text>
            <path className="line" d="M200 20 V67" />
            <text className="mid" x="200" y="14">Op (which operation)</text>
            <path className="line" d="M250 120 H310" />
            <text className="accent" x="316" y="116">Result</text>
            <text className="muted" x="316" y="132" style={{ fontSize: "11px" }}>4 bits</text>
            {FLAGS.map(([name, x]) => {
                const edgeY = 190 - ((x - 150) * 35) / 100;
                return (
                    <g key={name}>
                        <path className="line" d={`M${x} ${edgeY} V214`} />
                        <text className="accent mid" x={x} y="230">{name}</text>
                    </g>
                );
            })}
            <text className="muted" x="266" y="186" style={{ fontSize: "11px" }}>Z zero   N negative</text>
            <text className="muted" x="266" y="202" style={{ fontSize: "11px" }}>C carry   V overflow</text>
        </svg>
    );
}

export default {
    id: "alu-block",
    title: "An ALU drawn as a block. Two four-bit inputs A and B enter on the left, an Op control input enters on top and chooses the operation, the four-bit result leaves on the right, and four status flags leave at the bottom: zero, negative, carry and overflow.",
    Component: AluBlock
};
