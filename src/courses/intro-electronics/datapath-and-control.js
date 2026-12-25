// Unit 3, step 3 of Intro Electronics: the datapath. Concepts and worked numbers only; drawing and
// annotating the learner's own datapath is for the unit project.
export const datapathAndControl = {
    slug: "datapath-and-control",
    title: "The datapath and control",
    summary: "The stations an instruction passes through, the control signals that steer it, and why the slowest instruction sets the clock.",
    minutes: 45,
    sections: [
        {
            heading: "Stations on a path",
            blocks: [
                {
                    type: "choice", id: "pretest-regread", pretest: true,
                    question: "Before we explain it: for add x6, x5, x4, which part of the processor supplies the two numbers that are added?",
                    choices: [
                        "The register file, which holds x5 and x4",
                        "The program counter, which holds the next address",
                        "The instruction memory, which holds the program"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The program counter only holds where the next instruction is, not the numbers.",
                        "The instruction memory holds the instruction itself, which names the registers. The values are in the registers."
                    ],
                    explanation: "The instruction says which registers to use, and the register file holds their values and hands them to the ALU."
                },
                "The last two lessons treated an instruction as one step. Inside the processor it is a journey through parts connected by wires, called the datapath. In a simple design, an instruction visits up to five stations, left to right.",
                {
                    type: "list",
                    items: [
                        "Fetch: the PC picks an instruction out of instruction memory.",
                        "Register read: the register file hands over the values of the registers the instruction names.",
                        "ALU: the arithmetic logic unit adds, compares or shifts. For a load or store, it works out the address.",
                        "Data memory: reads or writes a word. Only loads and stores use it.",
                        "Write back: a result is written into a register."
                    ]
                },
                "The register file is the processor's bank of registers (RISC-V has 32), built from the registers of Unit 2 plus a little selection logic. It can read two registers at the same time, which an instruction like add needs, and write one register at the end. Each register is chosen by its number, using the multiplexers and decoders of Unit 1.",
                { type: "figure", diagram: "datapath", caption: "A single-cycle datapath. The ALU you built in Unit 1 is one box in it. A control unit above decides what each box does for this instruction." },
                {
                    type: "fill", id: "which-adds",
                    question: "Which part of the datapath does the arithmetic for add x6, x5, x4? (Three letters, the abbreviation.)",
                    answers: ["alu"],
                    hint: "You built one in Unit 1, in the lesson From blocks to an ALU.",
                    explanation: "The ALU. It receives the two register values and produces their sum."
                }
            ]
        },
        {
            heading: "Different instructions, different paths",
            blocks: [
                "Not every instruction uses every station. An add reads two registers, uses the ALU and writes the result back, and never touches data memory. A load uses all five, because it needs the ALU to work out the address, then memory to read, then a register to write. A store reads two registers, does the address, and writes memory, but has no result to write back. A branch reads two registers and uses the ALU to compare them, and writes nothing.",
                {
                    type: "choice", id: "store-writeback",
                    question: "Why does a store (sw) have no write-back station?",
                    choices: [
                        "Its result goes into memory, so there is nothing to put in a register",
                        "It is too slow to write a register",
                        "Stores do not use the ALU"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Speed is not the reason. A store simply has no register result.",
                        "It does use the ALU, to add the base register and the constant and get the address."
                    ],
                    explanation: "A store's job is to change memory. It writes no register, so it skips write back."
                }
            ]
        },
        {
            heading: "Control signals",
            blocks: [
                "The same wires carry every instruction, so something must steer them. The control unit reads the instruction and sets a few on/off wires called control signals. They switch parts on and choose between paths.",
                {
                    type: "list",
                    items: [
                        "RegWrite: 1 if the instruction writes a register.",
                        "ALUSrc: 0 if the ALU's second input is a register, 1 if it is the constant in the instruction.",
                        "MemRead and MemWrite: 1 to read or to write data memory.",
                        "MemToReg: 1 if the value written back comes from memory, not from the ALU.",
                        "Branch: 1 if the instruction is a branch, so the PC may jump."
                    ]
                },
                {
                    type: "trace", id: "control-trace", finish: { step: 1, of: 1 },
                    question: "Fill in the control signals. The add and lw rows are done. Think about what each instruction needs.",
                    columns: ["Instruction", "RegWrite", "ALUSrc", "MemRead", "MemWrite", "MemToReg", "Branch"],
                    rowLabels: ["add", "lw", "sw", "beq"],
                    rows: [
                        ["add x6, x5, x4", "1", "0", "0", "0", "0", "0"],
                        ["lw x5, 8(x10)", "1", "1", "1", "0", "1", "0"],
                        ["sw x5, 12(x10)", { answer: "0" }, { answer: "1" }, { answer: "0" }, { answer: "1" }, { answer: "0" }, { answer: "0" }],
                        ["beq x5, x6, 3", { answer: "0" }, { answer: "0" }, { answer: "0" }, { answer: "0" }, { answer: "0" }, { answer: "1" }]
                    ],
                    hint: "Ask: does it write a register? Is the second input a constant? Does it touch data memory? Is it a branch?",
                    explanation: "sw writes memory, not a register, and uses a constant for the address. beq compares two registers and may change the PC, and writes nothing. When a signal is 0 the part it switches on stays idle."
                },
                {
                    type: "choice", id: "memtoreg",
                    question: "For a load (lw), where does the value written back into the register come from?",
                    choices: [
                        "Data memory, selected by MemToReg = 1",
                        "The ALU, selected by MemToReg = 0",
                        "The instruction itself, copied straight across"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The ALU only worked out the address. The loaded value comes from memory.",
                        "The instruction holds a constant for the address, not the value being loaded."
                    ],
                    explanation: "A load's result is the word read from memory, so MemToReg picks the memory path rather than the ALU result."
                }
            ]
        },
        {
            heading: "The slowest instruction sets the clock",
            blocks: [
                "In this simple design, every instruction takes exactly one clock cycle. A cycle has to be long enough for the slowest instruction to get through all its stations, just like the timing budget in Unit 2. To show it, here are made-up times for each station, in picoseconds (a picosecond is a trillionth of a second).",
                {
                    type: "code",
                    text: "fetch      200 ps\nregister   100 ps  (read)\nALU        200 ps\nmemory     200 ps\nwrite back 100 ps"
                },
                {
                    type: "trace", id: "path-trace",
                    question: "Add up the stations each instruction visits. Fill in the total time for each.",
                    columns: ["Instruction", "Stations visited", "Total time (ps)"],
                    rowLabels: ["add", "lw", "sw", "beq"],
                    rows: [
                        ["add", "fetch, read, ALU, write back", { answer: "600" }],
                        ["lw", "fetch, read, ALU, memory, write back", { answer: "800" }],
                        ["sw", "fetch, read, ALU, memory", { answer: "700" }],
                        ["beq", "fetch, read, ALU", { answer: "500" }]
                    ],
                    hint: "Add the times of the stations on each row.",
                    explanation: "add: 200 + 100 + 200 + 100 = 600. lw: 200 + 100 + 200 + 200 + 100 = 800. sw: 200 + 100 + 200 + 200 = 700. beq: 200 + 100 + 200 = 500."
                },
                "The clock must be as slow as the slowest one: the load at 800 ps. That makes the clock period 800 ps for every instruction, even a branch that could finish in 500. A period of 800 ps is a frequency of 1 divided by 0.8 ns, or 1.25 GHz.",
                {
                    type: "fill", id: "slowest",
                    question: "In this design, what is the shortest clock period in picoseconds? (A number.)",
                    answers: ["800"],
                    hint: "It has to fit the slowest instruction.",
                    explanation: "The load takes 800 ps, so the clock period must be at least 800 ps."
                },
                {
                    type: "fill", id: "freq",
                    question: "What clock frequency is a period of 800 ps, in GHz? (A number.)",
                    answers: ["1.25"],
                    hint: "Frequency = 1 divided by the period. 800 ps is 0.8 ns.",
                    explanation: "1 divided by 0.8 ns is 1.25 GHz."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking every instruction uses every station",
                    text: "Only loads use all five. A branch stops after the ALU and an add never touches data memory."
                },
                {
                    type: "note", title: "Confusing the ALU with the whole processor",
                    text: "The ALU is one box in the datapath. It does the arithmetic, but it does not fetch instructions or hold registers."
                },
                {
                    type: "note", title: "Thinking control signals are data",
                    text: "They are not values the program works on. They are switches the control unit sets from the instruction, to steer the datapath."
                },
                {
                    type: "note", title: "Believing a faster add gives a faster clock",
                    text: "In a single-cycle design the slowest instruction sets the clock for all of them. Speeding up add alone changes nothing."
                }
            ]
        }
    ],
    recap: [
        "The datapath is the set of stations an instruction passes through: fetch, register read, ALU, data memory and write back.",
        "Different instructions use different stations. Only loads use all five.",
        "Control signals such as RegWrite, ALUSrc, MemRead, MemWrite, MemToReg and Branch are set from the instruction and steer the datapath.",
        "In a single-cycle design the clock period must fit the slowest instruction. With 800 ps for a load, the clock is at most 1.25 GHz."
    ],
    quiz: [
        {
            question: "What is the datapath?",
            choices: ["The parts and wires an instruction travels through", "The list of instructions in a program", "The speed of the clock"],
            answer: 0,
            explanation: "It is the stations connected by wires."
        },
        {
            question: "Which part of the datapath holds the values of x5 and x6?",
            choices: ["The register file", "The ALU", "The data memory"],
            answer: 0,
            explanation: "The register file holds the registers."
        },
        {
            question: "Which instruction uses all five stations?",
            choices: ["lw", "add", "beq"],
            answer: 0,
            explanation: "A load fetches, reads registers, does the address in the ALU, reads memory and writes back."
        },
        {
            question: "What does the ALUSrc signal choose?",
            choices: ["Whether the ALU's second input is a register or a constant", "Which register to write", "The clock speed for the instruction"],
            answer: 0,
            explanation: "0 means a register and 1 means the constant in the instruction."
        },
        {
            question: "What is RegWrite for sw?",
            choices: ["0", "1"],
            answer: 0,
            explanation: "A store writes memory and no register."
        },
        {
            question: "What is the Branch signal for beq?",
            choices: ["1", "0"],
            answer: 0,
            explanation: "A branch instruction sets Branch to 1."
        },
        {
            question: "With the made-up station times, how long does an add take?",
            choices: ["600 ps", "800 ps", "500 ps"],
            answer: 0,
            explanation: "200 + 100 + 200 + 100 = 600."
        },
        {
            question: "What sets the clock period in a single-cycle design?",
            choices: ["The slowest instruction", "The fastest instruction", "The average instruction"],
            answer: 0,
            explanation: "Every instruction gets the same cycle, so it must fit the slowest."
        },
        {
            question: "A period of 800 ps is what frequency?",
            choices: ["1.25 GHz", "0.8 GHz", "12.5 GHz"],
            answer: 0,
            explanation: "1 divided by 0.8 ns is 1.25 GHz."
        }
    ]
};
