// A tiny made-up processor for teaching the fetch-decode-execute cycle. It is not RISC-V, on purpose:
// it has four registers (r0 to r3), whole-number values, and a handful of instructions.
//   LI rd, n        rd = n
//   ADD rd, rs, rt  rd = rs + rt
//   SUB rd, rs, rt  rd = rs - rt
//   ADDI rd, rs, n  rd = rs + n
//   BNEZ rs, t      if rs is not 0, the next instruction is number t; otherwise the one after this
//   HALT            stop
// A program is an array of instructions; the program counter (pc) is the index of the next one.

export const START = { pc: 0, regs: [0, 0, 0, 0], halted: false };

export function describe(ins) {
    const r = (n) => `r${n}`;
    switch (ins.op) {
        case "LI": return `LI ${r(ins.rd)}, ${ins.n}`;
        case "ADD": return `ADD ${r(ins.rd)}, ${r(ins.rs)}, ${r(ins.rt)}`;
        case "SUB": return `SUB ${r(ins.rd)}, ${r(ins.rs)}, ${r(ins.rt)}`;
        case "ADDI": return `ADDI ${r(ins.rd)}, ${r(ins.rs)}, ${ins.n}`;
        case "BNEZ": return `BNEZ ${r(ins.rs)}, ${ins.target}`;
        default: return "HALT";
    }
}

// One fetch-decode-execute step. Returns the new state; the old one is not changed.
export function step(state, program) {
    if (state.halted) {
        return state;
    }
    const ins = program[state.pc];
    const regs = [...state.regs];
    let pc = state.pc + 1;
    switch (ins.op) {
        case "LI": regs[ins.rd] = ins.n; break;
        case "ADD": regs[ins.rd] = regs[ins.rs] + regs[ins.rt]; break;
        case "SUB": regs[ins.rd] = regs[ins.rs] - regs[ins.rt]; break;
        case "ADDI": regs[ins.rd] = regs[ins.rs] + ins.n; break;
        case "BNEZ": if (regs[ins.rs] !== 0) pc = ins.target; break;
        case "HALT": return { pc: state.pc, regs, halted: true };
        default: throw new Error(`unknown instruction ${ins.op}`);
    }
    return { pc, regs, halted: false };
}

// Runs to HALT (or a step limit). Each entry is the state BEFORE that step, the instruction run, and the state after.
export function run(program, limit = 200) {
    const trace = [];
    let state = START;
    while (!state.halted && trace.length < limit) {
        const ins = program[state.pc];
        const after = step(state, program);
        trace.push({ before: state, ins, after });
        state = after;
    }
    return { trace, final: state };
}

// Two example programs used in the lesson.
export const STRAIGHT = [
    { op: "LI", rd: 1, n: 5 },
    { op: "LI", rd: 2, n: 3 },
    { op: "ADD", rd: 3, rs: 1, rt: 2 },
    { op: "SUB", rd: 1, rs: 3, rt: 1 },
    { op: "HALT" }
];

// Adds 4 + 3 + 2 + 1 into r2 by counting r1 down to zero.
export const LOOP = [
    { op: "LI", rd: 1, n: 4 },
    { op: "LI", rd: 2, n: 0 },
    { op: "ADD", rd: 2, rs: 2, rt: 1 },
    { op: "ADDI", rd: 1, rs: 1, n: -1 },
    { op: "BNEZ", rs: 1, target: 2 },
    { op: "HALT" }
];
