// Intro Electronics: a computer engineering course in eight units, from bits to a small CPU.
// It follows the roadmap in the learner's intro-electronics study plan. The lessons teach the
// ideas and let you practice; the unit projects (like the 4-bit ALU) are yours to build.
// `upcoming` lists what is planned but not written yet. It shows on the course page and has no links.
import { bitsBinaryAndHex } from "./intro-electronics/bits-binary-and-hex.js";
import { signedNumbersAndOverflow } from "./intro-electronics/signed-numbers-and-overflow.js";
import { booleanLogic } from "./intro-electronics/boolean-logic.js";
import { combinationalBuildingBlocks } from "./intro-electronics/combinational-building-blocks.js";
import { fromBlocksToAnAlu } from "./intro-electronics/from-blocks-to-an-alu.js";
import { latchesAndFlipFlops } from "./intro-electronics/latches-and-flip-flops.js";

export const introElectronics = {
    id: "intro-electronics",
    title: "Intro Electronics",
    description: "Computer engineering from bits to a small CPU, in eight units: logic, memory, circuits and embedded systems.",
    subtopics: [
        bitsBinaryAndHex,
        signedNumbersAndOverflow,
        booleanLogic,
        combinationalBuildingBlocks,
        fromBlocksToAnAlu,
        latchesAndFlipFlops
    ],
    upcoming: [
        { title: "Registers and counters", summary: "Shift registers, counters, enable, reset and rollover, traced cycle by cycle.", unit: "Unit 2" },
        { title: "State machines", summary: "States, transitions, outputs, state diagrams and state tables.", unit: "Unit 2" },
        { title: "Timing and asynchronous inputs", summary: "Setup, hold, propagation delay and metastability.", unit: "Unit 2" },
        { title: "Computer architecture", summary: "Datapath, instruction sets, RISC-V assembly and memory.", unit: "Unit 3" },
        { title: "Systems programming", summary: "The C memory model, bit operations, caches and debugging.", unit: "Unit 4" },
        { title: "Circuit analysis", summary: "KCL and KVL, nodal analysis, AC behavior, transients and RLC circuits.", unit: "Unit 5" },
        { title: "Electronics", summary: "Diodes, transistors, MOSFETs and op-amps.", unit: "Unit 6" },
        { title: "Embedded systems and Verilog", summary: "Microcontroller peripherals, protocols, RTL and testbenches.", unit: "Unit 7" },
        { title: "Capstone", summary: "Plan, build, test and present a small project.", unit: "Unit 8" }
    ]
};
