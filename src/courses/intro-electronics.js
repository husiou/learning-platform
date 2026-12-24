// Intro Electronics: a computer engineering course in eight units, from bits to a small CPU.
// It follows the roadmap in the learner's intro-electronics study plan. The lessons teach the
// ideas and let you practice; the unit projects (like the 4-bit ALU) are yours to build.
// `upcoming` lists what is planned but not written yet. It shows on the course page and has no links.
export const introElectronics = {
    id: "intro-electronics",
    title: "Intro Electronics",
    description: "Computer engineering from bits to a small CPU, in eight units: logic, memory, circuits and embedded systems.",
    subtopics: [
        {
            slug: "bits-binary-and-hex",
            title: "Bits, binary and hex",
            summary: "How computers store numbers as bits, and how to convert between binary, decimal and hexadecimal.",
            body: [
                "A computer stores everything as bits. A bit is a single 0 or 1: in hardware, a low or high voltage, off or on. Four bits make a nibble and eight bits make a byte.",
                "In everyday decimal we use ten digits, and each place is worth ten times the one to its right. Binary works the same way with two digits, so each place is worth two times the one to its right: 1, 2, 4, 8, and so on. To read a binary number, add the weight of every place that holds a 1. So 1101 is 8 + 4 + 0 + 1 = 13.",
                "To go from decimal to binary, find the largest power of two that fits, subtract it, and repeat with what is left. For 13, the largest power of two that fits is 8, leaving 5. Then 4 fits, leaving 1, and 1 fits. So 13 = 8 + 4 + 1, which is 1101.",
                "Hexadecimal (hex) uses sixteen digits: 0 to 9, then A to F for 10 to 15. One hex digit stands for exactly four bits, so hex is a short way to write long binary numbers. The byte 1101 0110 is D6 in hex, because 1101 is D (13) and 0110 is 6.",
                "A fixed number of bits can only make a fixed number of patterns. With n bits there are 2 to the power n patterns, so four bits give 16 patterns, which as plain unsigned numbers are 0 to 15."
            ],
            takeaway: "Binary, decimal and hex are three ways to write the same bit pattern, and n bits can make 2 to the power n different patterns.",
            quiz: [
                {
                    question: "What is 1010 in binary, as a decimal number?",
                    choices: ["8", "10", "12"],
                    answer: 1,
                    explanation: "8 + 0 + 2 + 0 = 10."
                },
                {
                    question: "What is decimal 14 as a four-bit binary number?",
                    choices: ["1100", "1110", "1111"],
                    answer: 1,
                    explanation: "14 = 8 + 4 + 2, so the bits for 8, 4 and 2 are 1 and the bit for 1 is 0: 1110."
                },
                {
                    question: "What is the hexadecimal digit B in decimal?",
                    choices: ["11", "12", "13"],
                    answer: 0,
                    explanation: "A is 10, so B is 11."
                },
                {
                    question: "How many different patterns can four bits make?",
                    choices: ["8", "16", "32"],
                    answer: 1,
                    explanation: "Each extra bit doubles the count: 2 x 2 x 2 x 2 = 16."
                },
                {
                    question: "How many bits does one hex digit stand for?",
                    choices: ["2", "4", "8"],
                    answer: 1,
                    explanation: "Sixteen digits need exactly four bits, because 2 to the power 4 is 16."
                }
            ]
        }
    ],
    upcoming: [
        { title: "Signed numbers and overflow", summary: "Two's complement, sign extension, and the difference between carry-out and signed overflow.", unit: "Unit 1" },
        { title: "Boolean logic", summary: "Gates, truth tables, De Morgan's laws and simplifying logic.", unit: "Unit 1" },
        { title: "Combinational building blocks", summary: "Multiplexers, decoders and adders.", unit: "Unit 1" },
        { title: "From blocks to an ALU", summary: "What an ALU does, and how to specify and test one.", unit: "Unit 1" },
        { title: "Sequential logic", summary: "Flip-flops, registers, counters, state machines and timing.", unit: "Unit 2" },
        { title: "Computer architecture", summary: "Datapath, instruction sets, RISC-V assembly and memory.", unit: "Unit 3" },
        { title: "Systems programming", summary: "The C memory model, bit operations, caches and debugging.", unit: "Unit 4" },
        { title: "Circuit analysis", summary: "KCL and KVL, nodal analysis, AC behavior, transients and RLC circuits.", unit: "Unit 5" },
        { title: "Electronics", summary: "Diodes, transistors, MOSFETs and op-amps.", unit: "Unit 6" },
        { title: "Embedded systems and Verilog", summary: "Microcontroller peripherals, protocols, RTL and testbenches.", unit: "Unit 7" },
        { title: "Capstone", summary: "Plan, build, test and present a small project.", unit: "Unit 8" }
    ]
};
