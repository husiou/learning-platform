// Intro Electronics: a computer engineering course in eight units, from bits to a small CPU.
// It follows the roadmap in the learner's intro-electronics study plan. The lessons teach the
// ideas and let you practice; the unit projects (like the 4-bit ALU) are yours to build.
// Units 1 to 3 are listed by hand below. Units 4 to 8 build themselves: each lesson file in
// intro-electronics/lessons/ says which unit it belongs to (`unit`) and where (`order`), so adding a lesson
// means adding one file and nothing else. A unit with no lessons yet shows as coming up.


import { bitsBinaryAndHex } from "./intro-electronics/bits-binary-and-hex.js";
import { signedNumbersAndOverflow } from "./intro-electronics/signed-numbers-and-overflow.js";
import { booleanLogic } from "./intro-electronics/boolean-logic.js";
import { combinationalBuildingBlocks } from "./intro-electronics/combinational-building-blocks.js";
import { fromBlocksToAnAlu } from "./intro-electronics/from-blocks-to-an-alu.js";
import { latchesAndFlipFlops } from "./intro-electronics/latches-and-flip-flops.js";
import { registersAndCounters } from "./intro-electronics/registers-and-counters.js";
import { stateMachines } from "./intro-electronics/state-machines.js";
import { timingAndAsynchronousInputs } from "./intro-electronics/timing-and-asynchronous-inputs.js";
import { machineStateAndTheIsa } from "./intro-electronics/machine-state-and-the-isa.js";
import { memoryAndLocality } from "./intro-electronics/memory-and-locality.js";
import { riscVAssemblyBasics } from "./intro-electronics/risc-v-assembly-basics.js";
import { datapathAndControl } from "./intro-electronics/datapath-and-control.js";

const base = {
    id: "intro-electronics",
    title: "Intro Electronics",
    description: "Computer engineering from bits to a small CPU, in eight units: logic, memory, circuits and embedded systems.",
    units: [
        { title: "Bits, numbers and logic", summary: "How information is represented, and how logic gates and blocks build up to an ALU.", lessons: ["bits-binary-and-hex", "signed-numbers-and-overflow", "boolean-logic", "combinational-building-blocks", "from-blocks-to-an-alu"] },
        { title: "Sequential logic", summary: "Circuits that remember: latches, flip-flops, registers, counters, state machines and timing.", lessons: ["latches-and-flip-flops", "registers-and-counters", "state-machines", "timing-and-asynchronous-inputs"] },
        { title: "Computer architecture", summary: "What a processor remembers, the instruction set, the datapath and memory.", lessons: ["machine-state-and-the-isa", "risc-v-assembly-basics", "datapath-and-control", "memory-and-locality"] },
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
        memoryAndLocality
    ]
};

// Planned units 4 to 8: title and summary live here, the lessons come from the files. A unit carries its real
// number, so one written ahead of its neighbours is still labelled correctly.
const LATER_UNITS = [
    { number: 4, title: "Systems programming", summary: "The C memory model, bit operations, and debugging." },
    { number: 5, title: "Circuit analysis", summary: "Voltage, current and resistance, KCL and KVL, transients and AC." },
    { number: 6, title: "Electronics", summary: "Diodes, transistors, MOSFETs and op-amps." },
    { number: 7, title: "Embedded systems and Verilog", summary: "Microcontroller peripherals, protocols, RTL and testbenches." },
    { number: 8, title: "Capstone", summary: "Plan, build, test and present a small project." }
];

const lessonFiles = import.meta.glob("./intro-electronics/lessons/*.js", { eager: true });
const written = Object.values(lessonFiles)
    .map((module) => Object.values(module).find((value) => value && typeof value === "object" && value.slug))
    .filter(Boolean);

const units = [...base.units];
const subtopics = [...base.subtopics];
const upcoming = [];
for (const later of LATER_UNITS) {
    const lessons = written.filter((lesson) => lesson.unit === later.number).sort((a, b) => a.order - b.order);
    if (lessons.length > 0) {
        units.push({ number: later.number, title: later.title, summary: later.summary, lessons: lessons.map((lesson) => lesson.slug) });
        subtopics.push(...lessons);
    } else {
        upcoming.push({ title: later.title, summary: later.summary, unit: `Unit ${later.number}` });
    }
}

export const introElectronics = { ...base, units, subtopics, upcoming };
