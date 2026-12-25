// Lesson 1 of Intro Electronics. Based on the learner's own Unit 1 notes on numerical representations.
export const bitsBinaryAndHex = {
    slug: "bits-binary-and-hex",
    title: "Bits, binary and hex",
    summary: "How computers store numbers as bits, and how to convert between binary, decimal and hexadecimal.",
    minutes: 30,
    lesson: "/lessons/bit-flipper.html",
    sections: [
        {
            heading: "Everything is bits",
            blocks: [
                "A computer stores everything (numbers, text, pictures, programs) as bits. A bit is a single 0 or 1. In hardware it is a voltage that is either low or high. Two values are enough because a circuit only has to tell \"off\" from \"on\", and that is much easier to do reliably than telling ten different voltages apart.",
                "Bits come in groups. Four bits are a nibble and eight bits are a byte. Almost everything later in this course (logic gates, adders, memory) works on groups of bits at once.",
                "How many different patterns can a group of bits make? Each extra bit doubles the count, because every existing pattern can be followed by a 0 or by a 1. One bit makes 2 patterns, two bits make 4, three bits make 8, and n bits make 2 to the power n.",
                {
                    type: "fill", id: "patterns-fill",
                    question: "How many different patterns can 4 bits make?",
                    answers: ["16"],
                    hint: "Double once per bit: 2, 4, 8, and then one more doubling.",
                    explanation: "2 x 2 x 2 x 2 = 16, which is 2 to the power 4."
                },
                {
                    type: "choice", id: "patterns-choice",
                    question: "A sensor reports one of 200 different states. What is the smallest number of bits that can label every state?",
                    choices: ["7 bits", "8 bits", "200 bits"],
                    answer: 1,
                    feedback: [
                        "7 bits make only 2^7 = 128 patterns. That is not enough for 200.",
                        "",
                        "You do not need one bit per state. Bits combine, so a few bits make many patterns."
                    ],
                    explanation: "8 bits make 2^8 = 256 patterns, which covers 200. 7 bits would only give 128."
                }
            ]
        },
        {
            heading: "Reading a binary number",
            blocks: [
                {
                    type: "fill", id: "pretest-1101", pretest: true,
                    question: "Before we explain it: what do you think the binary number 1101 is in everyday decimal? Take a guess.",
                    answers: ["13"],
                    hint: "No problem if you are not sure. This section shows how, and you can come back and check your guess afterwards.",
                    explanation: "1101 is 13. The next paragraphs show where that comes from."
                },
                "In everyday decimal we use ten digits, and each place is worth ten times the place to its right: ones, tens, hundreds. Binary works the same way with two digits, so each place is worth two times the place to its right: 1, 2, 4, 8, 16 and so on. These values are called the place values or weights.",
                { type: "figure", diagram: "place-value", caption: "Each place in a binary number has a weight, and the weights double from right to left. Add up the weights of the places that hold a 1." },
                {
                    type: "example", title: "Worked example: read 1101",
                    steps: [
                        "Write the weights above the bits, right to left: 1, 2, 4, 8. So the bits 1 1 0 1 sit under 8 4 2 1.",
                        "Keep the weights where the bit is 1: 8, 4 and 1. Drop the weight 2, because its bit is 0.",
                        "Add them: 8 + 4 + 1 = 13."
                    ]
                },
                {
                    type: "fill", id: "read-1010",
                    question: "What is the binary number 1010 in decimal?",
                    answers: ["10"],
                    hint: "The bits sit under the weights 8, 4, 2, 1. Add the weights where the bit is 1.",
                    explanation: "8 + 0 + 2 + 0 = 10."
                },
                {
                    type: "choice", id: "read-10000",
                    question: "What is the binary number 10000 in decimal?",
                    choices: ["10", "16", "32"],
                    answer: 1,
                    feedback: [
                        "That is the decimal number written with the same digits. In binary, a 1 in the fifth place is worth more than that.",
                        "",
                        "The fifth place from the right is worth 16, not 32. The weights are 1, 2, 4, 8, 16."
                    ],
                    explanation: "Only the fifth place from the right holds a 1, and that place is worth 16."
                },
                "Two names you will meet all through the course. The leftmost bit has the biggest weight, so it is the most significant bit (MSB). The rightmost bit has the smallest weight, the 1, so it is the least significant bit (LSB). Engineers number the bits starting from 0 at the right, so bit 0 is the LSB, and bit n has the weight 2 to the power n. In an 8-bit byte the MSB is bit 7, worth 128.",
                {
                    type: "fill", id: "bit-numbering",
                    question: "Bits are numbered from 0 at the right. What is the weight of bit 5?",
                    answers: ["32"],
                    hint: "Bit n has the weight 2 to the power n. What is 2 to the power 5?",
                    explanation: "Bit 5 has the weight 2^5 = 32. The weights for bits 0 to 5 are 1, 2, 4, 8, 16 and 32."
                }
            ]
        },
        {
            heading: "Converting decimal to binary",
            blocks: [
                "To go the other way, find the largest weight that fits in the number, put a 1 there, subtract it, and repeat with what is left. Every weight you skip gets a 0.",
                {
                    type: "example", title: "Worked example: write 37 in binary",
                    steps: [
                        "The weights up to 37 are 32, 16, 8, 4, 2, 1. The next one, 64, is too big.",
                        "32 fits: put a 1 under 32. 37 - 32 leaves 5.",
                        "16 does not fit in 5 and 8 does not fit: put 0s under 16 and 8.",
                        "4 fits: put a 1 under 4. 5 - 4 leaves 1.",
                        "2 does not fit: put a 0. 1 fits: put a 1.",
                        "Read the bits left to right: 100101. Check by adding the weights: 32 + 4 + 1 = 37."
                    ]
                },
                "A second method needs no table of weights. Divide by 2 again and again, writing down each remainder, until you reach 0. The remainders, read from last to first, are the bits. For 37: 37 / 2 = 18 remainder 1; 18 / 2 = 9 remainder 0; 9 / 2 = 4 remainder 1; 4 / 2 = 2 remainder 0; 2 / 2 = 1 remainder 0; 1 / 2 = 0 remainder 1. Reading the remainders from the bottom up gives 100101 again.",
                {
                    type: "trace", id: "finish-div-22",
                    finish: { step: 1, of: 2 },
                    question: "Convert 22 to binary with the divide-by-2 method. The quotients are filled in. Write each remainder, then read the remainders from the bottom up to get the binary number.",
                    columns: ["Step", "Number", "Quotient", "Remainder"],
                    rowLabels: ["step 1", "step 2", "step 3", "step 4", "step 5"],
                    rows: [
                        ["1", "22", "11", { answer: "0" }],
                        ["2", "11", "5", { answer: "1" }],
                        ["3", "5", "2", { answer: "1" }],
                        ["4", "2", "1", "0"],
                        ["5", "1", "0", "1"]
                    ],
                    hint: "The remainder is what is left over after dividing by 2, so it is 0 for an even number and 1 for an odd number.",
                    explanation: "22 is even (0), 11 is odd (1), 5 is odd (1), 2 is even (0), 1 is odd (1). Reading from the bottom up: 10110."
                },
                {
                    type: "trace", id: "finish-div-45",
                    finish: { step: 2, of: 2 },
                    question: "Now one with only the starting number given. Convert 45 to binary: fill in each quotient and remainder.",
                    columns: ["Step", "Number", "Quotient", "Remainder"],
                    rowLabels: ["step 1", "step 2", "step 3", "step 4", "step 5", "step 6"],
                    rows: [
                        ["1", "45", { answer: "22" }, { answer: "1" }],
                        ["2", "22", { answer: "11" }, { answer: "0" }],
                        ["3", "11", { answer: "5" }, { answer: "1" }],
                        ["4", "5", { answer: "2" }, { answer: "1" }],
                        ["5", "2", { answer: "1" }, { answer: "0" }],
                        ["6", "1", { answer: "0" }, { answer: "1" }]
                    ],
                    hint: "Each Number is the previous Quotient. Divide it by 2, drop any fraction, and keep what is left over as the Remainder.",
                    explanation: "The remainders from the bottom up are 1, 0, 1, 1, 0, 1, so 45 is 101101. Check: 32 + 8 + 4 + 1 = 45."
                },
                {
                    type: "fill", id: "to-binary-25",
                    question: "Write decimal 25 in binary.",
                    answers: ["11001", "011001", "00011001", "0b11001"],
                    hint: "25 = 16 + 8 + 1. Put a 1 under 16, 8 and 1, and a 0 under 4 and 2.",
                    explanation: "16 + 8 + 1 = 25, so the bits for 16, 8 and 1 are 1: 11001."
                },
                {
                    type: "fill", id: "to-binary-100",
                    question: "Write decimal 100 in binary. (Hint: 64 is the largest weight that fits.)",
                    answers: ["1100100", "01100100", "0b1100100"],
                    hint: "100 - 64 = 36. Then 32 fits, leaving 4, and 4 fits.",
                    explanation: "100 = 64 + 32 + 4, so the bits for 64, 32 and 4 are 1: 1100100."
                }
            ]
        },
        {
            heading: "Hexadecimal",
            blocks: [
                "Long binary numbers are hard to read and easy to copy wrong. Hexadecimal (hex) fixes that. It has sixteen digits: 0 to 9, and then A to F for the values 10 to 15.",
                {
                    type: "code",
                    text: "hex digit :  0    1    2    3    4    5    6    7\nbinary    : 0000 0001 0010 0011 0100 0101 0110 0111\n\nhex digit :  8    9    A    B    C    D    E    F\nbinary    : 1000 1001 1010 1011 1100 1101 1110 1111\nvalue     :  8    9   10   11   12   13   14   15"
                },
                "The key fact is that one hex digit stands for exactly four bits, because four bits make exactly 16 patterns. So you can convert a long binary number to hex without any arithmetic: split it into groups of four from the right and replace each group with its digit.",
                { type: "figure", diagram: "hex-nibbles", caption: "One hex digit covers exactly four bits, so a byte is always two hex digits." },
                {
                    type: "example", title: "Worked example: convert 1101 0110 to hex, and 0x2A to decimal",
                    steps: [
                        "Split the byte into nibbles: 1101 and 0110.",
                        "1101 is 13, which is the digit D. 0110 is 6. So the byte is D6 in hex.",
                        "Going the other way, 0x2A means the digits 2 and A. A hex number is read with place values of 16, so 0x2A = 2 x 16 + 10 = 42.",
                        "The prefix 0x just tells you that the digits that follow are hex."
                    ]
                },
                {
                    type: "choice", id: "hex-b",
                    question: "Which hex digit stands for the bits 1011?",
                    choices: ["9", "B", "D"],
                    answer: 1,
                    feedback: [
                        "9 is 1001. Compare: 1011 has an 8, a 2 and a 1 in it.",
                        "",
                        "D is 1101. The bits 1011 are 8 + 2 + 1."
                    ],
                    explanation: "1011 is 8 + 2 + 1 = 11, and the hex digit for 11 is B."
                },
                {
                    type: "fill", id: "hex-f0",
                    question: "Write the byte 1111 0000 in hex (two digits).",
                    answers: ["F0", "0xF0"],
                    hint: "Convert each nibble separately. 1111 is 15.",
                    explanation: "1111 is 15, which is F, and 0000 is 0. So the byte is F0."
                },
                {
                    type: "fill", id: "hex-2a",
                    question: "What is 0x3C in decimal?",
                    answers: ["60"],
                    hint: "The digits are 3 and C, and C is 12. The 3 is in the sixteens place: 3 x 16 + 12.",
                    explanation: "3 x 16 + 12 = 48 + 12 = 60."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Reading \"10\" as ten",
                    text: "The binary number 10 is two, not ten. Whenever the base is not obvious, say which one you mean: write 0b10 for binary, 0x10 for hex (that is sixteen) and plain 10 for decimal."
                },
                {
                    type: "note", title: "Counting patterns versus the largest value",
                    text: "n bits make 2^n patterns, but as plain unsigned numbers they run from 0 up to 2^n - 1, because 0 uses up one of the patterns. Four bits make 16 patterns and count from 0 to 15."
                },
                {
                    type: "note", title: "Dropping leading zeros when the width matters",
                    text: "5 is 101 in binary, but in an eight-bit register it is 0000 0101. Leading zeros do not change the value, but they do change how many bits you are using, and that matters when you add or when you convert to hex."
                },
                {
                    type: "fill", id: "max-8-bits",
                    question: "What is the largest decimal number that eight bits can hold, as a plain unsigned number?",
                    answers: ["255"],
                    hint: "Eight bits make 2^8 = 256 patterns. One of them is 0.",
                    explanation: "The patterns run from 0 to 255, which is 2^8 - 1. In hex that is FF."
                }
            ]
        }
    ],
    recap: [
        "A bit is a 0 or a 1, a nibble is 4 bits and a byte is 8 bits. n bits make 2^n patterns.",
        "To read binary, add the place values (1, 2, 4, 8, ...) of the bits that are 1.",
        "To write a decimal number in binary, subtract the largest weight that fits, repeat, or divide by 2 and read the remainders from the last to the first.",
        "One hex digit is exactly four bits. Hex uses 0 to 9 and A to F (10 to 15).",
        "Always know which base a number is in: 10 can mean two, ten or sixteen."
    ],
    quiz: [
        {
            question: "How many different patterns can 6 bits make?",
            choices: ["12", "36", "64"],
            answer: 2,
            explanation: "2^6 = 64. Each of the 6 bits doubles the count."
        },
        {
            question: "What is the binary number 101101 in decimal?",
            choices: ["43", "45", "47"],
            answer: 1,
            explanation: "32 + 8 + 4 + 1 = 45. The bits for 32, 8, 4 and 1 are 1."
        },
        {
            question: "What is decimal 77 in binary?",
            choices: ["1001101", "1100101", "1001011"],
            answer: 0,
            explanation: "77 = 64 + 8 + 4 + 1, so the bits for 64, 8, 4 and 1 are 1: 1001101. The other two choices are 101 and 75."
        },
        {
            question: "What is the hex number 7C in binary?",
            choices: ["1100 0111", "0111 1100", "0111 1000"],
            answer: 1,
            explanation: "7 is 0111 and C (12) is 1100. The digits keep their order: 0111 1100."
        },
        {
            question: "What is the byte 1010 1111 in hex?",
            choices: ["AF", "FA", "AE"],
            answer: 0,
            explanation: "1010 is 10, which is A, and 1111 is 15, which is F. The first nibble is the first digit."
        },
        {
            question: "What is the largest unsigned number that 10 bits can hold?",
            choices: ["1000", "1023", "1024"],
            answer: 1,
            explanation: "10 bits make 2^10 = 1024 patterns, counting from 0. So the largest value is 1023."
        },
        {
            question: "Why do engineers often write numbers in hex instead of binary?",
            choices: [
                "Computers store all their numbers in hex form internally",
                "Each hex digit is exactly four bits, so it is short and easy to convert",
                "Hex numbers are always smaller in value than binary ones"
            ],
            answer: 1,
            explanation: "Computers store bits. Hex is just a compact way for people to write them, and each digit maps to a nibble."
        },
        {
            question: "Adding one more bit to a group of bits does what to the number of patterns?",
            choices: ["Adds 1 pattern", "Doubles it", "Adds 2 patterns"],
            answer: 1,
            explanation: "Every existing pattern can be followed by a 0 or a 1, so the count doubles."
        },
        {
            question: "What is 0xFF in decimal?",
            choices: ["15", "255", "256"],
            answer: 1,
            explanation: "F is 15, so 0xFF = 15 x 16 + 15 = 255. It is also all eight bits set to 1."
        }
    ]
};
