// Unit 3, step 1 of Intro Electronics: machine state and the instruction set. The examples use a tiny
// made-up machine (see src/sim/toycpu.js), not RISC-V, so the ideas come first and the assembly comes next.
export const machineStateAndTheIsa = {
    slug: "machine-state-and-the-isa",
    title: "Machine state and the instruction set",
    summary: "What a processor remembers, what an instruction is, what an ISA promises, and how the fetch-decode-execute loop runs a program.",
    minutes: 40,
    sections: [
        {
            heading: "What a processor remembers",
            blocks: [
                {
                    type: "choice", id: "pretest-pc", pretest: true,
                    question: "Before we explain it: a processor is running a program, one instruction after another. What small piece of stored state tells it which instruction to run next?",
                    choices: [
                        "A counter that holds the position of the next instruction",
                        "The clock, which counts the instructions",
                        "The ALU, which remembers the last result"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The clock only paces the steps. It does not know where the program is up to.",
                        "The ALU computes results but keeps no record of the program's place."
                    ],
                    explanation: "A register called the program counter holds the position of the next instruction. It is the processor's bookmark."
                },
                "In Unit 2 you built circuits that remember: registers. A processor is a clocked circuit built around a few of them. Everything it remembers at a given moment is its machine state, and that state is small. There is a handful of numbered registers that hold values the program is working on. There is the program counter (PC), a register that holds where the next instruction is. And there is memory, which holds the program itself and larger data.",
                "That is all. If you froze the processor in the middle of a program and wrote down the PC and every register (plus memory), you could pick the program up again later from exactly the same spot. Running a program is nothing more than changing that state one small step at a time.",
                {
                    type: "fill", id: "pc-word",
                    question: "What is the register called that holds the position of the next instruction? (Two letters, the abbreviation.)",
                    answers: ["pc", "p.c."],
                    hint: "Program counter.",
                    explanation: "The program counter, PC. After each instruction it moves on to the next one, unless a branch changes it."
                }
            ]
        },
        {
            heading: "Instructions and the ISA",
            blocks: [
                "An instruction is one small command, such as \"put 5 in register 1\" or \"add registers 1 and 2 and put the result in register 3\". In memory it is stored as a pattern of bits, like any other data. The instruction set architecture (ISA) is the list of all the instructions a processor understands, what each one does to the machine state, and how each is written as bits. It is the contract between software and hardware.",
                "Our teaching machine is tiny. It has four registers, r0 to r3, whole-number values and six instructions.",
                {
                    type: "code",
                    text: "LI   rd, n        rd = n\nADD  rd, rs, rt   rd = rs + rt\nSUB  rd, rs, rt   rd = rs - rt\nADDI rd, rs, n    rd = rs + n\nBNEZ rs, t        if rs is not 0, go to instruction t\nHALT              stop"
                },
                "A real ISA, like RISC-V, has the same kinds of instructions, just more of them: arithmetic, loading and storing memory, and branches. The ideas stay the same.",
                "The ISA says what the processor does. It does not say how the circuit is built. Two chips can both run RISC-V: one small and slow, one large with a very fast clock. They have different internal designs, called microarchitectures, but any RISC-V program runs on either one and gets the same answers. The ISA is the promise, and the microarchitecture is how a particular chip keeps it.",
                {
                    type: "choice", id: "isa-vs-micro",
                    question: "Two processors run exactly the same program and give the same results, but one runs it twice as fast because of how it is built inside. What do they share?",
                    choices: [
                        "The same ISA, with different microarchitectures",
                        "The same microarchitecture, with different ISAs",
                        "Nothing: a program only runs on one chip"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The inside design is exactly what differs here. The shared promise about instructions is the ISA.",
                        "Programs can run on many chips that share an ISA. That is the whole point of having one."
                    ],
                    explanation: "The ISA is the shared contract, so the program runs on both. The microarchitecture is the internal design, which can differ and change the speed."
                }
            ]
        },
        {
            heading: "The loop: fetch, decode, execute",
            blocks: [
                "To run a program, the processor repeats three steps. It fetches the instruction the PC points to. It decodes it, which means working out which operation it is and which registers it uses. It executes it, which changes the registers. Then the PC moves to the next instruction, and it repeats.",
                { type: "figure", diagram: "fetch-decode-execute", caption: "The loop, with the PC at 2. Fetch gets ADD r3, r1, r2. Control decodes it. The ALU adds 5 and 3. Then the PC becomes 3." },
                "Here is a whole program. Read it from the top, one instruction at a time. After each step, write down the registers. All start at 0.",
                {
                    type: "code",
                    text: "0:  LI  r1, 5\n1:  LI  r2, 3\n2:  ADD r3, r1, r2\n3:  SUB r1, r3, r1\n4:  HALT"
                },
                {
                    type: "trace", id: "straight-trace", finish: { step: 1, of: 2 },
                    question: "Finish the trace. The first two steps are done. The columns show the registers after each instruction.",
                    columns: ["PC before", "Instruction", "r1", "r2", "r3"],
                    rowLabels: ["Step 1", "Step 2", "Step 3", "Step 4"],
                    rows: [
                        ["0", "LI r1, 5", "5", "0", "0"],
                        ["1", "LI r2, 3", "5", "3", "0"],
                        ["2", "ADD r3, r1, r2", { answer: "5" }, { answer: "3" }, { answer: "8" }],
                        ["3", "SUB r1, r3, r1", { answer: "3" }, { answer: "3" }, { answer: "8" }]
                    ],
                    hint: "ADD puts r1 + r2 into r3. SUB puts r3 - r1 into r1, so r1 changes and the others stay.",
                    explanation: "Step 3: r3 becomes 5 + 3 = 8. Step 4: r1 becomes r3 - r1 = 8 - 5 = 3. Only the register named first changes."
                },
                {
                    type: "fill", id: "final-r1",
                    question: "When this program reaches HALT, what is in r1? (A number.)",
                    answers: ["3"],
                    hint: "Look at the last row of your trace.",
                    explanation: "SUB overwrote r1 with 8 - 5 = 3. The old 5 is gone."
                }
            ]
        },
        {
            heading: "Branches change the PC",
            blocks: [
                "So far the PC just went up by one each time. A branch instruction changes that. BNEZ looks at a register. If it is not zero, the PC jumps to a chosen instruction. If it is zero, the PC moves on as usual. A branch that jumps back to an earlier instruction makes a loop.",
                {
                    type: "code",
                    text: "0:  LI   r1, 4\n1:  LI   r2, 0\n2:  ADD  r2, r2, r1\n3:  ADDI r1, r1, -1\n4:  BNEZ r1, 2\n5:  HALT"
                },
                "Instructions 2 to 4 are the loop body. Each pass adds r1 into r2, subtracts 1 from r1, and branches back to instruction 2 while r1 is still not zero. The program adds up 4, 3, 2 and 1.",
                {
                    type: "trace", id: "loop-trace", finish: { step: 2, of: 2 },
                    question: "Your turn. Write the registers after each pass through the loop (after the ADDI, before the branch decision). The first pass is done.",
                    columns: ["Pass", "r1 after ADDI", "r2 after ADD"],
                    rowLabels: ["Pass 1", "Pass 2", "Pass 3", "Pass 4"],
                    rows: [
                        ["1", "3", "4"],
                        ["2", { answer: "2" }, { answer: "7" }],
                        ["3", { answer: "1" }, { answer: "9" }],
                        ["4", { answer: "0" }, { answer: "10" }]
                    ],
                    hint: "Each pass: r2 = r2 + r1, then r1 = r1 - 1. In pass 2, r1 starts at 3.",
                    explanation: "Pass 2 adds 3 to 4 to get 7. Pass 3 adds 2 to get 9. Pass 4 adds 1 to get 10. Now r1 is 0, so BNEZ does not jump and the PC moves on to HALT."
                },
                {
                    type: "choice", id: "loop-exit",
                    question: "Why does the loop stop after pass 4?",
                    choices: [
                        "r1 is 0, so BNEZ does not jump and the PC moves on",
                        "The program ran out of instructions",
                        "r2 reached 10"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "There are instructions after the branch. It stops because the branch is not taken.",
                        "The loop never looks at r2. It only checks r1."
                    ],
                    explanation: "BNEZ jumps only while r1 is not 0. Once r1 reaches 0, the PC goes to the next instruction, HALT."
                },
                {
                    type: "fill", id: "steps-count",
                    question: "Counting every instruction that runs, from the first LI to HALT, how many instruction steps does this program take? (A number.)",
                    answers: ["15"],
                    hint: "Two setup instructions, then 3 instructions per pass for 4 passes, then HALT.",
                    explanation: "2 + (3 x 4) + 1 = 15. The same three instructions ran four times."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking the PC holds the instruction",
                    text: "The PC holds the position of an instruction, not the instruction itself. The instruction is fetched from memory at that position."
                },
                {
                    type: "note", title: "Mixing up the ISA and the chip",
                    text: "The ISA is a specification: what the instructions do. A chip is one way of building it. Many different chips implement the same ISA."
                },
                {
                    type: "note", title: "Forgetting the old value is gone",
                    text: "An instruction like SUB r1, r3, r1 overwrites r1. After it runs, the earlier value of r1 no longer exists unless you copied it somewhere first."
                },
                {
                    type: "note", title: "Thinking a loop runs a loop instruction",
                    text: "There is no special loop instruction here. A loop is a branch that sends the PC back to earlier instructions."
                }
            ]
        }
    ],
    recap: [
        "A processor's state is its registers, the program counter and memory. Running a program changes that state one step at a time.",
        "An instruction is one small command stored as bits. The ISA is the list of instructions and what each does: the contract between software and hardware.",
        "Different chips (microarchitectures) can implement the same ISA, so the same program runs on all of them, at different speeds.",
        "Fetch, decode, execute, then move the PC. A branch is an instruction that changes the PC, and a loop is a branch back to earlier instructions."
    ],
    quiz: [
        {
            question: "What does the program counter hold?",
            choices: ["The position of the next instruction", "The result of the last addition", "The speed of the clock"],
            answer: 0,
            explanation: "It is the bookmark for the program."
        },
        {
            question: "Which is the correct order of steps for each instruction?",
            choices: ["Fetch, decode, execute", "Execute, fetch, decode", "Decode, execute, fetch"],
            answer: 0,
            explanation: "Get the instruction, work out what it is, then do it."
        },
        {
            question: "What is an ISA?",
            choices: ["The list of instructions a processor understands and what each does", "A kind of memory chip", "The speed of the processor"],
            answer: 0,
            explanation: "It is the contract that software relies on."
        },
        {
            question: "A program runs correctly on two different chips that both implement the same ISA. One is faster. What differs?",
            choices: ["The microarchitecture", "The ISA", "The program"],
            answer: 0,
            explanation: "The ISA is shared. The internal design differs."
        },
        {
            question: "Starting with r1 = 5, r2 = 3, what does ADD r3, r1, r2 do?",
            choices: ["Sets r3 to 8", "Sets r1 to 8", "Sets r3 to 2"],
            answer: 0,
            explanation: "The first register named, r3, receives the sum 5 + 3."
        },
        {
            question: "In the straight-line program, what is r1 when it halts?",
            choices: ["3", "5", "8"],
            answer: 0,
            explanation: "SUB r1, r3, r1 sets r1 to 8 - 5 = 3."
        },
        {
            question: "What does BNEZ r1, 2 do when r1 is 0?",
            choices: ["The PC moves to the next instruction", "The PC jumps to instruction 2", "The program halts at that instruction"],
            answer: 0,
            explanation: "A branch is taken only when the register is not zero."
        },
        {
            question: "After the loop program finishes, what is in r2?",
            choices: ["10", "4", "0"],
            answer: 0,
            explanation: "It added 4, 3, 2 and 1."
        },
        {
            question: "How many instruction steps does the loop program run in total?",
            choices: ["15", "6", "12"],
            answer: 0,
            explanation: "Two setup steps, three steps per pass for four passes, and HALT: 2 + 12 + 1."
        }
    ]
};
