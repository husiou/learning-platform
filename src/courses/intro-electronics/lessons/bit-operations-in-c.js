// Unit 4, step 3 of Intro Electronics: bit operations in C. Examples are file permissions and IP addresses,
// not the learner's own data format for the unit project.
export const bitOperationsInC = {
    unit: 4,
    order: 3,
    slug: "bit-operations-in-c",
    title: "Bit operations in C",
    summary: "AND, OR, XOR, NOT and shifts; setting, clearing and testing bits with masks; packing and extracting fields.",
    minutes: 60,
    sections: [
        {
            heading: "The operators",
            blocks: [
                {
                    type: "choice", id: "pretest-and", pretest: true,
                    question: "Before we explain it: you have a number and want to keep only its lowest 4 bits, and clear all the others. Which idea sounds right?",
                    choices: [
                        "AND it with a pattern that has ones only in the bits you want to keep",
                        "Add 4 to it",
                        "Divide it by 4"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Adding changes the value. It does not select bits.",
                        "Dividing by 4 shifts the bits down by two places. It does not keep a chosen group."
                    ],
                    explanation: "AND with a mask of ones keeps those bits and clears the rest. This pattern is the heart of bit manipulation."
                },
                "In Unit 1 you built AND, OR, XOR and NOT gates. C has the same operations, applied to every bit of two numbers at once. They are written & (AND), | (OR), ^ (XOR) and ~ (NOT). Two more move all the bits along: << shifts left, filling with zeros, and >> shifts right. Shifting left by n multiplies by 2^n, as long as nothing falls off the top.",
                {
                    type: "code",
                    text: "a = 11001010   b = 10101100   (8 bits)\n\na & b    10001000\na | b    11101110\na ^ b    01100110\n~a       00110101\na << 2   00101000     (top bits fall off)\na >> 2   00110010"
                },
                {
                    type: "trace", id: "ops-trace", finish: { step: 1, of: 1 },
                    question: "With a = 11001010 and b = 10101100, fill in each result as 8 bits. The first is done.",
                    columns: ["Expression", "Result (8 bits)"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["a & b", "10001000"],
                        ["a | b", { answer: "11101110" }],
                        ["a ^ b", { answer: "01100110" }],
                        ["~a", { answer: "00110101" }],
                        ["a << 2", { answer: "00101000" }]
                    ],
                    hint: "Go bit by bit, from the left. For ~, flip every bit. For << 2, move everything two places left and fill with 0.",
                    explanation: "OR is 1 where either has a 1. XOR is 1 where the bits differ. NOT flips every bit. The shift moves each bit two places up, and the two top bits are lost."
                },
                {
                    type: "fill", id: "shift-value",
                    question: "What is 5 << 3? (A number.)",
                    answers: ["40"],
                    hint: "Shifting left by 3 multiplies by 2 three times: 2 x 2 x 2 = 8.",
                    explanation: "5 x 8 = 40."
                }
            ]
        },
        {
            heading: "Masks: set, clear, test, toggle",
            blocks: [
                "Almost every bit trick is one of four moves, with a mask that has a single 1 in position i, written 1 << i.",
                {
                    type: "list",
                    items: [
                        "Set bit i to 1: x | (1 << i)",
                        "Clear bit i to 0: x & ~(1 << i)",
                        "Toggle bit i: x ^ (1 << i)",
                        "Test bit i: (x >> i) & 1"
                    ]
                },
                "Why do they work? OR with 1 gives 1 whatever the bit was, and OR with 0 leaves it alone. AND with 0 gives 0, and AND with 1 leaves it alone. XOR with 1 flips a bit, and XOR with 0 leaves it alone. So a mask with a single 1 touches exactly one bit.",
                {
                    type: "trace", id: "mask-trace",
                    question: "Starting from x = 00010001 each time (8 bits), what is x after each operation?",
                    columns: ["Operation", "Result (8 bits)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["set bit 3", { answer: "00011001" }],
                        ["clear bit 0", { answer: "00010000" }],
                        ["toggle bit 4", { answer: "00000001" }]
                    ],
                    hint: "Bit 0 is the rightmost. Set makes it 1, clear makes it 0, toggle flips it.",
                    explanation: "Setting bit 3 turns on the 8s place. Clearing bit 0 removes the 1. Toggling bit 4 turns off the 16 that was on."
                },
                {
                    type: "choice", id: "clear-expr",
                    question: "Which expression clears bit i of x and leaves the other bits alone?",
                    choices: [
                        "x & ~(1 << i)",
                        "x | (1 << i)",
                        "x ^ (1 << i)"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That sets the bit to 1.",
                        "That flips the bit, which clears it only if it was 1."
                    ],
                    explanation: "~(1 << i) has a 0 at position i and 1 everywhere else. ANDing with it clears bit i and keeps every other bit."
                }
            ]
        },
        {
            heading: "Fields: pack and extract",
            blocks: [
                "A group of neighbouring bits can hold one small number, called a field. To extract a field that starts at bit low and is width bits wide, shift it down to the bottom, then mask off the bits above it: (x >> low) & ((1 << width) - 1). To pack fields together, shift each one into place and OR them.",
                { type: "figure", diagram: "bit-mask", caption: "Extracting a 3-bit field from bits 5 to 3. AND with the mask keeps the field, and the shift brings it down to a plain number." },
                "A familiar example is Unix file permissions. A mode like 754 in octal is three groups of three bits: owner 7, group 5, others 4. Within each group, the bits mean read (4), write (2) and execute (1). 754 in octal is 492 in decimal. To get the group's permissions, shift by 3 and take the lowest 3 bits.",
                {
                    type: "fill", id: "group-perm",
                    question: "The mode is 754 in octal (492 in decimal). What is (mode >> 3) & 7, the group's permissions? (A number.)",
                    answers: ["5"],
                    hint: "Octal digits line up with groups of 3 bits. The group is the middle digit.",
                    explanation: "Shifting right by 3 drops the others digit, and & 7 keeps the lowest 3 bits, which is the middle digit: 5, read and execute."
                },
                "Another is an IPv4 address, which is four numbers from 0 to 255 packed into one 32-bit number. The address 192.168.1.10 is ((uint32_t)192 << 24) | ((uint32_t)168 << 16) | ((uint32_t)1 << 8) | 10. The casts to uint32_t matter: a plain 192 is a signed int, and shifting it left by 24 does not fit in a signed 32-bit number, which is undefined behaviour. Use unsigned types, or a suffix such as 1u, whenever you shift toward the top bit.",
                {
                    type: "fill", id: "ip-pack",
                    question: "What 32-bit number is 192.168.1.10? (Decimal, a number.)",
                    answers: ["3232235786"],
                    hint: "192 x 16,777,216 + 168 x 65,536 + 1 x 256 + 10.",
                    explanation: "3,221,225,472 + 11,010,048 + 256 + 10 = 3,232,235,786."
                }
            ]
        },
        {
            heading: "Idioms worth knowing",
            blocks: [
                "A few short expressions turn up so often that they are worth recognising. The key is x & (x - 1), which clears the lowest 1 bit of x: subtracting 1 turns the lowest 1 into a 0 and every 0 below it into a 1, so the AND removes exactly that bit. Two consequences follow. A number is a power of two (or zero) if x & (x - 1) is 0, because it has only one 1 to clear. And counting the 1 bits (the population count) can be done by clearing the lowest 1 until nothing is left, one pass per 1 bit.",
                "Another idiom rounds a number up to a multiple of a power of two, as memory allocators do to align addresses. To round x up to a multiple of 8, add 7 and clear the low three bits: (x + 7) & ~7. And in two's complement, negation is flip-and-add-one: -x is ~x + 1.",
                {
                    type: "trace", id: "idiom-trace",
                    question: "Evaluate each expression for the values shown. Give the result as a decimal number.",
                    columns: ["Expression", "x", "Result"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["x & (x - 1)", "96", { answer: "64" }],
                        ["x & (x - 1)", "64", { answer: "0" }],
                        ["(x + 7) & ~7", "13", { answer: "16" }],
                        ["(x + 7) & ~7", "17", { answer: "24" }]
                    ],
                    hint: "96 is 1100000 and 95 is 1011111. 13 + 7 is 20, which is 10100: clearing the low 3 bits leaves 10000.",
                    explanation: "96 & 95 clears the lowest 1 and leaves 64. 64 & 63 is 0, so 64 is a power of two. 13 rounds up to 16, and 17 to 24, the next multiples of 8."
                },
                {
                    type: "fill", id: "popcount",
                    question: "How many 1 bits are in 180, which is 10110100 in binary? (A number. This is how many times x = x & (x - 1) must run before x is 0.)",
                    answers: ["4"],
                    hint: "Count the 1s in 10110100.",
                    explanation: "There are four 1s, so the loop runs four times: 180, then 176, then 160, then 128, then 0."
                },
                {
                    type: "fill", id: "negate-8bit",
                    question: "In 8 bits, what is ~5 + 1, in decimal as an unsigned number? This is the two's complement pattern for -5. (A number.)",
                    answers: ["251"],
                    hint: "5 is 00000101. Flip every bit, then add 1.",
                    explanation: "~5 is 11111010, which is 250. Adding 1 gives 11111011, which is 251 unsigned and -5 as a signed byte (256 - 5)."
                }
            ]
        },
        {
            heading: "Flags and the precedence trap",
            blocks: [
                "A common use of single-bit masks is a set of flags in one integer: READ = 1, WRITE = 2, EXEC = 4. Combine them with OR (READ | EXEC is 5), test one with AND, and clear one with AND and NOT. There is a famous trap in the test: in C, == binds more tightly than &. So flags & EXEC == 0 is parsed as flags & (EXEC == 0), which is flags & 0, which is always 0. Always add the brackets: (flags & EXEC) == 0.",
                {
                    type: "code",
                    text: "enum { READ = 1, WRITE = 2, EXEC = 4 };\nint flags = READ | EXEC;           // 5\nif (flags & WRITE) { ... }         // false: bit 1 is 0\nif ((flags & EXEC) == 0) { ... }   // brackets needed\nflags &= ~EXEC;                    // clear EXEC, flags is now 1"
                },
                {
                    type: "choice", id: "precedence",
                    question: "In C, what does the condition if (flags & EXEC == 0) actually compute?",
                    choices: [
                        "flags & (EXEC == 0), which is always 0, so the test is never true",
                        "(flags & EXEC) == 0, which tests that the EXEC bit is clear",
                        "flags & EXEC, since the == 0 is ignored in a condition"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is what was meant, but == has higher precedence than &, so it is not what C does.",
                        "The comparison is evaluated, it is not ignored."
                    ],
                    explanation: "== is evaluated first, giving 0 (since EXEC is not 0), and anything AND 0 is 0. The condition is always false. Brackets fix it."
                },
                {
                    type: "fill", id: "flags-after-clear",
                    question: "flags is 5 (READ | EXEC) and the statement flags &= ~EXEC runs. What is flags afterwards? (A number.)",
                    answers: ["1"],
                    hint: "~EXEC clears bit 2 and keeps the others. 5 is 101.",
                    explanation: "5 is 101 in binary, and clearing bit 2 (the 4) leaves 001, which is 1: only READ remains."
                }
            ]
        },
        {
            heading: "Writing a field into a register",
            blocks: [
                "Extracting a field is shift and mask. Writing one is trickier, because the other bits of the register must stay the same. The recipe has two steps: clear the field's bits with AND and the inverted mask, then OR in the new value shifted into place. In C, reg = (reg & ~(mask << low)) | (value << low), where mask has width 1s, such as 7 for a 3-bit field. This read-modify-write pattern is how almost all hardware configuration registers are changed.",
                {
                    type: "trace", id: "field-write-trace",
                    question: "An 8-bit register holds 0xB5 (10110101). Write the 3-bit value 010 into the field at bits 4 to 2. Follow the steps and give each result in binary.",
                    columns: ["Step", "Value (binary)"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["Old register", "10110101"],
                        ["Field mask 111 << 2", { answer: "00011100" }],
                        ["Register with the field cleared", { answer: "10100001" }],
                        ["New value 010 << 2", { answer: "00001000" }],
                        ["OR the two together", { answer: "10101001" }]
                    ],
                    hint: "Clear: 10110101 AND 11100011. Then OR with 00001000.",
                    explanation: "The old field (bits 4 to 2 of 10110101) was 101 and is cleared to 000, leaving 10100001. ORing 00001000 gives 10101001, which is 0xA9. The bits outside the field were untouched."
                },
                {
                    type: "choice", id: "why-clear-first",
                    question: "Why must the field be cleared before the new value is ORed in?",
                    choices: [
                        "OR can only set bits, so old 1s in the field would remain and corrupt the result",
                        "OR gives an error if the field is not zero",
                        "The new value cannot be shifted unless the field is empty"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "OR never raises an error. It just gives the wrong bits.",
                        "Shifting does not depend on what is in the register."
                    ],
                    explanation: "OR cannot turn a 1 into a 0. If the field held 101 and you OR in 010, you would get 111, not 010."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Mixing up & and &&",
                    text: "& works on every bit of two numbers. && is the logical AND of two true or false values. 6 & 1 is 0, but 6 && 1 is true."
                },
                {
                    type: "note", title: "Shifting a signed value to the right",
                    text: "For a negative signed number, what >> fills in at the top is up to the compiler, usually copies of the sign bit. Use unsigned types for bit work."
                },
                {
                    type: "note", title: "Shifting by too many places",
                    text: "Shifting by the width of the type or more (usually 32 bits for an int, since small types are promoted to int first) is undefined in C. Check the shift amount."
                },
                {
                    type: "note", title: "Forgetting the width when using ~",
                    text: "~ flips every bit of the type, so ~a on an 8-bit variable is promoted to a wider int. Mask the result back to the width you want, or compare carefully."
                },
                {
                    type: "note", title: "Counting bits from 1",
                    text: "Bit 0 is the rightmost bit, the 1s place. Bit 3 is the 8s place."
                }
            ]
        }
    ],
    recap: [
        "& | ^ ~ work on every bit at once. << n multiplies by 2^n and >> n divides, shifting bits along. Bits pushed off the end are lost.",
        "Set a bit with x | (1 << i), clear with x & ~(1 << i), toggle with x ^ (1 << i), and test with (x >> i) & 1.",
        "A field is a few neighbouring bits. Extract with (x >> low) & mask, and pack by shifting each field into place and ORing.",
        "Use unsigned types for bit work, and watch the shift amount and the width.",
        "x & (x - 1) clears the lowest 1 bit: zero means a power of two, and repeating it counts the 1s. (x + 7) & ~7 rounds up to a multiple of 8, and -x is ~x + 1.",
        "Flags are single-bit masks: set with |, test with &, clear with & ~. Bracket every test, because == binds tighter than & in C.",
        "To write a field: clear it with & ~(mask << low), then OR in value << low. The other bits are untouched."
    ],
    quiz: [
        {
            question: "What is 11001010 & 10101100?",
            choices: ["10001000", "11101110", "01100110"],
            answer: 0,
            explanation: "AND gives 1 only where both have a 1."
        },
        {
            question: "What is 11001010 ^ 10101100?",
            choices: ["01100110", "10001000", "11101110"],
            answer: 0,
            explanation: "XOR gives 1 where the bits differ."
        },
        {
            question: "What does x << 2 do, if nothing falls off the top?",
            choices: ["Multiplies x by 4", "Adds 2 to x", "Divides x by 4"],
            answer: 0,
            explanation: "Each place of shift doubles the value."
        },
        {
            question: "What is 5 << 3?",
            choices: ["40", "15", "8"],
            answer: 0,
            explanation: "5 x 8 = 40."
        },
        {
            question: "Which sets bit 3 of x?",
            choices: ["x | (1 << 3)", "x & (1 << 3)", "x ^ 3"],
            answer: 0,
            explanation: "OR with a single 1 sets that bit and leaves the others."
        },
        {
            question: "Which clears bit 3 of x?",
            choices: ["x & ~(1 << 3)", "x | ~(1 << 3)", "x ^ ~(1 << 3)"],
            answer: 0,
            explanation: "AND with a mask that is 0 at bit 3 and 1 elsewhere."
        },
        {
            question: "Starting from 00010001, set bit 3. What is the result?",
            choices: ["00011001", "00010101", "00110001"],
            answer: 0,
            explanation: "Bit 3 is the 8s place."
        },
        {
            question: "The octal mode 754 is 492. What are the others' permissions, (mode & 7)?",
            choices: ["4", "5", "7"],
            answer: 0,
            explanation: "The last octal digit is 4, which is read only."
        },
        {
            question: "What is the difference between & and &&?",
            choices: ["& works on every bit, && on true or false values", "They are the same", "&& works on every bit"],
            answer: 0,
            explanation: "They are different operators with different results."
        }
    ]
};
