// Intro Electronics: a computer engineering course in eight units, from bits to a small CPU.
// It follows the roadmap in the learner's intro-electronics study plan. The lessons teach the
// ideas and let you practice; the unit projects (like the 4-bit ALU) are yours to build.
// `upcoming` lists what is planned but not written yet. It shows on the course page and has no links.
import { bitsBinaryAndHex } from "./intro-electronics/bits-binary-and-hex.js";
import { signedNumbersAndOverflow } from "./intro-electronics/signed-numbers-and-overflow.js";
import { booleanLogic } from "./intro-electronics/boolean-logic.js";

export const introElectronics = {
    id: "intro-electronics",
    title: "Intro Electronics",
    description: "Computer engineering from bits to a small CPU, in eight units: logic, memory, circuits and embedded systems.",
    subtopics: [
        bitsBinaryAndHex,
        signedNumbersAndOverflow,
        booleanLogic,
        {
            slug: "combinational-building-blocks",
            title: "Combinational building blocks",
            summary: "Multiplexers, decoders and adders.",
            lesson: "/lessons/ripple-add.html",
            body: [
                "A circuit is combinational when its output depends only on its inputs right now. It has no memory. Larger designs, including a CPU's arithmetic unit, are made by wiring together a small set of combinational blocks.",
                "A multiplexer (mux) picks one of several inputs and passes it to the output. A 2-to-1 mux has two data inputs, A and B, and one select line S. When S is 0 the output is A, and when S is 1 the output is B. As an expression: output = S'·A + S·B. A 4-to-1 mux needs two select lines, and in general a mux with n select lines chooses among 2^n inputs.",
                "A decoder does the opposite job: it turns a binary number into a single active line. A 3-to-8 decoder has three inputs and eight outputs, and exactly one output is 1, the one whose number matches the input. Decoders are how a computer picks one memory location or one device out of many.",
                "A half adder adds two single bits. The sum bit is A XOR B and the carry bit is A AND B. So 1 + 1 gives sum 0 and carry 1, which is binary 10. A half adder cannot accept a carry from a previous column, so it only works for the rightmost bit.",
                "A full adder adds two bits plus a carry-in. Its sum is A XOR B XOR Cin, and its carry-out is 1 when at least two of the three inputs are 1. With A = 1, B = 1 and Cin = 1 the total is 3, so the sum bit is 1 and the carry-out is 1.",
                "Chain full adders and you get a ripple-carry adder. Each stage passes its carry-out to the next stage's carry-in, so a four-bit adder uses four full adders. It is simple, but each stage has to wait for the carry from the one before it, so a wider adder is slower."
            ],
            takeaway: "Muxes choose, decoders select, and full adders chained together add whole numbers, with each stage passing its carry to the next.",
            figures: [
                { after: 1, diagram: "mux", caption: "A 2-to-1 mux. The select line S decides which input reaches the output." },
                { after: 2, diagram: "decoder", caption: "A 3-to-8 decoder. The input 101 is 5, so only output Y5 is on." },
                { after: 3, diagram: "half-adder", caption: "A half adder is just an XOR gate and an AND gate." },
                { after: 4, diagram: "full-adder", caption: "A full adder is two half adders and an OR gate. The OR combines the two possible carries." },
                { after: 5, diagram: "ripple-adder", caption: "Four full adders in a row add two four-bit numbers. The carry ripples from right to left." }
            ],
            quiz: [
                {
                    question: "A half adder adds 1 + 1. What are its sum and carry outputs?",
                    choices: ["Sum 1, carry 0", "Sum 0, carry 1", "Sum 1, carry 1"],
                    answer: 1,
                    explanation: "1 + 1 is binary 10: the sum bit is 0 and the carry is 1."
                },
                {
                    question: "A 2-to-1 mux has S = 1. Which input does it pass to the output?",
                    choices: ["A", "B", "Both"],
                    answer: 1,
                    explanation: "When S is 0 the output is A, and when S is 1 it is B."
                },
                {
                    question: "How many output lines does a 3-to-8 decoder have, and how many are active at once?",
                    choices: ["8 outputs, exactly one active", "3 outputs, all active", "8 outputs, all active"],
                    answer: 0,
                    explanation: "Three input bits name one of eight values, and only the matching output goes high."
                },
                {
                    question: "A full adder gets A = 1, B = 1 and Cin = 1. What are its outputs?",
                    choices: ["Sum 1, carry-out 1", "Sum 0, carry-out 1", "Sum 1, carry-out 0"],
                    answer: 0,
                    explanation: "1 + 1 + 1 = 3, which is binary 11: sum bit 1, carry-out 1."
                },
                {
                    question: "Why is a ripple-carry adder called that?",
                    choices: [
                        "It ripples the clock between stages",
                        "Each stage waits for the carry from the previous stage",
                        "It only works with two bits"
                    ],
                    answer: 1,
                    explanation: "The carry has to travel stage by stage, which is also why wide ripple-carry adders are slow."
                }
            ]
        },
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
