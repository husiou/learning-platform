// Unit 3: a single-cycle datapath. The stations an instruction visits, with the control signals that steer it.
function Datapath() {
    const box = (x, y, w, h, label, cls = "soft", sub) => (
        <g key={label}>
            <rect className={cls} x={x} y={y} width={w} height={h} />
            <text className="mid" x={x + w / 2} y={y + h / 2 + (sub ? -2 : 4)} style={{ fontSize: "12px" }}>{label}</text>
            {sub && <text className="mid muted" x={x + w / 2} y={y + h / 2 + 12} style={{ fontSize: "10px" }}>{sub}</text>}
        </g>
    );
    return (
        <svg className="dg" viewBox="0 0 680 230" aria-hidden="true" style={{ maxWidth: "44rem" }}>
            {box(10, 80, 60, 50, "PC")}
            {box(100, 60, 90, 90, "Instruction", "soft", "memory")}
            {box(220, 50, 100, 110, "Registers", "soft", "read 2, write 1")}
            {box(350, 70, 80, 70, "ALU", "hl")}
            {box(460, 60, 90, 90, "Data", "soft", "memory")}
            {box(580, 80, 90, 50, "Write", "soft", "back")}
            {[[70, 105, 100], [190, 105, 220], [320, 105, 350], [430, 105, 460], [550, 105, 580]].map(([x1, y, x2]) => (
                <path key={x1} className="line" d={`M${x1} ${y} H${x2}`} />
            ))}
            <path className="line" d="M625 130 V196 H270 V160" />
            <text className="muted" x="290" y="190" style={{ fontSize: "10px" }}>result goes back to a register</text>
            <rect className="soft" x="190" y="8" width="390" height="26" />
            <text className="mid" x="385" y="25" style={{ fontSize: "11px" }}>Control: RegWrite, ALUSrc, MemRead, MemWrite, MemToReg, Branch</text>
            <path className="line" d="M270 34 V50 M390 34 V70 M505 34 V60" />
            <text className="muted" x="10" y="160" style={{ fontSize: "10px" }}>PC +1 (next instruction)</text>
        </svg>
    );
}

export default {
    id: "datapath",
    title: "A single-cycle datapath from left to right: the program counter, instruction memory, the register file, the ALU, data memory and write back. A control unit above sends signals such as RegWrite, ALUSrc, MemRead, MemWrite, MemToReg and Branch to the register file, the ALU and the data memory. The result flows back to a register.",
    Component: Datapath
};
