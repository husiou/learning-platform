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
import { registersAndCounters } from "./intro-electronics/registers-and-counters.js";
import { stateMachines } from "./intro-electronics/state-machines.js";
import { timingAndAsynchronousInputs } from "./intro-electronics/timing-and-asynchronous-inputs.js";
import { debuggingAndTheCallStack } from "./intro-electronics/debugging-and-the-call-stack.js";
import { machineStateAndTheIsa } from "./intro-electronics/machine-state-and-the-isa.js";
import { memoryAndLocality } from "./intro-electronics/memory-and-locality.js";
import { riscVAssemblyBasics } from "./intro-electronics/risc-v-assembly-basics.js";
import { datapathAndControl } from "./intro-electronics/datapath-and-control.js";

export const introElectronics = {
    id: "intro-electronics",
    title: "Intro Electronics",
    description: "Computer engineering from bits to a small CPU, in eight units: logic, memory, circuits and embedded systems.",
    units: [
        { title: "Bits, numbers and logic", summary: "How information is represented, and how logic gates and blocks build up to an ALU.", lessons: ["bits-binary-and-hex", "signed-numbers-and-overflow", "boolean-logic", "combinational-building-blocks", "from-blocks-to-an-alu"] },
        { title: "Sequential logic", summary: "Circuits that remember: latches, flip-flops, registers, counters, state machines and timing.", lessons: ["latches-and-flip-flops", "registers-and-counters", "state-machines", "timing-and-asynchronous-inputs"] },
        { title: "Computer architecture", summary: "What a processor remembers, the instruction set, the datapath and memory.", lessons: ["machine-state-and-the-isa", "risc-v-assembly-basics", "datapath-and-control", "memory-and-locality"] },
        { title: "Systems programming", summary: "The C memory model, bit operations, and debugging.", lessons: ["debugging-and-the-call-stack"] }
    ],
    subtopics: [
        bitsBinaryAndHex,
        signedNumbersAndOverflow,
        booleanLogic,
        combinationalBuildingBlocks,
        fromBlocksToAnAlu,
        latchesAndFlipFlops,
        registersAndCounters,
        stateMachines,
        timingAndAsynchronousInputs,
        machineStateAndTheIsa,
        riscVAssemblyBasics,
        datapathAndControl,
        memoryAndLocality,
        debuggingAndTheCallStack
    ],
    upcoming: [
        { title: "Circuit analysis", summary: "KCL and KVL, nodal analysis, AC behavior, transients and RLC circuits.", unit: "Unit 5" },
        { title: "Electronics", summary: "Diodes, transistors, MOSFETs and op-amps.", unit: "Unit 6" },
        { title: "Embedded systems and Verilog", summary: "Microcontroller peripherals, protocols, RTL and testbenches.", unit: "Unit 7" },
        { title: "Capstone", summary: "Plan, build, test and present a small project.", unit: "Unit 8" }
    ]
};
