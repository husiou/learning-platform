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
        },
        {
            slug: "signed-numbers-and-overflow",
            title: "Signed numbers and overflow",
            summary: "Two's complement, sign extension, and the difference between carry-out and signed overflow.",
            body: [
                "A pattern of bits has no meaning until you decide how to read it. The four bits 1010 are 10 if you read them as an unsigned number, and -6 if you read them as a signed two's-complement number. When you work with bits, always ask which reading is intended.",
                "Two's complement is the usual way to store negative numbers. The leftmost bit has a negative weight. In four bits the weights are -8, 4, 2 and 1, so 1111 is -8 + 4 + 2 + 1 = -1. Four bits still make 16 patterns, but now they cover -8 to +7 instead of 0 to 15. In general, n bits cover -2^(n-1) up to 2^(n-1) - 1.",
                "To negate a number, invert every bit and add 1. For 3 (0011), inverting gives 1100 and adding 1 gives 1101, which is -8 + 4 + 1 = -3.",
                "Hardware adds a fixed number of bits and keeps only that many. If the sum needs one more bit, the extra bit is the carry-out and the result is cut off. For 1111 + 0001 the full answer is 10000, but the four-bit result is 0000 with a carry-out of 1. The carry-out tells you an unsigned result did not fit.",
                "Signed overflow is a different thing: the true mathematical answer is outside the signed range. Adding two positive numbers and getting a negative result is overflow, and so is adding two negative numbers and getting a positive result. 0101 + 0011 is 5 + 3 = 8, which does not fit in four signed bits, so the result 1000 reads as -8. There is no carry-out here, but there is signed overflow. And 1100 + 1101 is -4 + -3 = -7: the result 1001 is correct, with a carry-out of 1 and no overflow. So you can have either one without the other, or both, or neither.",
                "To widen a signed number, copy its leftmost bit into every new position. This is sign extension, and it keeps the value: 1101 (-3) becomes 11111101 (still -3), and 0011 becomes 00000011. Going the other way, truncation, just drops the top bits, and the value may change."
            ],
            takeaway: "The same bits can mean different numbers. Carry-out says an unsigned result did not fit; signed overflow says a signed result did not fit. They are separate flags.",
            quiz: [
                {
                    question: "What is 1111 as a four-bit two's-complement number?",
                    choices: ["15", "-1", "-7"],
                    answer: 1,
                    explanation: "The weights are -8, 4, 2, 1: -8 + 4 + 2 + 1 = -1."
                },
                {
                    question: "What range can eight-bit two's complement represent?",
                    choices: ["0 to 255", "-127 to 127", "-128 to 127"],
                    answer: 2,
                    explanation: "n bits cover -2^(n-1) to 2^(n-1) - 1, so eight bits cover -128 to 127."
                },
                {
                    question: "In four bits, 0110 + 0011 gives 1001. What happened?",
                    choices: [
                        "Signed overflow: 6 + 3 = 9 does not fit, so 1001 wrongly reads as -7",
                        "Nothing: 1001 is the correct answer",
                        "A carry-out of 1"
                    ],
                    answer: 0,
                    explanation: "Two positives gave a negative result. There is no carry-out, because the sum still fits in four bits."
                },
                {
                    question: "What is 1010 sign-extended from four bits to eight bits?",
                    choices: ["00001010", "11111010", "10100000"],
                    answer: 1,
                    explanation: "Copy the leftmost bit (1) into every new position. 1010 is -6, and 11111010 is also -6."
                },
                {
                    question: "Which statement about carry-out and signed overflow is true?",
                    choices: [
                        "They are always the same",
                        "They are different, and one can happen without the other",
                        "Signed overflow only happens when there is a carry-out"
                    ],
                    answer: 1,
                    explanation: "Carry-out is about an unsigned result not fitting; signed overflow is about a signed result not fitting."
                },
                {
                    question: "What is -2 in four-bit two's complement? (Invert 0010 and add 1.)",
                    choices: ["1101", "1110", "1010"],
                    answer: 1,
                    explanation: "Inverting 0010 gives 1101. Adding 1 gives 1110, which is -8 + 4 + 2 = -2."
                }
            ]
        }
    ],
    upcoming: [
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
