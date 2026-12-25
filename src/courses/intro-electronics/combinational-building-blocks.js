// Lesson 4 of Intro Electronics: combinational building blocks (Unit 1, step 3).
export const combinationalBuildingBlocks = {
    slug: "combinational-building-blocks",
    title: "Combinational building blocks",
    summary: "Multiplexers, decoders and adders.",
    minutes: 45,
    lesson: "/lessons/ripple-add.html",
    sections: [
        {
            heading: "Combinational logic",
            blocks: [
                "A circuit is combinational when its output depends only on its inputs right now. It has no memory: change the inputs and, after a short delay, the output changes to match. Everything in this lesson works that way. (Circuits that remember earlier inputs are sequential, and they come in the next unit.)",
                "Big designs, including the arithmetic unit of a CPU, are made by wiring together a small set of standard blocks. If you know what each block does, a block diagram of a design is readable without looking at a single gate.",
                {
                    type: "choice", id: "combinational",
                    question: "Which of these is a combinational circuit?",
                    choices: [
                        "A circuit that counts how many times a button was pressed",
                        "A circuit whose output is 1 when at least two of its three inputs are 1",
                        "A circuit that remembers the last key pressed"
                    ],
                    answer: 1,
                    feedback: [
                        "Counting needs memory of earlier presses, so the output does not depend only on the current inputs.",
                        "",
                        "Remembering a key means storing it, which is memory. That is sequential."
                    ],
                    explanation: "The output is a function of the three inputs right now, with nothing remembered. You could write its whole truth table."
                }
            ]
        },
        {
            heading: "The multiplexer",
            blocks: [
                "A multiplexer (mux) picks one of several inputs and passes it to the output. A 2-to-1 mux has two data inputs, A and B, and one select line S. When S is 0 the output is A, and when S is 1 the output is B. As an expression: Y = S'·A + S·B.",
                { type: "figure", diagram: "mux", caption: "A 2-to-1 mux. The select line S decides which input reaches the output." },
                "Each extra select line doubles the number of inputs you can choose from. A mux with n select lines chooses among 2^n data inputs, so a 4-to-1 mux needs 2 select lines and an 8-to-1 mux needs 3. The select lines are a binary number that says which input to pass.",
                {
                    type: "example", title: "Worked example: a 4-to-1 mux with S1 S0 = 10",
                    steps: [
                        "The select lines S1 S0 = 10 are the binary number 2.",
                        "The mux passes data input number 2 (counting from input 0) to the output.",
                        "If the inputs are I0 = 1, I1 = 0, I2 = 0, I3 = 1, the output is I2, which is 0."
                    ]
                },
                {
                    type: "fill", id: "mux-selects",
                    question: "How many select lines does an 8-to-1 mux need?",
                    answers: ["3"],
                    hint: "n select lines choose among 2^n inputs. Which n gives 8?",
                    explanation: "2^3 = 8, so three select lines."
                },
                {
                    type: "fill", id: "mux-which",
                    question: "A 4-to-1 mux has S1 S0 = 11. Which data input does it pass? (Write it like I0.)",
                    answers: ["i3", "3"],
                    hint: "Read the select lines as a binary number. 11 is 3, and the inputs are counted from 0.",
                    explanation: "11 in binary is 3, so the mux passes I3."
                },
                "A mux is also a lookup table. If you tie the data inputs of a 4-to-1 mux to the constants 0, 1, 1, 0 and use A and B as the select lines, the output is 0 for AB = 00, 1 for 01, 1 for 10 and 0 for 11. That is XOR. Any truth table of n inputs can be built this way with a mux that has n select lines.",
                {
                    type: "choice", id: "mux-lookup",
                    question: "A 4-to-1 mux has A and B on its select lines and the data inputs I0, I1, I2, I3 tied to 0, 0, 0, 1. What function is the output?",
                    choices: ["A OR B", "A AND B", "A XOR B"],
                    answer: 1,
                    feedback: [
                        "OR would be 1 for three of the four input combinations. Here only one data input is 1.",
                        "",
                        "XOR would be 1 for two of the four combinations (01 and 10). Here only one data input is 1."
                    ],
                    explanation: "Only I3 is 1, and it is picked when AB = 11. So the output is 1 only when both A and B are 1: AND."
                }
            ]
        },
        {
            heading: "The decoder",
            blocks: [
                "A decoder does the opposite job: it turns a binary number into a single active line. A 3-to-8 decoder has three inputs and eight outputs, and exactly one output is 1, the output whose number matches the input. This is called a one-hot code. Decoders are how a computer picks one memory location or one device out of many.",
                { type: "figure", diagram: "decoder", caption: "A 3-to-8 decoder. The input 101 is 5, so only output Y5 is on." },
                {
                    type: "choice", id: "decoder-110",
                    question: "A 3-to-8 decoder gets the input 110. Which output is 1?",
                    choices: ["Y3", "Y6", "Y7"],
                    answer: 1,
                    feedback: [
                        "110 is not 3. Read the input as a binary number: 4 + 2 + 0.",
                        "",
                        "7 would be 111. The input here ends in 0."
                    ],
                    explanation: "110 is 6, so output Y6 is 1 and the other seven are 0."
                },
                {
                    type: "fill", id: "decoder-outputs",
                    question: "How many outputs does a 4-input decoder have?",
                    answers: ["16"],
                    hint: "Four bits make how many different numbers?",
                    explanation: "Four bits name 2^4 = 16 values, so there is one output for each of 16 values."
                },
                "Since each decoder output is 1 for exactly one input row, you can build any truth table by taking a decoder and OR-ing together the outputs of the rows where the function is 1."
            ]
        },
        {
            heading: "The half adder",
            blocks: [
                "A half adder adds two single bits. The sum bit is A XOR B and the carry bit is A AND B. So 1 + 1 gives sum 0 and carry 1, which is binary 10.",
                {
                    type: "code",
                    text: "A B | Sum Carry\n0 0 |  0    0\n0 1 |  1    0\n1 0 |  1    0\n1 1 |  0    1"
                },
                { type: "figure", diagram: "half-adder", caption: "A half adder is just an XOR gate and an AND gate." },
                "It is called a half adder because it cannot accept a carry coming in from a previous column. That makes it fine for the rightmost bit, but no use for the others.",
                {
                    type: "fill", id: "half-carry",
                    question: "A half adder adds 1 + 0. What is its carry output?",
                    answers: ["0"],
                    hint: "The carry is A AND B.",
                    explanation: "1 AND 0 = 0, so there is no carry. The sum is 1 XOR 0 = 1."
                }
            ]
        },
        {
            heading: "The full adder",
            blocks: [
                "A full adder adds two bits plus a carry-in, three bits in all. The sum bit is A XOR B XOR Cin, and the carry-out is 1 when at least two of the three inputs are 1. The three inputs can add to 0, 1, 2 or 3, and the pair (carry-out, sum) is that number in binary: 00, 01, 10 or 11.",
                { type: "figure", diagram: "full-adder", caption: "A full adder is two half adders and an OR gate. The OR combines the two possible carries." },
                {
                    type: "example", title: "Worked example: a full adder with A = 1, B = 1, Cin = 1",
                    steps: [
                        "Add the three bits: 1 + 1 + 1 = 3.",
                        "3 is binary 11, so the sum bit is 1 and the carry-out is 1.",
                        "Check the formula: 1 XOR 1 XOR 1 = 1, and at least two inputs are 1, so Cout = 1."
                    ]
                },
                {
                    type: "choice", id: "full-sum",
                    question: "A full adder gets A = 1, B = 0, Cin = 1. What are its outputs?",
                    choices: ["Sum 1, carry-out 0", "Sum 0, carry-out 1", "Sum 1, carry-out 1"],
                    answer: 1,
                    feedback: [
                        "1 + 0 + 1 = 2, which needs two bits. A sum of 1 alone would be 1.",
                        "",
                        "That is the answer for 1 + 1 + 1 = 3. Here the total is only 2."
                    ],
                    explanation: "1 + 0 + 1 = 2, which is binary 10: sum bit 0, carry-out 1."
                },
                {
                    type: "fill", id: "full-sum-fill",
                    question: "A full adder gets A = 0, B = 0, Cin = 1. What is its sum bit?",
                    answers: ["1"],
                    hint: "Add the three bits and write the total in binary. The sum bit is the right-hand digit.",
                    explanation: "0 + 0 + 1 = 1, which is binary 01: sum bit 1, carry-out 0."
                }
            ]
        },
        {
            heading: "The ripple-carry adder",
            blocks: [
                {
                    type: "choice", id: "pretest-chain", pretest: true,
                    question: "Before we explain it: you want to add two four-bit numbers by chaining four one-bit full adders. What must each adder pass to its neighbor?",
                    choices: ["Its sum bit", "Its carry-out", "A copy of its inputs"],
                    answer: 1,
                    feedback: [
                        "The sum bit is part of the final answer. It does not need to go to the next adder.",
                        "",
                        "The neighbor already gets its own two input bits. What does it not have?"
                    ],
                    explanation: "The carry-out of one column is the carry-in of the next, just like carrying a 1 when you add by hand."
                },
                "Chain full adders and you get a ripple-carry adder. The first adder, for the rightmost bit, has a carry-in of 0. Each stage passes its carry-out to the carry-in of the next stage on its left. A four-bit adder uses four full adders and produces a four-bit sum plus the carry-out of the top stage.",
                { type: "figure", diagram: "ripple-adder", caption: "Four full adders in a row add two four-bit numbers. The carry ripples from right to left." },
                {
                    type: "example", title: "Worked example: 0110 + 0011 on a four-bit ripple-carry adder",
                    steps: [
                        "Bit 0: 0 + 1 + 0 = 1, so sum 1 and carry 0.",
                        "Bit 1: 1 + 1 + 0 = 2, so sum 0 and carry 1.",
                        "Bit 2: 1 + 0 + 1 = 2, so sum 0 and carry 1.",
                        "Bit 3: 0 + 0 + 1 = 1, so sum 1 and carry 0.",
                        "Reading the sums from bit 3 down to bit 0: 1001, which is 9 = 6 + 3."
                    ]
                },
                {
                    type: "trace", id: "ripple-trace",
                    question: "Your turn. Add 0111 + 0001 on a four-bit ripple-carry adder. Work from the bottom row (bit 0) up. Fill in the carry-in, sum and carry-out for each bit.",
                    columns: ["Bit", "A", "B", "Carry in", "Sum", "Carry out"],
                    rowLabels: ["bit 3", "bit 2", "bit 1", "bit 0"],
                    rows: [
                        ["3", "0", "0", { answer: "1" }, { answer: "1" }, { answer: "0" }],
                        ["2", "1", "0", { answer: "1" }, { answer: "0" }, { answer: "1" }],
                        ["1", "1", "0", { answer: "1" }, { answer: "0" }, { answer: "1" }],
                        ["0", "1", "1", "0", { answer: "0" }, { answer: "1" }]
                    ],
                    hint: "Each carry-in is the carry-out of the row below it. Bit 0 has carry-in 0. Add the three bits in a row and write the total in binary: sum is the right digit, carry-out is the left digit.",
                    explanation: "The sum bits read 1000 from bit 3 down to bit 0, which is 8 = 7 + 1. The carry into the top bit is 1 and the carry out of it is 0, so there is signed overflow."
                },
                "The design is simple and it grows by adding one more full adder per bit, but there is a cost. Bit 3 cannot finish until bit 2 has produced its carry, and bit 2 had to wait for bit 1, and so on. The total delay grows with the number of bits, so a 64-bit ripple adder would be slow. Faster designs (carry-lookahead adders) compute the carries in parallel at the cost of more gates.",
                {
                    type: "fill", id: "ripple-count",
                    question: "How many full adders does an 8-bit ripple-carry adder need?",
                    answers: ["8"],
                    hint: "There is one full adder for every bit position.",
                    explanation: "One full adder per bit: eight."
                },
                {
                    type: "choice", id: "ripple-slow",
                    question: "Why does a ripple-carry adder get slower as it gets wider?",
                    choices: [
                        "Each stage must wait for the carry from the stage before it",
                        "Wider numbers need a faster clock to add them",
                        "Each XOR gate gets slower the more bits there are"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "An adder like this has no clock at all. It is a combinational circuit. The delay comes from the carry chain.",
                        "Each XOR is the same speed. The extra delay comes from how many stages the carry has to pass through."
                    ],
                    explanation: "The carry travels through the stages one after another, so the delay grows with the number of bits."
                }
            ]
        },
        {
            heading: "Detecting signed overflow",
            blocks: [
                "Lesson 2 said that signed overflow happens when two numbers with the same sign give a result with the opposite sign. An adder can detect it more cheaply by looking at the carries. Signed overflow happens exactly when the carry into the top bit is different from the carry out of the top bit. So V = Cin(top) XOR Cout(top).",
                {
                    type: "example", title: "Worked example: 0101 + 0011",
                    steps: [
                        "Bit 0: 1 + 1 = 10, carry 1. Bit 1: 0 + 1 + 1 = 10, carry 1. Bit 2: 1 + 0 + 1 = 10, carry 1.",
                        "The carry into the top bit (bit 3) is 1.",
                        "Bit 3: 0 + 0 + 1 = 1, carry 0. So the carry out of the top bit is 0.",
                        "1 XOR 0 = 1: signed overflow, as we found in lesson 2."
                    ]
                },
                {
                    type: "choice", id: "overflow-carries",
                    question: "In an adder, the carry into the top bit is 1 and the carry out of the top bit is 1. Is there signed overflow?",
                    choices: ["Yes", "No"],
                    answer: 1,
                    feedback: [
                        "Overflow needs the two carries to be different. Here they are equal.",
                        ""
                    ],
                    explanation: "Equal carries mean no overflow: 1 XOR 1 = 0. (An example is 1100 + 1101, where both carries are 1.)"
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Mixing up the mux and the decoder",
                    text: "A mux has many data inputs and one output, and the select lines choose which input to pass. A decoder has a binary input and many outputs, and exactly one output is on. They are not the same thing even though both use a binary number to pick something."
                },
                {
                    type: "note", title: "Forgetting the carry-in of the first stage",
                    text: "The rightmost full adder needs a carry-in, and for plain addition it must be 0. Leaving it unconnected is a classic bug. (Next lesson uses it to do subtraction.)"
                },
                {
                    type: "note", title: "Reading the carry chain left to right",
                    text: "Carries travel from the right to the left, from the least significant bit to the most significant bit. When you work an addition by hand, start from the right."
                },
                {
                    type: "choice", id: "mistake-first",
                    question: "Where does the carry in a ripple-carry adder start?",
                    choices: ["At the leftmost stage, with the top bits", "At the rightmost stage, with a carry-in of 0", "At every stage at once, so there is no order"],
                    answer: 1,
                    feedback: [
                        "The leftmost stage is the last to know its carry. It has to wait for every stage on its right.",
                        "",
                        "That would be a faster adder, but a ripple-carry adder passes the carry one stage at a time."
                    ],
                    explanation: "The first stage is the rightmost, with a carry-in of 0. Its carry-out feeds the next stage to its left."
                }
            ]
        }
    ],
    recap: [
        "A combinational circuit's output depends only on its current inputs, with no memory.",
        "A mux with n select lines chooses one of 2^n inputs. A decoder turns an n-bit number into one active line out of 2^n.",
        "A half adder is XOR (sum) and AND (carry). A full adder adds A, B and a carry-in: sum = A XOR B XOR Cin.",
        "Chain full adders to add wider numbers. The carry ripples right to left, so a wider adder is slower.",
        "Signed overflow = carry into the top bit XOR carry out of the top bit."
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
            question: "How many select lines does a 16-to-1 mux need?",
            choices: ["4", "8", "16"],
            answer: 0,
            explanation: "2^4 = 16, so four select lines."
        },
        {
            question: "How many output lines does a 3-to-8 decoder have, and how many are on at once?",
            choices: ["8 outputs, exactly one on", "3 outputs, all on", "8 outputs, all on"],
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
                "It passes the clock signal from stage to stage",
                "Each stage waits for the carry from the previous stage",
                "It only works with numbers of two bits"
            ],
            answer: 1,
            explanation: "The carry has to travel stage by stage, which is also why wide ripple-carry adders are slow."
        },
        {
            question: "On a four-bit ripple-carry adder, what is 0111 + 0001?",
            choices: ["1000 with signed overflow", "1000 with no overflow", "0000 with a carry-out"],
            answer: 0,
            explanation: "7 + 1 = 8 gives 1000. The carry into the top bit is 1 and the carry out is 0, so there is signed overflow."
        },
        {
            question: "How can you build an AND gate from a 4-to-1 mux?",
            choices: [
                "Put A and B on the select lines, and tie the data inputs to 0, 0, 0, 1",
                "Put A and B on the data inputs and tie the select lines to 1",
                "It cannot be done"
            ],
            answer: 0,
            explanation: "A mux is a lookup table. The output is I3 only when AB = 11, and I3 is 1, so the output is A AND B."
        },
        {
            question: "Which is a combinational circuit?",
            choices: [
                "A decoder",
                "A counter that remembers its count",
                "A latch that holds one bit"
            ],
            answer: 0,
            explanation: "A decoder's output depends only on its current input. The other two need memory."
        }
    ]
};
