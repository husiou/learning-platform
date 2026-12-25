// Lesson 5 of Intro Electronics: from blocks to an ALU (Unit 1, steps 4 and 5).
// This lesson teaches what an ALU is, how to specify one and how to test it. Designing and
// building the learner's own four-bit ALU is the Unit 1 project, and it is left to them.
export const fromBlocksToAnAlu = {
    slug: "from-blocks-to-an-alu",
    title: "From blocks to an ALU",
    summary: "What an ALU does, and how to specify and test one.",
    minutes: 45,
    lesson: "/lessons/run-alu.html",
    extras: [
        { id: "find-the-fault", title: "Find the fault", blurb: "Debug a full adder with one broken gate: test inputs, probe gates, find the culprit.", href: "/lessons/find-the-fault.html" }
    ],
    sections: [
        {
            heading: "What an ALU is",
            blocks: [
                "An arithmetic logic unit (ALU) is the part of a processor that does the math and logic. It takes two input values, a control input that says which operation to do, and it produces a result plus a few status flags. Add, subtract, AND, OR and XOR are typical operations. Every instruction like \"add these two registers\" ends up going through one.",
                { type: "figure", diagram: "alu-block", caption: "An ALU from the outside: two inputs, an operation code, a result and four flags." },
                "An ALU is a combinational circuit: its result and flags depend only on A, B and the operation code at this moment. It is made from the blocks of the last lesson: an adder, some gates, and a mux. Seen from the outside you only need to know what it computes, not how.",
                {
                    type: "choice", id: "alu-inputs",
                    question: "Which of these is NOT an input of a typical ALU?",
                    choices: ["Operand A", "The operation code", "The result"],
                    answer: 2,
                    feedback: [
                        "A is one of the two values the ALU works on, so it is an input.",
                        "The operation code tells the ALU what to do, so it is an input.",
                        ""
                    ],
                    explanation: "The result is an output. The inputs are the two operands and the operation code."
                }
            ]
        },
        {
            heading: "Inside the ALU",
            blocks: [
                "The arithmetic part is one adder. The logic part is a row of simple gates, one set per bit. A mux, steered by the operation code, picks which of these results leaves the ALU. The operation code is just the mux's select lines (plus a control line or two for the adder).",
                "Subtraction does not need a separate circuit. In two's complement A - B = A + (NOT B) + 1, because negating B is inverting it and adding 1. So the same adder can subtract if the B input is inverted (an XOR gate on each bit of B, controlled by a Sub line) and the carry-in is set to 1.",
                { type: "figure", diagram: "alu-inside", caption: "An ALU from the inside. The XOR gate and the carry-in let the adder subtract, and the mux picks which result comes out." },
                {
                    type: "example", title: "Worked example: 0101 - 0011 as 0101 + NOT(0011) + 1",
                    steps: [
                        "NOT 0011 = 1100.",
                        "Add A, the inverted B and the carry-in 1: 0101 + 1100 + 1 = 10010.",
                        "Keep four bits: 0010, which is 2 = 5 - 3. The carry-out is 1."
                    ]
                },
                {
                    type: "fill", id: "sub-7-2",
                    question: "A four-bit ALU computes 0111 - 0010 as 0111 + NOT(0010) + 1. What is the four-bit result?",
                    answers: ["0101", "0b0101"],
                    hint: "NOT 0010 = 1101. Add 0111 + 1101 + 1 and keep four bits.",
                    explanation: "0111 + 1101 + 1 = 10101. Keep four bits: 0101, which is 5 = 7 - 2."
                },
                {
                    type: "choice", id: "sub-carryin",
                    question: "What must the carry-in of the adder be for a subtraction?",
                    choices: ["0", "1", "It does not matter"],
                    answer: 1,
                    feedback: [
                        "That gives A + (NOT B), which is one too small. Negating B needs the +1.",
                        "",
                        "It matters. Without the +1 the result is off by one."
                    ],
                    explanation: "A - B = A + (NOT B) + 1. The +1 comes in through the carry-in."
                }
            ]
        },
        {
            heading: "Status flags",
            blocks: [
                {
                    type: "choice", id: "pretest-flags", pretest: true,
                    question: "Before we explain it: an ALU computes 7 + 1 in four bits and gets 1000. Besides the result, what would a program most want to be told?",
                    choices: [
                        "That the result is exactly zero",
                        "That the answer does not fit as a signed number",
                        "How many gates were used to compute it"
                    ],
                    answer: 1,
                    feedback: [
                        "The result 1000 is not zero. Think about what is wrong with it.",
                        "",
                        "That is not something the program can use. Think about what is wrong with 1000 here."
                    ],
                    explanation: "7 + 1 = 8 does not fit in four signed bits, and 1000 reads as -8. Status flags report facts like this one."
                },
                "Besides the result, the ALU reports four flags that describe it. Later steps in a program, like a conditional jump, read them.",
                {
                    type: "code",
                    text: "Z  zero      1 if every bit of the result is 0\nN  negative  1 if the top bit of the result is 1 (a negative signed result)\nC  carry     1 if the adder produced a carry-out\nV  overflow  1 if the signed result did not fit (lesson 2)"
                },
                {
                    type: "example", title: "Worked example: the flags for 0111 + 0001",
                    steps: [
                        "The result is 1000.",
                        "Z = 0, because the result is not all zeros.",
                        "N = 1, because the top bit is 1.",
                        "C = 0, because the full sum 1000 fits in four bits.",
                        "V = 1, because two positives gave a negative: 7 + 1 = 8 does not fit."
                    ]
                },
                "On a subtraction the carry flag needs a careful reading. Because the adder computes A + (NOT B) + 1, the carry-out is 1 when A is at least B (as unsigned numbers) and 0 when a borrow was needed. So on subtraction C = 1 means no borrow. Some processors invert this to give a borrow flag. Whatever you choose, write it in the specification.",
                {
                    type: "fill", id: "flags-z",
                    question: "In four bits, 1111 + 0001 gives the result 0000. What is the Z flag?",
                    answers: ["1"],
                    hint: "Z is 1 when every bit of the result is 0.",
                    explanation: "The result 0000 is all zeros, so Z = 1. (The carry-out C is also 1; the carry produced the zero.)"
                },
                {
                    type: "choice", id: "flags-sub",
                    question: "A four-bit ALU computes 0101 - 0101 as 0101 + 1010 + 1. Which flags are set?",
                    choices: [
                        "Z and C",
                        "Only Z",
                        "N and V"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The full sum 10000 also has a carry-out, so C is set as well. On a subtraction, C = 1 means no borrow.",
                        "The result is 0000, whose top bit is 0, so N is not set. This is a subtraction. A - B overflows only when A and B have different signs and the result's sign differs from A's (equivalently, apply the addition rule to A and NOT B). Here A and B are equal, so overflow is impossible, and the result is 0."
                    ],
                    explanation: "The result is 0000 (Z = 1, N = 0). The full sum is 10000, so C = 1 (no borrow). The operands A and NOT B have different signs, so V = 0."
                },
                {
                    type: "choice", id: "flags-borrow",
                    question: "A four-bit ALU computes 0011 - 0100 as 0011 + 1011 + 1 = 1111. What does C = 0 tell you here?",
                    choices: [
                        "A borrow was needed, because 3 is less than 4",
                        "The result of the subtraction is exactly zero",
                        "There was a signed overflow in the subtraction"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The result 1111 is not zero (Z = 0).",
                        "3 - 4 = -1 fits in the signed range, so V = 0."
                    ],
                    explanation: "The full sum 01111 has no carry-out. On subtraction that means A < B as unsigned numbers, so a borrow was needed. The signed answer -1 (1111) is still correct."
                }
            ]
        },
        {
            heading: "The logic operations",
            blocks: [
                "AND, OR and XOR work on each bit pair separately and never carry. A bit of the result depends only on the same bit of A and B. The adder is not involved, so the carry and overflow flags have nothing to report. A common choice is to hold C and V at 0 for logic operations. (Whatever you choose, write it down.)",
                {
                    type: "example", title: "Worked example: 1100 AND 1010",
                    steps: [
                        "Line the bits up and AND each column: 1 AND 1 = 1, 1 AND 0 = 0, 0 AND 1 = 0, 0 AND 0 = 0.",
                        "The result is 1000.",
                        "Flags: Z = 0, N = 1 (top bit is 1), C = 0 and V = 0 (a logic operation)."
                    ]
                },
                {
                    type: "fill", id: "logic-or",
                    question: "What is 1100 OR 1010?",
                    answers: ["1110", "0b1110"],
                    hint: "OR each column: the result bit is 1 if either bit is 1.",
                    explanation: "1 OR 1 = 1, 1 OR 0 = 1, 0 OR 1 = 1, 0 OR 0 = 0: 1110."
                }
            ]
        },
        {
            heading: "Writing a specification",
            blocks: [
                "Before you draw a circuit, write down exactly what it must do. A specification answers four questions: how wide are the inputs, which operations are supported and what code selects each one, what is the result for each, and how exactly does each flag behave (including for the logic operations and for subtraction). Decisions made on paper are far cheaper to change than a half-wired circuit.",
                {
                    type: "code",
                    text: "Example format (not a complete design):\nwidth        : 4 bits\ninputs       : A, B (4 bits), Op (2 bits)\noutputs      : Result (4 bits), Z, N, C, V\noperation    : Op code -> what the Result is\nZ            : 1 if Result = 0000\nN            : copy of the top bit of Result\nC            : carry-out of the adder (state what it means for SUB)\nV            : signed overflow (state which operations it applies to)"
                },
                {
                    type: "choice", id: "spec-good",
                    question: "Which line is the most useful in a specification?",
                    choices: [
                        "\"The ALU does arithmetic and logic.\"",
                        "\"Op = 01 selects subtraction. C = 1 means no borrow. V is 0 for logic operations.\"",
                        "\"The ALU should be fast and small.\""
                    ],
                    answer: 1,
                    feedback: [
                        "That is true but it does not say what any particular input must give. You cannot test a design against it.",
                        "",
                        "Those are goals, not behavior. A specification must be precise enough to say whether an output is right or wrong."
                    ],
                    explanation: "A good specification line is precise enough to turn into a test: given these inputs, this output is right and anything else is wrong."
                }
            ]
        },
        {
            heading: "Testing against predictions",
            blocks: [
                "Testing is how you find out whether the design matches the specification. The rule that makes tests useful: write down the expected result first, from the specification, and only then simulate. If you look at the simulator's answer first, you will be tempted to believe it.",
                "Choose tests on purpose. Cover every operation, a couple of ordinary inputs, and the boundary cases, which are where designs go wrong: zero, all ones, the largest positive number, the most negative number, a carry-out, and signed overflow. A test plan is a table with one row per test.",
                {
                    type: "code",
                    text: "Op   A     B     expected Result  Z N C V   why this test\nADD  0000  0000  0000            1 0 0 0   all zeros\nADD  0111  0001  1000            0 1 0 1   largest positive + 1: signed overflow\nADD  1111  0001  0000            1 0 1 0   carry-out with no overflow\nADD  1000  1000  0000            1 0 1 1   most negative twice: both\nSUB  0101  0101  0000            1 0 1 0   equal operands, no borrow\nSUB  0011  0100  1111            0 1 0 0   borrow needed\nAND  1100  1010  1000            0 1 0 0   logic ops leave C and V at 0"
                },
                {
                    type: "fill", id: "test-prediction",
                    question: "Predict the signed overflow flag V for ADD 1000 + 1000 in four bits. Answer 0 or 1.",
                    answers: ["1"],
                    hint: "1000 is -8. Two negatives gave 0000, which is not negative.",
                    explanation: "-8 + -8 = -16 does not fit in four bits, and the result 0000 has the opposite sign from the operands, so V = 1. (C is also 1.)"
                },
                {
                    type: "choice", id: "test-disagree",
                    question: "You predicted a result of 1000, but the simulation gives 0111. What do you do?",
                    choices: [
                        "Change the expected value to 0111 so the test passes",
                        "Work out which one is wrong: your prediction, the specification or the circuit",
                        "Delete the test, since it disagrees with the circuit"
                    ],
                    answer: 1,
                    feedback: [
                        "That makes the test agree with the circuit without finding out whether the circuit is right. It defeats the whole point of predicting first.",
                        "",
                        "A failing test is useful information. Deleting it throws that away."
                    ],
                    explanation: "A disagreement means at least one of the three is wrong. Trace the inputs by hand, check the specification, and only then decide what to fix."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Reading C as a borrow flag",
                    text: "With the A + (NOT B) + 1 method, C = 1 after a subtraction means no borrow. If your head says C = 1 means borrow, you will mark correct subtractions as wrong. State the meaning in the specification."
                },
                {
                    type: "note", title: "Testing only the easy cases",
                    text: "A design that passes 3 + 4 can still fail on 7 + 1 or on 15 + 1. Boundary cases (zero, all ones, the largest positive and the most negative numbers) find most bugs."
                },
                {
                    type: "note", title: "Letting the circuit write the expected results",
                    text: "If you copy results out of the simulator into your test plan, the test can never fail. Predict first, from the specification."
                },
                {
                    type: "fill", id: "mistake-v-logic",
                    question: "An AND operation never produces a carry-out. What would a sensible specification say about V for AND? Answer 0 or 1.",
                    answers: ["0"],
                    hint: "V reports signed overflow of an arithmetic result. Is AND arithmetic?",
                    explanation: "AND is not arithmetic, so there is nothing to overflow. The usual choice is V = 0 (the specification must state it)."
                }
            ]
        }
    ],
    recap: [
        "An ALU takes two operands and an operation code, and gives a result plus flags. It is a combinational circuit: an adder, logic gates and a mux.",
        "Subtraction reuses the adder: A - B = A + (NOT B) + 1, by inverting B and setting the carry-in to 1.",
        "The flags: Z (result is zero), N (top bit), C (carry-out; on subtraction 1 means no borrow), V (signed overflow).",
        "Write a precise specification first: widths, operation codes, results, and exactly how each flag behaves.",
        "Test against predictions written before you simulate, and always include the boundary cases."
    ],
    quiz: [
        {
            question: "What chooses which operation an ALU performs?",
            choices: ["A control input, often feeding a multiplexer", "The size of the two input numbers", "The carry flag left by the previous operation"],
            answer: 0,
            explanation: "The operation code selects which result reaches the output."
        },
        {
            question: "How can an adder subtract B from A?",
            choices: ["Compute A + B", "Compute A + (NOT B) + 1", "Compute NOT A + B"],
            answer: 1,
            explanation: "In two's complement, negating B means inverting it and adding 1, so A - B = A + (NOT B) + 1."
        },
        {
            question: "What is 0110 - 0010, computed as 0110 + NOT(0010) + 1, in four bits?",
            choices: ["0100", "0101", "1000"],
            answer: 0,
            explanation: "0110 + 1101 + 1 = 10100. Keep four bits: 0100, which is 4."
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
            explanation: "7 + 1 = 8, which is outside -8 to 7. The result 1000 reads as -8. N is also set, because the top bit is 1."
        },
        {
            question: "After a subtraction done as A + (NOT B) + 1, the carry flag is 0. What does that mean?",
            choices: ["A was smaller than B as unsigned numbers, so a borrow was needed", "The result of the subtraction is exactly zero", "The subtraction overflowed as a signed number"],
            answer: 0,
            explanation: "No carry-out on the inverted-B addition means A < B (unsigned). C = 1 means no borrow."
        },
        {
            question: "What does 1100 AND 1010 give?",
            choices: ["1110", "1000", "0110"],
            answer: 1,
            explanation: "AND each column: only the leftmost column has two 1s, so the result is 1000."
        },
        {
            question: "What should you do before you simulate a test?",
            choices: [
                "Write down the result you expect, from the specification",
                "Change the design until every test passes by itself",
                "Skip the boundary cases and test only typical values"
            ],
            answer: 0,
            explanation: "A prediction written first shows you whether the design or your understanding is off."
        },
        {
            question: "Which test inputs are boundary cases for a four-bit signed adder?",
            choices: [
                "0001 + 0010 and 0010 + 0011",
                "0111 + 0001 and 1000 + 1111",
                "Any two random numbers"
            ],
            answer: 1,
            explanation: "0111 + 0001 sits right at the top of the signed range and 1000 + 1111 at the bottom. Those are where overflow and wrapping show up."
        }
    ]
};
