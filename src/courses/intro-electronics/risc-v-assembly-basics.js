// Unit 3, step 2 of Intro Electronics: reading RISC-V assembly. Concepts and small worked programs only;
// the learner's own routines, runs and traces are for the unit project.
export const riscVAssemblyBasics = {
    slug: "risc-v-assembly-basics",
    title: "RISC-V assembly basics",
    summary: "Registers, arithmetic, loading and storing memory, and branches in the RISC-V instruction set, one small program at a time.",
    minutes: 60,
    sections: [
        {
            heading: "Registers and the zero register",
            blocks: [
                {
                    type: "choice", id: "pretest-x0", pretest: true,
                    question: "Before we explain it: RISC-V has 32 registers, x0 to x31. One of them is special. If you had to guess, which kind of special would be most useful for a processor designer?",
                    choices: [
                        "One register that always holds the value 0",
                        "One register that holds the clock speed",
                        "One register that holds the current time"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The clock speed is not something programs read from a register like this.",
                        "A time register is not part of the base instruction set."
                    ],
                    explanation: "x0 always reads 0 and ignores anything written to it. A constant zero is surprisingly handy, and it saves having extra instructions."
                },
                "RISC-V is an instruction set, an ISA, like the toy machine in the last lesson but real and widely used. Its base version has 32 registers named x0 to x31, each holding a 32-bit value. Instructions are short and regular: each does one small thing, with its registers named right in it.",
                "The zero register x0 does two jobs. Reading it gives 0, so x0 serves as a constant. Writing to it does nothing, so an instruction can throw its result away. Because of x0, \"copy a register\" and \"load the number 7\" do not need instructions of their own. You add zero to something.",
                {
                    type: "code",
                    text: "addi x5, x0, 7     x5 = 0 + 7      (load the number 7)\nadd  x6, x5, x0    x6 = x5 + 0     (copy x5 into x6)"
                },
                {
                    type: "fill", id: "x0-value",
                    question: "What number does the register x0 always hold? (A number.)",
                    answers: ["0"],
                    hint: "It is called the zero register.",
                    explanation: "x0 is always 0, and writes to it are ignored."
                }
            ]
        },
        {
            heading: "Arithmetic",
            blocks: [
                "The arithmetic instructions name a destination register first, then the registers they read. add x6, x5, x5 means x6 = x5 + x5. The immediate form addi puts a small constant in the instruction itself: addi x7, x6, -3 means x7 = x6 - 3. There is no subtract-immediate, because a negative constant does the job. A constant inside an instruction has only 12 bits, so it can only be from -2048 to 2047.",
                "A left shift moves the bits of a number up by some places. slli x8, x5, 2 shifts left by 2, which multiplies by 4, because each place is a factor of 2. Shifting is cheaper than multiplying, and compilers use it.",
                {
                    type: "code",
                    text: "0:  addi x5, x0, 7\n1:  add  x6, x5, x5\n2:  addi x7, x6, -3\n3:  slli x8, x5, 2\n4:  halt"
                },
                {
                    type: "trace", id: "arith-trace",
                    question: "Finish the trace. The first two steps are done. The columns show the registers after each instruction. All registers start at 0.",
                    columns: ["Instruction", "x5", "x6", "x7", "x8"],
                    rowLabels: ["Step 1", "Step 2", "Step 3", "Step 4"],
                    rows: [
                        ["addi x5, x0, 7", "7", "0", "0", "0"],
                        ["add x6, x5, x5", "7", "14", "0", "0"],
                        ["addi x7, x6, -3", { answer: "7" }, { answer: "14" }, { answer: "11" }, { answer: "0" }],
                        ["slli x8, x5, 2", { answer: "7" }, { answer: "14" }, { answer: "11" }, { answer: "28" }]
                    ],
                    hint: "Only the destination register changes each step. slli by 2 multiplies by 4.",
                    explanation: "Step 3: x7 = 14 - 3 = 11. Step 4: x8 = 7 x 4 = 28 (shifting left by 2 multiplies by 4). The other registers keep their values."
                },
                {
                    type: "choice", id: "slli-meaning",
                    question: "What does slli x8, x5, 3 do to the value in x5?",
                    choices: [
                        "Multiplies it by 8",
                        "Adds 3 to it",
                        "Divides it by 8"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Adding 3 is addi x8, x5, 3. A shift moves bits.",
                        "Shifting left multiplies. Dividing is a shift to the right."
                    ],
                    explanation: "Each shift place is a factor of 2, so shifting left by 3 multiplies by 2 x 2 x 2 = 8."
                },
                {
                    type: "fill", id: "imm-limit",
                    question: "An addi constant can be at most 2047. What is the smallest positive whole number that does NOT fit? (A number.)",
                    answers: ["2048"],
                    hint: "A 12-bit signed number goes from -2048 to 2047.",
                    explanation: "A 12-bit signed number runs from -2048 to 2047, so 2048 is the first positive number that does not fit. Bigger constants are built in more than one step."
                }
            ]
        },
        {
            heading: "Loading and storing memory",
            blocks: [
                "Arithmetic works only on registers. To use a value in memory, a program loads it into a register, works on it, and stores the result back. lw (load word) copies a word from memory into a register. sw (store word) copies a register into memory.",
                "Both name the address as a base register plus a constant: lw x5, 8(x10) reads the word at the address x10 + 8. Addresses count bytes, and a word is 4 bytes, so word addresses go up by 4: 0, 4, 8, 12, and so on. Keep word addresses multiples of 4. A word load at any other address may be slow or cause an error on real hardware, and our simulator rejects it.",
                { type: "figure", diagram: "memory-words", caption: "Memory as words. Addresses count bytes, so the next word is 4 further on. The program below reads the word at 8 and writes a doubled copy to 12." },
                {
                    type: "code",
                    text: "0:  lw  x5, 8(x10)     x5 = memory[x10 + 8]\n1:  add x5, x5, x5     x5 = x5 + x5\n2:  sw  x5, 12(x10)    memory[x10 + 12] = x5\n3:  halt"
                },
                {
                    type: "trace", id: "mem-trace",
                    question: "x10 holds 0, and the word at address 8 holds 21. Fill in x5 after each step, and the word stored at address 12.",
                    columns: ["Instruction", "x5", "Word at address 12"],
                    rowLabels: ["Step 1", "Step 2", "Step 3"],
                    rows: [
                        ["lw x5, 8(x10)", { answer: "21" }, "not set"],
                        ["add x5, x5, x5", { answer: "42" }, "not set"],
                        ["sw x5, 12(x10)", { answer: "42" }, { answer: "42" }]
                    ],
                    hint: "lw copies from memory into x5. sw copies x5 into memory.",
                    explanation: "lw loads 21. The add doubles it to 42. sw copies 42 into the word at address 12. The word at address 8 is unchanged."
                },
                {
                    type: "choice", id: "next-word",
                    question: "A program reads a word at address 20. At what address is the next word?",
                    choices: ["24", "21", "28"],
                    answer: 0,
                    feedback: [
                        "",
                        "Addresses count bytes, and a word is 4 bytes, so the next word is not one byte on.",
                        "That is two words on. The next one is 4 bytes further."
                    ],
                    explanation: "A word is 4 bytes, so the next word is at 20 + 4 = 24."
                }
            ]
        },
        {
            heading: "Branches",
            blocks: [
                "Branch instructions compare two registers and either jump or carry on. beq jumps if they are equal, bne if they are not equal, and blt if the first is less than the second. This is how a program makes a choice. Here is one that leaves the larger of x5 and x6 in x7. (A real assembler writes the jump target as a label or a byte offset. Here it is an instruction number.)",
                {
                    type: "code",
                    text: "0:  blt x5, x6, 3      if x5 < x6, go to 3\n1:  add x7, x5, x0     x7 = x5\n2:  beq x0, x0, 4      always jump to 4\n3:  add x7, x6, x0     x7 = x6\n4:  halt"
                },
                "Read it as: if x5 is less than x6, jump to instruction 3 and copy x6. Otherwise copy x5, then jump over instruction 3. The beq x0, x0 on line 2 is a trick: x0 always equals x0, so it always jumps.",
                {
                    type: "trace", id: "max-trace",
                    question: "Run it twice. For each pair, write the instruction numbers that run, in order (digits only, like 0123), and what ends up in x7.",
                    columns: ["x5", "x6", "Instructions that run", "x7"],
                    rowLabels: ["Run 1", "Run 2"],
                    rows: [
                        ["9", "4", { answer: "0124" }, { answer: "9" }],
                        ["3", "8", { answer: "034" }, { answer: "8" }]
                    ],
                    hint: "In run 1, 9 is not less than 4, so the branch is not taken and instruction 1 runs next.",
                    explanation: "Run 1: blt is not taken, so 0, 1, 2 (jump to 4), 4. x7 = 9. Run 2: blt is taken to 3, so 0, 3, 4. x7 = 8."
                },
                {
                    type: "choice", id: "bne-meaning",
                    question: "When does bne x5, x6, 10 jump to instruction 10?",
                    choices: [
                        "When x5 and x6 hold different values",
                        "When x5 and x6 hold the same value",
                        "Always, whatever the two registers hold"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is beq. bne means branch if not equal.",
                        "A branch jumps only when its condition holds."
                    ],
                    explanation: "bne means branch if not equal, so it jumps only when the two registers differ."
                }
            ]
        },
        {
            heading: "A loop over an array",
            blocks: [
                "Branches turn straight-line code into loops. To add up an array of four words, keep a pointer to the current word and an end marker. Each pass loads the word the pointer addresses, adds it to a running sum, moves the pointer on by 4 bytes (a word is 4 bytes, so the next one is 4 further along, not 1), and branches back until the pointer reaches the end. Here x10 is the pointer, x11 the end address (16), and x12 the sum. The memory holds 3, 5, 2 and 6 at addresses 0, 4, 8 and 12.",
                {
                    type: "code",
                    text: "0:  lw   x5, 0(x10)      x5 = the word at the pointer\n1:  add  x12, x12, x5   sum = sum + x5\n2:  addi x10, x10, 4     pointer moves to the next word\n3:  bne  x10, x11, 0    if pointer is not the end, repeat\n4:  halt"
                },
                {
                    type: "trace", id: "loop-array-trace",
                    question: "Give x10 (the pointer) and x12 (the sum) at the moment each pass reaches the bne on line 3.",
                    columns: ["Pass", "x10", "x12"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", "4", "3"],
                        ["2", { answer: "8" }, { answer: "8" }],
                        ["3", { answer: "12" }, { answer: "10" }],
                        ["4", { answer: "16" }, { answer: "16" }]
                    ],
                    hint: "Each pass adds the next word (3, then 5, then 2, then 6) to the sum, and x10 goes up by 4.",
                    explanation: "The sums are 3, 3 + 5 = 8, 8 + 2 = 10 and 10 + 6 = 16. On the fourth pass x10 reaches 16, equal to x11, so the bne does not branch and the program halts."
                },
                {
                    type: "fill", id: "loop-instructions",
                    question: "How many instructions does the loop execute before the halt (4 passes of the 4 lines)? (A whole number.)",
                    answers: ["16"],
                    hint: "Lines 0 to 3 run once per pass.",
                    explanation: "4 instructions x 4 passes = 16, then the halt. The count grows with the length of the array, which is why loops dominate running time."
                },
                {
                    type: "choice", id: "pointer-step",
                    question: "Why does the loop add 4 to the pointer, and not 1?",
                    choices: [
                        "Each word is 4 bytes, and addresses count bytes, so the next word is 4 further on",
                        "The addi instruction can only add multiples of 4",
                        "Adding 1 would skip the first word"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "addi accepts any value from -2048 to 2047. The 4 is a property of the data.",
                        "Adding 1 would land in the middle of a word, and a word load there is misaligned."
                    ],
                    explanation: "Memory addresses are byte numbers. A 4-byte word at address 0 is followed by the next one at address 4."
                }
            ]
        },
        {
            heading: "Multiplying with shifts and adds",
            blocks: [
                "The base instruction set has no multiply, so a program builds products from shifts and adds. Shifting left by k multiplies by 2^k, and any constant is a sum of powers of two. For example 10 = 8 + 2, so x times 10 is (x shifted left by 3) plus (x shifted left by 1). Three instructions do it, and for x = 7 the result is 56 + 14 = 70.",
                {
                    type: "code",
                    text: "slli x6, x5, 3     x6 = x5 x 8\nslli x7, x5, 1     x7 = x5 x 2\nadd  x8, x6, x7    x8 = x5 x 10"
                },
                {
                    type: "fill", id: "times-ten",
                    question: "x5 holds 7. After the three instructions above, what does x8 hold? (A whole number.)",
                    answers: ["70"],
                    hint: "x6 = 7 x 8 = 56 and x7 = 7 x 2 = 14.",
                    explanation: "56 + 14 = 70, which is 7 x 10. Multiplying by a constant costs one shift for each 1 bit of the constant, plus the adds that combine them."
                },
                {
                    type: "fill", id: "times-six-shifts",
                    question: "To multiply by 6 (binary 110), how many shift instructions do you need if you add shifted copies of x? (A whole number.)",
                    answers: ["2"],
                    hint: "6 = 4 + 2, so one shift for the 4 and one for the 2.",
                    explanation: "6 = 4 + 2 needs two shifts (by 2 and by 1) and one add. A constant with more 1 bits needs more shifts."
                }
            ]
        },
        {
            heading: "Shorthand the assembler provides",
            blocks: [
                "Some common operations have a friendlier name. These pseudo-instructions are not real instructions: the assembler rewrites each one into a real instruction, nearly always with x0. mv x6, x5 (copy) is addi x6, x5, 0. li x5, 7 (load an immediate) is addi x5, x0, 7. nop (do nothing) is addi x0, x0, 0, which writes to x0 and so changes nothing. neg x7, x5 (negate) is sub x7, x0, x5. Seeing them in a program listing, you should be able to turn them back into the real instruction.",
                {
                    type: "fill", id: "neg-expansion",
                    question: "The pseudo-instruction neg x7, x5 means x7 = -x5. The real instruction is sub x7, ?, x5. Which register goes in the place of the question mark? (Write it like x3.)",
                    answers: ["x0", "X0"],
                    hint: "Zero minus x5 is the negative of x5.",
                    explanation: "sub x7, x0, x5 computes 0 - x5, which is -x5. This is another use of the zero register."
                },
                {
                    type: "choice", id: "nop-meaning",
                    question: "Why is addi x0, x0, 0 a safe way to write a do-nothing instruction?",
                    choices: [
                        "It writes to x0, and a write to x0 is thrown away, so no register changes",
                        "It adds 0 to x0, which stores a zero into memory",
                        "The processor skips any instruction whose immediate is 0"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It never touches memory. addi works only on registers.",
                        "The processor does not inspect the immediate. The instruction is executed as normal."
                    ],
                    explanation: "The instruction runs but its result goes to x0, which ignores writes. It uses a cycle and changes nothing, exactly what a nop should do."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Counting memory in words instead of bytes",
                    text: "The next word is 4 bytes along, not 1. lw x5, 4(x10) reads the second word, and if x10 is a multiple of 4, then lw x5, 1(x10) is a misaligned word load, which our simulator rejects."
                },
                {
                    type: "note", title: "Writing the destination last",
                    text: "In RISC-V arithmetic the destination comes first: add x6, x5, x5 changes x6. Writing it the other way round changes the wrong register."
                },
                {
                    type: "note", title: "Expecting arithmetic on memory",
                    text: "RISC-V never adds straight to a memory word. Load into a register, do the sum, then store."
                },
                {
                    type: "note", title: "Expecting writes to x0 to stick",
                    text: "Writing to x0 is allowed but the value is thrown away. x0 stays 0."
                }
            ]
        }
    ],
    recap: [
        "RISC-V has 32 registers. x0 always reads 0 and ignores writes, which gives a free constant and a free \"throw away\".",
        "Arithmetic names the destination first: add x6, x5, x5 means x6 = x5 + x5. addi holds a 12-bit constant, from -2048 to 2047. slli multiplies by a power of 2.",
        "Memory is touched only by lw and sw, with an address of base register plus constant. Words are 4 bytes, so word addresses go up by 4.",
        "Branches (beq, bne, blt) compare two registers and either jump or carry on. They are how a program decides.",
        "A loop keeps a pointer, loads, accumulates, adds 4 to the pointer and branches back until the pointer reaches the end. The instruction count grows with the array length.",
        "Without a multiply instruction, shifts and adds do the job: x times 10 is (x << 3) + (x << 1), with one shift per 1 bit of the constant.",
        "Pseudo-instructions such as mv, li, nop and neg are rewritten into real instructions using x0, so you can read them back (li x5, 7 is addi x5, x0, 7)."
    ],
    quiz: [
        {
            question: "What does the register x0 hold?",
            choices: ["Always 0", "The program counter", "The last result"],
            answer: 0,
            explanation: "x0 is hard-wired to zero."
        },
        {
            question: "What does add x6, x5, x5 do?",
            choices: ["Sets x6 to x5 + x5", "Sets x5 to x6 + x5", "Adds 5 to x6"],
            answer: 0,
            explanation: "The first register named is the destination."
        },
        {
            question: "After addi x5, x0, 7 and slli x8, x5, 2, what is x8?",
            choices: ["28", "9", "14"],
            answer: 0,
            explanation: "7 shifted left by 2 is 7 x 4 = 28."
        },
        {
            question: "What does lw x5, 8(x10) do?",
            choices: ["Copies the word at address x10 + 8 into x5", "Stores x5 at address 8", "Adds 8 to x10"],
            answer: 0,
            explanation: "lw loads. The address is the base register plus the constant."
        },
        {
            question: "Which instruction writes a register into memory?",
            choices: ["sw", "lw", "addi"],
            answer: 0,
            explanation: "sw stores a word. lw loads one."
        },
        {
            question: "If the word at address 8 holds 21, and the program loads it, doubles it and stores it at 12, what ends up at address 12?",
            choices: ["42", "21", "12"],
            answer: 0,
            explanation: "21 doubled is 42."
        },
        {
            question: "What is the address of the word right after the one at address 12?",
            choices: ["16", "13", "24"],
            answer: 0,
            explanation: "A word is 4 bytes, so the next is at 12 + 4."
        },
        {
            question: "With x5 = 9 and x6 = 4, the max program ends with what in x7?",
            choices: ["9", "4", "13"],
            answer: 0,
            explanation: "blt x5, x6 is not taken, so x7 is copied from x5."
        },
        {
            question: "Which branch jumps when two registers hold different values?",
            choices: ["bne", "beq", "blt"],
            answer: 0,
            explanation: "bne is branch if not equal."
        }
    ]
};
