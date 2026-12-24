// Intro Electronics: a computer engineering course in eight units, from bits to a small CPU.
// It follows the roadmap in the learner's intro-electronics study plan. The lessons teach the
// ideas and let you practice; the unit projects (like the 4-bit ALU) are yours to build.
// `upcoming` lists what is planned but not written yet. It shows on the course page and has no links.
import { bitsBinaryAndHex } from "./intro-electronics/bits-binary-and-hex.js";
import { signedNumbersAndOverflow } from "./intro-electronics/signed-numbers-and-overflow.js";
import { booleanLogic } from "./intro-electronics/boolean-logic.js";
import { combinationalBuildingBlocks } from "./intro-electronics/combinational-building-blocks.js";

export const introElectronics = {
    id: "intro-electronics",
    title: "Intro Electronics",
    description: "Computer engineering from bits to a small CPU, in eight units: logic, memory, circuits and embedded systems.",
    subtopics: [
        bitsBinaryAndHex,
        signedNumbersAndOverflow,
        booleanLogic,
        combinationalBuildingBlocks,
        {
            slug: "from-blocks-to-an-alu",
            title: "From blocks to an ALU",
            summary: "What an ALU does, and how to specify and test one.",
            lesson: "/lessons/run-alu.html",
            body: [
                "An arithmetic logic unit (ALU) is the part of a processor that does the math and logic. It takes two input values, a control input that says which operation to do, and it produces a result plus a few status flags. Add, subtract, AND, OR and XOR are typical operations.",
                "Inside, an ALU is the blocks from the last lesson put together. An adder does the arithmetic, simple gates do the logic, and a multiplexer picks which result reaches the output. The control input is the mux's select line.",
                "Subtraction does not need a separate circuit. In two's complement, A - B equals A + (NOT B) + 1. So the same adder can subtract if you invert the B input and set the carry-in to 1.",
                "Status flags describe the result. A zero flag says the result is all zeros. A negative flag copies the top bit. A carry flag holds the carry-out. An overflow flag says the signed result did not fit. Later steps in a program, like a conditional jump, can read these flags.",
                "Before you build an ALU, write down its specification: how wide the inputs are, which operations it supports and what code selects each one, and exactly how each flag behaves. Then draw the block diagram. Decisions made early, on paper, are easier to fix than a half-wired circuit.",
                "Testing is where you find out if the design matches the specification. Write down the expected result first, then simulate. Cover every operation, some ordinary inputs, and the boundary cases: zero, all ones, a carry-out, and signed overflow. For example, in four bits 0111 + 0001 should set the overflow flag, because 7 + 1 = 8 does not fit. If the simulation disagrees with your prediction, work out which one is wrong."
            ],
            takeaway: "An ALU is an adder, some gates and a mux, steered by a control input. Write the specification first, then test every operation and the boundary cases against your predictions.",
            figures: [
                { after: 0, diagram: "alu-block", caption: "An ALU from the outside: two inputs, an operation code, a result and four flags." },
                { after: 2, diagram: "alu-inside", caption: "An ALU from the inside. The XOR gate and the carry-in let the adder subtract, and the mux picks which result comes out." }
            ],
            quiz: [
                {
                    question: "What chooses which operation an ALU performs?",
                    choices: ["A control input, often feeding a multiplexer", "The size of the inputs", "The carry flag"],
                    answer: 0,
                    explanation: "The control input selects which result reaches the output."
                },
                {
                    question: "How can an adder subtract B from A?",
                    choices: ["Compute A + B", "Compute A + (NOT B) + 1", "Compute NOT A + B"],
                    answer: 1,
                    explanation: "In two's complement, negating B means inverting it and adding 1, so A - B = A + (NOT B) + 1."
                },
                {
                    question: "Which flag tells you the result is all zeros?",
                    choices: ["Zero flag", "Carry flag", "Overflow flag"],
                    answer: 0,
                    explanation: "The zero flag is set when every bit of the result is 0."
                },
                {
                    question: "In four-bit signed arithmetic, what should 0111 + 0001 set?",
                    choices: ["The overflow flag", "The zero flag", "Nothing"],
                    answer: 0,
                    explanation: "7 + 1 = 8, which is outside -8 to 7. The result 1000 reads as -8."
                },
                {
                    question: "What should you do before you simulate a test?",
                    choices: [
                        "Write down the result you expect",
                        "Change the design until it passes",
                        "Skip the boundary cases"
                    ],
                    answer: 0,
                    explanation: "A prediction written first shows you whether the design or your understanding is off."
                }
            ]
        }
    ],
    upcoming: [
        { title: "Sequential logic", summary: "Flip-flops, registers, counters, state machines and timing.", unit: "Unit 2" },
        { title: "Computer architecture", summary: "Datapath, instruction sets, RISC-V assembly and memory.", unit: "Unit 3" },
        { title: "Systems programming", summary: "The C memory model, bit operations, caches and debugging.", unit: "Unit 4" },
        { title: "Circuit analysis", summary: "KCL and KVL, nodal analysis, AC behavior, transients and RLC circuits.", unit: "Unit 5" },
        { title: "Electronics", summary: "Diodes, transistors, MOSFETs and op-amps.", unit: "Unit 6" },
        { title: "Embedded systems and Verilog", summary: "Microcontroller peripherals, protocols, RTL and testbenches.", unit: "Unit 7" },
        { title: "Capstone", summary: "Plan, build, test and present a small project.", unit: "Unit 8" }
    ]
};
