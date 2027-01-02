// Unit 4, step 5 of Intro Electronics: bit operators, masks and flags in C, in the short task-first shape.
// Fields, idioms and writing a register field are in the next lesson.
export const bitOperationsInC = {
    unit: 4,
    order: 5,
    slug: "bit-operations-in-c",
    format: "task",
    title: "Bit operations in C",
    summary: "The bit operators, the four mask moves (set, clear, toggle, test), and flags with the precedence trap.",
    minutes: 13,
    sections: [
        {
            heading: "The operators",
            blocks: [
                "C has the same operations as the gates you built, applied to every bit of two numbers at once: & (AND), | (OR), ^ (XOR) and ~ (NOT). << shifts left, filling with zeros, and >> shifts right. Shifting left by n multiplies by 2^n, as long as nothing falls off the top.",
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
                    hint: "OR is 1 where either has a 1. XOR is 1 where the bits differ.",
                    explanation: "OR is 1 where either has a 1. XOR is 1 where the bits differ. NOT flips every bit. The shift moves each bit two places up, and the two top bits are lost."
                },
                {
                    type: "fill", id: "shift-value",
                    question: "What is 5 << 3? (A number.)",
                    answers: ["40"],
                    hint: "Each shift left doubles the number.",
                    explanation: "5 × 8 = 40."
                }
            ]
        },
        {
            heading: "Masks: set, clear, test, toggle",
            blocks: [
                "Almost every bit trick is one of four moves, using a mask with a single 1 in position i, written 1 << i. Set bit i: x | (1 << i). Clear it: x & ~(1 << i). Toggle it: x ^ (1 << i). Test it: (x >> i) & 1. They work because OR with 1 forces a 1 and OR with 0 changes nothing, AND with 0 forces a 0 and AND with 1 changes nothing, and XOR with 1 flips a bit.",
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
                    hint: "Bit 0 is the rightmost bit.",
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
            heading: "Flags and the precedence trap",
            blocks: [
                "Single-bit masks make flags in one integer: READ = 1, WRITE = 2, EXEC = 4. Combine with OR (READ | EXEC is 5), test with AND, clear with AND and NOT. There is a famous trap: in C, == binds more tightly than &. So flags & EXEC == 0 is parsed as flags & (EXEC == 0), which is always 0. Always bracket the AND.",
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
                    explanation: "== is evaluated first, giving 0 (since EXEC is not 0), and anything AND 0 is 0. Brackets fix it."
                },
                {
                    type: "fill", id: "flags-after-clear",
                    question: "flags is 5 (READ | EXEC) and the statement flags &= ~EXEC runs. What is flags afterwards? (A number.)",
                    answers: ["1"],
                    hint: "5 is 101 in binary. EXEC is bit 2.",
                    explanation: "5 is 101, and clearing bit 2 (the 4) leaves 001, which is 1: only READ remains."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-bitops", title: "Build a flags toolkit",
                    brief: "Write a small C program with a set of flags in one integer, and functions that set, clear, toggle and test a flag. Print the value in binary after each call, and predict it first. Then write the test the wrong way (without the brackets), see it misbehave, and fix it. Try it on a second set of flags, such as the states of eight LEDs.",
                    rules: [
                        "Write set, clear, toggle and test functions using the four mask moves",
                        "Print the value in binary after each call, with your prediction beside it",
                        "Show the missing-bracket bug, explain it, and fix it",
                        "Reuse the functions for a second set of flags such as eight LEDs"
                    ],
                    lookFor: ["Did every printed value match your prediction?", "Can you explain why the unbracketed test never fires?"],
                    push: "Add a function that flips every flag at once with a single operator.",
                    reflect: {
                        question: "Which move did you use the most?",
                        options: [
                            { label: "Set and clear", next: "Set and clear are the bread and butter of hardware registers. Make them macros or small functions so you never retype the mask." },
                            { label: "Test", next: "Test is where the precedence trap lives. Make a habit of bracketing every mask test." },
                            { label: "Toggle", next: "Toggle is useful for blinking an output. Remember it flips the bit whatever it was, so it needs no test first." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "& | ^ ~ work on every bit at once. << n multiplies by 2^n as long as nothing falls off the top.",
        "Set: x | (1 << i). Clear: x & ~(1 << i). Toggle: x ^ (1 << i). Test: (x >> i) & 1.",
        "Flags are single-bit masks combined with OR. == binds tighter than &, so bracket every mask test."
    ],
    quiz: [
        {
            question: "You want to turn off bit 3 of a register and leave the rest alone. What do you write?",
            choices: ["reg &= ~(1 << 3)", "reg |= (1 << 3)", "reg ^= (1 << 3)"],
            answer: 0,
            explanation: "AND with a mask that has a 0 only at bit 3."
        },
        {
            question: "Your test if (flags & EXEC == 0) never fires, even when EXEC is clear. What is the cause?",
            choices: ["== binds tighter than &", "EXEC is too large", "flags is unsigned"],
            answer: 0,
            explanation: "It parses as flags & (EXEC == 0), which is always 0."
        },
        {
            question: "You want to flip an LED's bit on each loop. What do you use?",
            choices: ["XOR with a mask", "OR with a mask", "AND with a mask"],
            answer: 0,
            explanation: "XOR with 1 flips a bit whatever it was."
        },
        {
            question: "What is 1 << 4?",
            choices: ["16", "4", "8"],
            answer: 0,
            explanation: "Shifting left by n multiplies by 2^n."
        }
    ]
};
