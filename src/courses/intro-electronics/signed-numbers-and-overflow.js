// Lesson 2 of Intro Electronics. Based on the learner's Unit 1 notes: two's complement,
// fixed-width arithmetic, carry-out versus signed overflow, sign extension and truncation.
export const signedNumbersAndOverflow = {
    slug: "signed-numbers-and-overflow",
    title: "Signed numbers and overflow",
    summary: "Two's complement, sign extension, and the difference between carry-out and signed overflow.",
    minutes: 40,
    lesson: "/lessons/overflow-lab.html",
    sections: [
        {
            heading: "The same bits can mean different numbers",
            blocks: [
                "A pattern of bits has no meaning until you decide how to read it. The four bits 1010 are 10 if you read them as an unsigned number, and -6 if you read them as a signed two's-complement number. The hardware does not know which one you meant. The meaning lives in the design, so whenever you work with bits, ask which reading is intended.",
                "We need a way to store negative numbers, and it should let the same adder circuit work for positive and negative numbers. Two's complement is the way almost every computer does it.",
                {
                    type: "choice", id: "meaning",
                    question: "The four bits 1000 sit in a register. What number is it?",
                    choices: ["8", "-8", "It depends on whether we read it as unsigned or signed"],
                    answer: 2,
                    feedback: [
                        "That is correct if the bits are unsigned, but the bits alone do not say that.",
                        "That is correct if the bits are signed two's complement, but the bits alone do not say that.",
                        ""
                    ],
                    explanation: "Unsigned it is 8. As four-bit two's complement it is -8. The bits are the same."
                }
            ]
        },
        {
            heading: "Two's complement",
            blocks: [
                {
                    type: "choice", id: "pretest-1111", pretest: true,
                    question: "Before we explain it: a computer needs to store negative numbers with only bits. If four bits can mean 1111, what do you guess is a sensible signed meaning for it?",
                    choices: ["15", "-1", "-7"],
                    answer: 1,
                    feedback: [
                        "15 is the unsigned reading. Signed numbers need to give up some patterns to make room for negatives, so 1111 can mean something else.",
                        "",
                        "Not this one, but guessing was the right move. You will see where the real value comes from in a moment."
                    ],
                    explanation: "1111 is -1 in four-bit two's complement. The reason comes next."
                },
                "In two's complement, the leftmost bit has a negative weight. In four bits the weights are -8, 4, 2 and 1. You add up the weights of the bits that are 1, exactly like unsigned binary, except that the leftmost place counts as a negative number.",
                { type: "figure", diagram: "twos-weights", caption: "In two's complement the leftmost bit counts as a negative number. Everything else is added as usual." },
                {
                    type: "example", title: "Worked example: read 1011 as four-bit two's complement",
                    steps: [
                        "Write the weights: -8, 4, 2, 1.",
                        "The bits are 1, 0, 1, 1, so keep -8, 2 and 1 and drop 4.",
                        "Add: -8 + 2 + 1 = -5."
                    ]
                },
                "Four bits still make 16 patterns, but they now cover -8 to +7 instead of 0 to 15. In general, n bits cover -2^(n-1) up to 2^(n-1) - 1. Notice that there is one more negative number than positive: the range has no +8. A leftmost bit of 1 always means a negative number, which makes it easy to spot the sign.",
                {
                    type: "fill", id: "read-1100",
                    question: "What is 1100 as a four-bit two's-complement number?",
                    answers: ["-4"],
                    hint: "The weights are -8, 4, 2, 1. Keep the weights where the bit is 1.",
                    explanation: "-8 + 4 = -4."
                },
                {
                    type: "choice", id: "range-8",
                    question: "What range can eight-bit two's complement represent?",
                    choices: ["0 to 255", "-127 to 127", "-128 to 127"],
                    answer: 2,
                    feedback: [
                        "That is the range of eight unsigned bits. Two's complement spends half the patterns on negatives.",
                        "That would waste a pattern. There is one more negative number than positive.",
                        ""
                    ],
                    explanation: "n bits cover -2^(n-1) to 2^(n-1) - 1, so eight bits cover -128 to 127."
                },
                {
                    type: "fill", id: "smallest-5",
                    question: "What is the smallest number that five-bit two's complement can hold?",
                    answers: ["-16"],
                    hint: "The leftmost weight of a five-bit number is -2^4.",
                    explanation: "The leftmost bit is worth -16, and 10000 is -16. The other bits only add."
                }
            ]
        },
        {
            heading: "Negating a number",
            blocks: [
                "To get the negative of a number, invert every bit and then add 1. The reason it works: a number plus its inverted bits is all ones (1111 in four bits), and all ones is -1, so inverting gives -x - 1, and adding 1 gives -x.",
                {
                    type: "example", title: "Worked example: find -3 in four bits",
                    steps: [
                        "Start with +3: 0011.",
                        "Invert every bit: 1100.",
                        "Add 1: 1101.",
                        "Check: -8 + 4 + 1 = -3."
                    ]
                },
                {
                    type: "trace", id: "finish-negate-6",
                    finish: { step: 1, of: 2 },
                    question: "Find -6 in four bits, following the same steps as the example. The first and last rows are filled in.",
                    columns: ["Step", "Four bits", "Value"],
                    rowLabels: ["start", "invert", "add 1", "read it"],
                    rows: [
                        ["Start with +6", "0110", "6"],
                        ["Invert every bit", { answer: "1001" }, "-7"],
                        ["Add 1", { answer: "1010" }, { answer: "-6" }],
                        ["Read it as signed", "1010", "-6"]
                    ],
                    hint: "Flip each bit of 0110 for the second row, then add 1 to that result. A number and its inverted bits make 1111, which is -1, so inverting 6 gives -7.",
                    explanation: "0110 inverts to 1001, which is -7. Adding 1 gives 1010, which is -6: -8 + 2 = -6."
                },
                {
                    type: "trace", id: "finish-negate-7",
                    finish: { step: 2, of: 2 },
                    question: "Now with only the start filled in. Find -7 in four bits.",
                    columns: ["Step", "Four bits", "Value"],
                    rowLabels: ["start", "invert", "add 1", "read it"],
                    rows: [
                        ["Start with +7", "0111", "7"],
                        ["Invert every bit", { answer: "1000" }, { answer: "-8" }],
                        ["Add 1", { answer: "1001" }, { answer: "-7" }],
                        ["Read it as signed", { answer: "1001" }, { answer: "-7" }]
                    ],
                    hint: "Invert 0111 to get 1000, add 1 to get 1001. Inverting x always gives -x - 1, and adding 1 gives -x.",
                    explanation: "0111 inverts to 1000 (-8), and adding 1 gives 1001: -8 + 1 = -7."
                },
                {
                    type: "fill", id: "negate-5",
                    question: "Write -5 as a four-bit two's-complement number.",
                    answers: ["1011", "0b1011"],
                    hint: "Start from 5 = 0101. Invert the bits, then add 1.",
                    explanation: "0101 inverts to 1010, and 1010 + 1 = 1011. Check: -8 + 2 + 1 = -5."
                },
                {
                    type: "choice", id: "negate-min",
                    question: "In four bits, what is the negative of 1000 (that is, of -8)?",
                    choices: ["0111", "1000 again, because +8 does not fit", "0000"],
                    answer: 1,
                    feedback: [
                        "That is only the inverted bits. Add 1 to finish negating.",
                        "",
                        "Not zero: the result would be a number, not nothing. Work through invert and add 1."
                    ],
                    explanation: "Invert 1000 to get 0111 and add 1 to get 1000. There is no +8 in four bits, so the most negative number is its own negative."
                }
            ]
        },
        {
            heading: "Adding in a fixed number of bits",
            blocks: [
                "Hardware adds a fixed number of bits and keeps only that many. If the full sum needs one more bit, that extra bit is the carry-out, and the result is cut off at the width of the adder.",
                {
                    type: "example", title: "Worked example: 1111 + 0001 in four bits",
                    steps: [
                        "Add as usual, right to left: 1 + 1 = 10, so write 0 and carry 1, and the carry keeps going through every column.",
                        "The full answer is 10000, which needs five bits.",
                        "Keep four bits: the result is 0000, and the carry-out is 1."
                    ]
                },
                "The carry-out is the signal that an unsigned result did not fit. Read as unsigned, 1111 + 0001 is 15 + 1 = 16, and 16 does not fit in four bits. Read as signed, the same addition is -1 + 1 = 0, which is exactly what 0000 says. So the same hardware result is a failure in one reading and perfectly right in the other.",
                {
                    type: "fill", id: "add-9-7",
                    question: "In four bits, 1001 + 0111 gives a four-bit result and a carry-out. What is the four-bit result?",
                    answers: ["0000"],
                    hint: "The full answer is 9 + 7 = 16, which is 10000 in binary. Keep only the right four bits.",
                    explanation: "The full sum is 10000. The four-bit result is 0000 and the carry-out is 1."
                }
            ]
        },
        {
            heading: "Signed overflow",
            blocks: [
                "Signed overflow is a different thing from a carry-out. It means the true mathematical answer is outside the signed range, so the stored result is wrong. The test is simple: overflow happens when you add two numbers of the same sign and the result has the opposite sign. Two positives that give a negative is overflow, and so is two negatives that give a positive.",
                {
                    type: "example", title: "Worked example: 0101 + 0011 in four bits",
                    steps: [
                        "The operands are 5 and 3, both positive.",
                        "The sum is 1000. That has no carry-out, because the sum still fits in four bits.",
                        "But 1000 is -8 as a signed number. Two positives gave a negative: signed overflow. The true answer, 8, does not fit in -8 to 7."
                    ]
                },
                {
                    type: "example", title: "Worked example: 1100 + 1101 in four bits",
                    steps: [
                        "The operands are -4 and -3, both negative.",
                        "The full sum is 11001, so the result is 1001 and the carry-out is 1.",
                        "1001 is -7, which is the correct answer for -4 + -3, and it has the same sign as the operands. There is a carry-out, but no signed overflow."
                    ]
                },
                { type: "figure", diagram: "number-ring", caption: "Think of the sixteen four-bit patterns as a ring. Counting up past 7 lands on -8 (signed overflow), and counting up past -1 lands on 0 (carry-out)." },
                "These two flags are independent. You can have a carry-out without overflow, overflow without a carry-out, both, or neither. Adding numbers of different signs can never overflow, because the true answer always lies between the two operands.",
                {
                    type: "choice", id: "overflow-6-6",
                    question: "In four bits, 0110 + 0110 gives 1100. What happened?",
                    choices: [
                        "Signed overflow: 6 + 6 = 12 does not fit, so 1100 wrongly reads as -4",
                        "Nothing went wrong: 1100 is the correct answer in four bits",
                        "A carry-out of 1, and no signed overflow at all"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "1100 is -4 when signed. 6 + 6 should be 12, so the result is wrong.",
                        "The sum 1100 fits in four bits, so there is no carry-out. The problem is the sign: two positives gave a negative."
                    ],
                    explanation: "Two positive operands gave a negative result. There is no carry-out, because the sum fits in four bits."
                },
                {
                    type: "choice", id: "overflow-8-minus1",
                    question: "In four bits, 1000 + 1111 is -8 + -1. Which flags are set?",
                    choices: ["Carry-out only", "Signed overflow only", "Both carry-out and signed overflow"],
                    answer: 2,
                    feedback: [
                        "There is a carry-out (the full sum is 10111), but check the signs too: two negatives gave a positive result 0111.",
                        "There is signed overflow, but the full sum 10111 also needs a fifth bit, so there is a carry-out as well.",
                        ""
                    ],
                    explanation: "The full sum is 10111, so the result is 0111 and the carry-out is 1. -8 + -1 = -9 does not fit, and the result reads as +7: overflow too."
                },
                {
                    type: "fill", id: "no-overflow-diff",
                    question: "In four bits, 0011 + 1101 is 3 + -3. Does signed overflow happen? Answer yes or no.",
                    answers: ["no", "n"],
                    hint: "The operands have different signs. Can the answer ever be outside the range then?",
                    explanation: "No. The result is 0000, which is the correct answer 0. There is a carry-out of 1, but no signed overflow. Different-sign operands never overflow."
                }
            ]
        },
        {
            heading: "Sign extension and truncation",
            blocks: [
                "To widen a signed number, copy its leftmost bit into every new position. This is sign extension, and it keeps the value: 1101 (-3) becomes 11111101, which is still -3, and 0011 becomes 00000011. Padding with zeros would be wrong for a negative number: 00001101 is 13.",
                "Going the other way, truncation, just drops the top bits. The value is only kept if the dropped bits were copies of the new leftmost bit. Truncating 00010110 (22) to four bits gives 0110, which is 6, a different number.",
                {
                    type: "fill", id: "extend-0101",
                    question: "Sign-extend the four-bit number 1010 to eight bits.",
                    answers: ["11111010", "0b11111010"],
                    hint: "The leftmost bit is 1, so copy a 1 into the four new places.",
                    explanation: "1010 is -6, and 11111010 is also -6: -128 + 64 + 32 + 16 + 8 + 2 = -6."
                },
                {
                    type: "choice", id: "truncate",
                    question: "Truncate the eight-bit number 00010110 (22) to its right four bits. What do you get?",
                    choices: ["22 still, because truncation keeps the value", "6, a different value", "-6"],
                    answer: 1,
                    feedback: [
                        "Truncation can change the value. It is only safe when the dropped bits are copies of the leftmost remaining bit.",
                        "",
                        "The right four bits are 0110, and the leftmost of them is 0, so the value is positive."
                    ],
                    explanation: "The right four bits are 0110, which is 6. The dropped bits held information that is now gone."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Treating carry-out as overflow",
                    text: "Carry-out is about unsigned results. Signed overflow is about signed results. A signed addition can carry out and still be correct, and it can overflow without any carry-out."
                },
                {
                    type: "note", title: "Forgetting the width",
                    text: "1111 is -1 in four bits, but 00001111 is 15 in eight bits. A negative number must be sign-extended, not padded with zeros, when you make it wider."
                },
                {
                    type: "note", title: "Expecting a +8",
                    text: "Four-bit two's complement goes from -8 to +7. Negating -8 does not give +8, it gives -8 again, because the positive side is one number shorter."
                },
                {
                    type: "fill", id: "mistake-flag",
                    question: "Which flag does the hardware use to say \"this signed result is wrong\"? Answer carry or overflow.",
                    answers: ["overflow", "signed overflow", "v"],
                    hint: "One flag is about unsigned results, and the other is about signed results.",
                    explanation: "Signed overflow. The carry-out says an unsigned result did not fit."
                }
            ]
        }
    ],
    recap: [
        "The same bits can mean different numbers. Decide whether they are unsigned or signed before reading them.",
        "In two's complement the leftmost bit has a negative weight. n bits cover -2^(n-1) to 2^(n-1) - 1.",
        "To negate, invert every bit and add 1. The most negative number is its own negative.",
        "Carry-out says an unsigned result did not fit. Signed overflow says a signed result did not fit: same-sign operands gave a result of the opposite sign.",
        "Widen a signed number by copying its leftmost bit (sign extension). Truncating can change the value."
    ],
    quiz: [
        {
            question: "What is 1110 as a four-bit two's-complement number?",
            choices: ["-2", "-6", "14"],
            answer: 0,
            explanation: "-8 + 4 + 2 = -2. (14 is the unsigned reading; -6 is 1010.)"
        },
        {
            question: "What range can six-bit two's complement represent?",
            choices: ["-31 to 31", "-32 to 31", "-32 to 32"],
            answer: 1,
            explanation: "n bits cover -2^(n-1) to 2^(n-1) - 1: -32 to 31."
        },
        {
            question: "What is -6 in four-bit two's complement? (Invert 0110 and add 1.)",
            choices: ["1010", "1001", "0110"],
            answer: 0,
            explanation: "0110 inverts to 1001, and adding 1 gives 1010. Check: -8 + 2 = -6."
        },
        {
            question: "In four bits, 0111 + 0010 gives 1001. Which flags are set?",
            choices: ["Signed overflow only", "Carry-out only", "Both"],
            answer: 0,
            explanation: "7 + 2 = 9 does not fit, and 1001 reads as -7: signed overflow. The sum fits in four bits, so no carry-out."
        },
        {
            question: "In four bits, 1011 + 1100 is -5 + -4. Which flags are set?",
            choices: ["Signed overflow only", "Carry-out only", "Both"],
            answer: 2,
            explanation: "The full sum is 10111, so the result is 0111 with a carry-out. Two negatives gave a positive, which is signed overflow."
        },
        {
            question: "What is 1001 sign-extended from four bits to eight bits?",
            choices: ["00001001", "11111001", "10010000"],
            answer: 1,
            explanation: "Copy the leftmost bit (1) into every new place. 1001 is -7, and 11111001 is also -7."
        },
        {
            question: "When can adding two signed numbers overflow?",
            choices: [
                "Only when they have the same sign",
                "Only when they have different signs",
                "Any time, whatever the signs of the two numbers"
            ],
            answer: 0,
            explanation: "With different signs, the true answer lies between the two operands, so it always fits."
        },
        {
            question: "What is the four-bit negative of 0001?",
            choices: ["1111", "1110", "1001"],
            answer: 0,
            explanation: "0001 inverts to 1110, and adding 1 gives 1111, which is -1."
        },
        {
            question: "Why is the four-bit negative of 1000 equal to 1000?",
            choices: [
                "Because there is no +8 in four-bit two's complement",
                "Because negating always leaves the number unchanged",
                "Because of a carry-out"
            ],
            answer: 0,
            explanation: "The range is -8 to 7, so -8 has no positive partner. Inverting gives 0111, and adding 1 wraps back to 1000."
        }
    ]
};
