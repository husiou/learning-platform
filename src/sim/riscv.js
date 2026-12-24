// A small RISC-V subset (RV32I style, whole-number values) for the assembly lesson.
// Registers x0 to x31; x0 always reads 0 and ignores writes. Memory holds 32-bit words at byte addresses
// that are multiples of 4. Branch targets here are instruction numbers (a real assembler uses byte offsets).
//   add, sub, and, or   rd, rs1, rs2
//   addi                rd, rs1, imm   (imm is -2048 to 2047)
//   slli                rd, rs1, shamt (shift left: multiply by 2^shamt)
//   lw  rd, imm(rs1)    rd = memory[rs1 + imm]
//   sw  rs2, imm(rs1)   memory[rs1 + imm] = rs2
//   beq/bne/blt rs1, rs2, target
//   halt                stop (stands in for the program ending)

export const IMM_MIN = -2048;
export const IMM_MAX = 2047;

export const START = { pc: 0, regs: new Array(32).fill(0), mem: {}, halted: false };

export function fmt(ins) {
    switch (ins.op) {
        case "add": case "sub": case "and": case "or":
            return `${ins.op} x${ins.rd}, x${ins.rs1}, x${ins.rs2}`;
        case "addi": return `addi x${ins.rd}, x${ins.rs1}, ${ins.imm}`;
        case "slli": return `slli x${ins.rd}, x${ins.rs1}, ${ins.imm}`;
        case "lw": return `lw x${ins.rd}, ${ins.imm}(x${ins.rs1})`;
        case "sw": return `sw x${ins.rs2}, ${ins.imm}(x${ins.rs1})`;
        case "beq": case "bne": case "blt": return `${ins.op} x${ins.rs1}, x${ins.rs2}, ${ins.target}`;
        default: return "halt";
    }
}

export function init(regs = {}, mem = {}) {
    const r = new Array(32).fill(0);
    for (const [k, v] of Object.entries(regs)) r[Number(k)] = v;
    return { pc: 0, regs: r, mem: { ...mem }, halted: false };
}

export function step(state, program) {
    if (state.halted) return state;
    const ins = program[state.pc];
    const regs = [...state.regs];
    const mem = { ...state.mem };
    let pc = state.pc + 1;
    const write = (rd, value) => { if (rd !== 0) regs[rd] = value | 0; };
    const addr = () => regs[ins.rs1] + ins.imm;
    switch (ins.op) {
        case "add": write(ins.rd, regs[ins.rs1] + regs[ins.rs2]); break;
        case "sub": write(ins.rd, regs[ins.rs1] - regs[ins.rs2]); break;
        case "and": write(ins.rd, regs[ins.rs1] & regs[ins.rs2]); break;
        case "or": write(ins.rd, regs[ins.rs1] | regs[ins.rs2]); break;
        case "addi":
            if (ins.imm < IMM_MIN || ins.imm > IMM_MAX) throw new Error("immediate does not fit in 12 bits");
            write(ins.rd, regs[ins.rs1] + ins.imm); break;
        case "slli": write(ins.rd, regs[ins.rs1] << ins.imm); break;
        case "lw":
            if (addr() % 4 !== 0) throw new Error("misaligned word address");
            write(ins.rd, mem[addr()] ?? 0); break;
        case "sw":
            if (addr() % 4 !== 0) throw new Error("misaligned word address");
            mem[addr()] = regs[ins.rs2]; break;
        case "beq": if (regs[ins.rs1] === regs[ins.rs2]) pc = ins.target; break;
        case "bne": if (regs[ins.rs1] !== regs[ins.rs2]) pc = ins.target; break;
        case "blt": if (regs[ins.rs1] < regs[ins.rs2]) pc = ins.target; break;
        case "halt": return { pc: state.pc, regs, mem, halted: true };
        default: throw new Error(`unknown instruction ${ins.op}`);
    }
    return { pc, regs, mem, halted: false };
}

export function run(program, state = START, limit = 500) {
    const trace = [];
    let s = state;
    while (!s.halted && trace.length < limit) {
        const ins = program[s.pc];
        const after = step(s, program);
        trace.push({ before: s, ins, after });
        s = after;
    }
    return { trace, final: s };
}

// Example programs for the lesson.
// 1. arithmetic: x5 = 7, x6 = x5 + x5, x7 = x6 - 3, x8 = x5 shifted left 2 (times 4)
export const ARITH = [
    { op: "addi", rd: 5, rs1: 0, imm: 7 },
    { op: "add", rd: 6, rs1: 5, rs2: 5 },
    { op: "addi", rd: 7, rs1: 6, imm: -3 },
    { op: "slli", rd: 8, rs1: 5, imm: 2 },
    { op: "halt" }
];
// 2. memory: load the word at address 8, double it, store it at address 12 (x10 holds the base address 0)
export const MEM = [
    { op: "lw", rd: 5, rs1: 10, imm: 8 },
    { op: "add", rd: 5, rs1: 5, rs2: 5 },
    { op: "sw", rs2: 5, rs1: 10, imm: 12 },
    { op: "halt" }
];
// 3. branch: x7 = the larger of x5 and x6
export const MAX = [
    { op: "blt", rs1: 5, rs2: 6, target: 3 },
    { op: "add", rd: 7, rs1: 5, rs2: 0 },
    { op: "beq", rs1: 0, rs2: 0, target: 4 },
    { op: "add", rd: 7, rs1: 6, rs2: 0 },
    { op: "halt" }
];
