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
            lesson: "/lessons/bit-flipper.html",
            body: [
                "A computer stores everything as bits. A bit is a single 0 or 1: in hardware, a low or high voltage, off or on. Four bits make a nibble and eight bits make a byte.",
                "In everyday decimal we use ten digits, and each place is worth ten times the one to its right. Binary works the same way with two digits, so each place is worth two times the one to its right: 1, 2, 4, 8, and so on. To read a binary number, add the weight of every place that holds a 1. So 1101 is 8 + 4 + 0 + 1 = 13.",
                "To go from decimal to binary, find the largest power of two that fits, subtract it, and repeat with what is left. For 13, the largest power of two that fits is 8, leaving 5. Then 4 fits, leaving 1, and 1 fits. So 13 = 8 + 4 + 1, which is 1101.",
                "Hexadecimal (hex) uses sixteen digits: 0 to 9, then A to F for 10 to 15. One hex digit stands for exactly four bits, so hex is a short way to write long binary numbers. The byte 1101 0110 is D6 in hex, because 1101 is D (13) and 0110 is 6.",
                "A fixed number of bits can only make a fixed number of patterns. With n bits there are 2 to the power n patterns, so four bits give 16 patterns, which as plain unsigned numbers are 0 to 15."
            ],
            takeaway: "Binary, decimal and hex are three ways to write the same bit pattern, and n bits can make 2 to the power n different patterns.",
            figures: [
                { after: 1, diagram: "place-value", caption: "Each place in a binary number has a weight, and the weights double from right to left. Add up the weights of the places that hold a 1." },
                { after: 3, diagram: "hex-nibbles", caption: "One hex digit covers exactly four bits, so a byte is always two hex digits." }
            ],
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
            lesson: "/lessons/overflow-lab.html",
            body: [
                "A pattern of bits has no meaning until you decide how to read it. The four bits 1010 are 10 if you read them as an unsigned number, and -6 if you read them as a signed two's-complement number. When you work with bits, always ask which reading is intended.",
                "Two's complement is the usual way to store negative numbers. The leftmost bit has a negative weight. In four bits the weights are -8, 4, 2 and 1, so 1111 is -8 + 4 + 2 + 1 = -1. Four bits still make 16 patterns, but now they cover -8 to +7 instead of 0 to 15. In general, n bits cover -2^(n-1) up to 2^(n-1) - 1.",
                "To negate a number, invert every bit and add 1. For 3 (0011), inverting gives 1100 and adding 1 gives 1101, which is -8 + 4 + 1 = -3.",
                "Hardware adds a fixed number of bits and keeps only that many. If the sum needs one more bit, the extra bit is the carry-out and the result is cut off. For 1111 + 0001 the full answer is 10000, but the four-bit result is 0000 with a carry-out of 1. The carry-out tells you an unsigned result did not fit.",
                "Signed overflow is a different thing: the true mathematical answer is outside the signed range. Adding two positive numbers and getting a negative result is overflow, and so is adding two negative numbers and getting a positive result. 0101 + 0011 is 5 + 3 = 8, which does not fit in four signed bits, so the result 1000 reads as -8. There is no carry-out here, but there is signed overflow. And 1100 + 1101 is -4 + -3 = -7: the result 1001 is correct, with a carry-out of 1 and no overflow. So you can have either one without the other, or both, or neither.",
                "To widen a signed number, copy its leftmost bit into every new position. This is sign extension, and it keeps the value: 1101 (-3) becomes 11111101 (still -3), and 0011 becomes 00000011. Going the other way, truncation, just drops the top bits, and the value may change."
            ],
            takeaway: "The same bits can mean different numbers. Carry-out says an unsigned result did not fit; signed overflow says a signed result did not fit. They are separate flags.",
            figures: [
                { after: 1, diagram: "twos-weights", caption: "In two\u2019s complement the leftmost bit counts as a negative number. Everything else is added as usual." },
                { after: 4, diagram: "number-ring", caption: "Think of the sixteen four-bit patterns as a ring. Counting up past 7 lands on -8 (signed overflow), and counting up past -1 lands on 0 (carry-out)." }
            ],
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
        },
        {
            slug: "boolean-logic",
            title: "Boolean logic",
            summary: "Gates, truth tables, De Morgan's laws and simplifying logic.",
            lesson: "/lessons/truth-tables.html",
            body: [
                "Boolean logic works with two values, true and false, or 1 and 0. Every digital circuit is built from a few simple operations on these values, called gates. AND gives 1 only when both inputs are 1. OR gives 1 when at least one input is 1. NOT flips its input. Three more are common: NAND (AND, then NOT), NOR (OR, then NOT) and XOR, which gives 1 when its two inputs are different.",
                "A truth table lists every possible input combination and the output for each. With n inputs there are 2^n rows, so two inputs give 4 rows and three give 8. Truth tables are the plain, complete description of what a logic function does, and a good way to check your thinking.",
                "A Boolean expression writes the same function with symbols. A AND B is written A·B, A OR B is A + B, and NOT A is A'. You can turn any truth table into an expression and any expression into a table. The two always agree.",
                "A few identities let you simplify expressions. A·1 = A, A + 0 = A, A·0 = 0, A + 1 = 1, A·A' = 0, A + A' = 1, and NOT NOT A = A. For example, A·B + A·B' = A·(B + B') = A·1 = A, so a circuit with two AND gates and an OR gate can be replaced by a plain wire.",
                "De Morgan's laws say that NOT (A AND B) = (NOT A) OR (NOT B), and NOT (A OR B) = (NOT A) AND (NOT B). To push a NOT through, flip AND to OR (or OR to AND) and put a NOT on each input. This is why a NAND gate with inverted inputs acts like an OR gate.",
                "A Karnaugh map (K-map) is a grid that makes simplifying easier. Its rows and columns are ordered so that neighbors differ by only one input. You circle rectangular groups of 1s whose size is a power of two (1, 2, 4, 8), and each group becomes one simpler term. Fewer, larger groups mean a simpler circuit."
            ],
            takeaway: "Every logic function can be written as a truth table or an expression, and identities and De Morgan's laws let you replace a circuit with a simpler one that does the same thing.",
            figures: [
                { after: 0, diagram: "gates", caption: "The six common gates. The outputs are listed for the inputs 00, 01, 10 and 11, in that order." }
            ],
            quiz: [
                {
                    question: "What does an XOR gate output when both inputs are 1?",
                    choices: ["1", "0", "It depends on the gate"],
                    answer: 1,
                    explanation: "XOR is 1 only when the inputs are different. Here they are the same, so the output is 0."
                },
                {
                    question: "How many rows does the truth table of a function with three inputs have?",
                    choices: ["6", "8", "9"],
                    answer: 1,
                    explanation: "Each input can be 0 or 1, so there are 2 x 2 x 2 = 8 combinations."
                },
                {
                    question: "By De Morgan's law, NOT (A AND B) equals which expression?",
                    choices: ["(NOT A) AND (NOT B)", "(NOT A) OR (NOT B)", "NOT A OR B"],
                    answer: 1,
                    explanation: "Flip AND to OR and put a NOT on each input."
                },
                {
                    question: "What does A·B + A·B' simplify to?",
                    choices: ["A", "B", "1"],
                    answer: 0,
                    explanation: "Factor out A: A·(B + B') = A·1 = A."
                },
                {
                    question: "What does a NAND gate output when both inputs are 1?",
                    choices: ["1", "0", "Its inputs flipped"],
                    answer: 1,
                    explanation: "NAND is AND followed by NOT. AND gives 1, and NOT turns it into 0."
                }
            ]
        },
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
