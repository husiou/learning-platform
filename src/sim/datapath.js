// The single-cycle datapath, as data: which stations each instruction class visits, the control signals
// it sets, and how long each station takes (made-up teaching numbers, in picoseconds).
export const STATION_PS = { fetch: 200, regRead: 100, alu: 200, dataMem: 200, regWrite: 100 };

// Control signals. aluSrc: 1 means the second ALU input is the constant from the instruction.
export const CONTROL = {
    add:  { regWrite: 1, aluSrc: 0, memRead: 0, memWrite: 0, memToReg: 0, branch: 0 },
    addi: { regWrite: 1, aluSrc: 1, memRead: 0, memWrite: 0, memToReg: 0, branch: 0 },
    lw:   { regWrite: 1, aluSrc: 1, memRead: 1, memWrite: 0, memToReg: 1, branch: 0 },
    sw:   { regWrite: 0, aluSrc: 1, memRead: 0, memWrite: 1, memToReg: 0, branch: 0 },
    beq:  { regWrite: 0, aluSrc: 0, memRead: 0, memWrite: 0, memToReg: 0, branch: 1 }
};

// The stations an instruction class passes through, in order.
export const STATIONS = {
    add: ["fetch", "regRead", "alu", "regWrite"],
    addi: ["fetch", "regRead", "alu", "regWrite"],
    lw: ["fetch", "regRead", "alu", "dataMem", "regWrite"],
    sw: ["fetch", "regRead", "alu", "dataMem"],
    beq: ["fetch", "regRead", "alu"]
};

export function pathPs(op) {
    return STATIONS[op].reduce((sum, name) => sum + STATION_PS[name], 0);
}

// In a single-cycle design the clock period is set by the slowest instruction.
export function clockPeriodPs() {
    return Math.max(...Object.keys(STATIONS).map(pathPs));
}

export function frequencyGhz(periodPs) {
    return 1000 / periodPs;
}
