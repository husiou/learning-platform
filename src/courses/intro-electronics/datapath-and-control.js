// Unit 3, step 3 of Intro Electronics: the datapath. Concepts and worked numbers only; drawing and
// annotating the learner's own datapath is for the unit project.
export const datapathAndControl = {
    slug: "datapath-and-control",
    title: "The datapath and control",
    summary: "The stations an instruction passes through, the control signals that steer it, and why the slowest instruction sets the clock.",
    minutes: 60,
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
            heading: "The program counter and branches",
            blocks: [
                "One register in the datapath is easy to forget: the program counter (PC), which holds the address of the instruction being run. Every cycle it must be updated to the address of the next one. Usually that is PC + 4, since each RISC-V instruction is 4 bytes, and a small adder does it. A branch offers a second choice: PC plus the branch offset from the instruction, computed by another adder. A multiplexer picks between the two, and it takes the branch target only if the control signal branch is 1 and the ALU's comparison says the condition holds (for beq, that the two registers are equal, so the ALU's zero flag is set after subtracting them).",
                {
                    type: "trace", id: "pc-trace",
                    question: "The PC is 0x100 and the instruction is beq with a branch offset of +16 bytes. Find the next PC in each case.",
                    columns: ["Case", "Branch taken?", "Next PC"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["The two registers are equal", "yes", { answer: "0x110" }],
                        ["The two registers differ", "no", { answer: "0x104" }]
                    ],
                    hint: "Taken: PC + 16. Not taken: PC + 4. 0x100 is 256.",
                    explanation: "Taken, 0x100 + 16 = 0x110. Not taken, 0x100 + 4 = 0x104, the next instruction in memory."
                },
                {
                    type: "choice", id: "pc-mux",
                    question: "For a beq, which two things decide whether the PC takes the branch target?",
                    choices: [
                        "The branch control signal and whether the ALU found the two registers equal",
                        "The memory-write signal and the value stored in the first register",
                        "The clock period and the length of the longest path"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Those belong to a store. A branch does not write memory.",
                        "The clock decides when the PC updates, not where it goes."
                    ],
                    explanation: "The control unit raises branch for a beq, and the ALU's zero output says the registers were equal. Both must be true for the multiplexer to choose the target."
                }
            ]
        },
        {
            heading: "Execution time and a preview of the pipeline",
            blocks: [
                "How fast does a program run? The processor performance equation is: time = instructions x cycles per instruction (CPI) x clock period. The single-cycle design has CPI = 1 and an 800 ps period, so 1000 instructions take 1000 x 1 x 800 ps = 800,000 ps = 0.8 µs. Making it faster means lowering one of the three factors.",
                "The idea of a pipeline is to stop the fast instructions waiting for the slow ones. Cut the datapath at the stations, put registers between them, and let a different instruction occupy each station at once, as in a factory line. The clock now only has to fit the slowest station, 200 ps, and once the line is full one instruction finishes every cycle (CPI near 1). Filling the line costs 4 extra cycles at the start for five stages, so 1000 instructions take (1000 + 4) x 200 ps = 200,800 ps. The speedup is nearly the number of stages, about 4 here, not 5, because the stations are not perfectly balanced.",
                {
                    type: "trace", id: "perf-trace",
                    question: "Compare the single-cycle design with the five-stage pipeline for a program of 1000 instructions. Give times in picoseconds, and the speedup to one decimal place.",
                    columns: ["Design", "Cycles", "Period (ps)", "Time (ps)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["Single cycle", "1000", "800", { answer: "800000" }],
                        ["Pipelined, five stages", "1004", "200", { answer: "200800" }],
                        ["Speedup (single / pipelined)", "", "", { answer: "4.0" }]
                    ],
                    hint: "Time = cycles x period. The pipeline needs 1000 + 4 cycles to fill and drain.",
                    explanation: "1000 x 800 = 800,000 ps and 1004 x 200 = 200,800 ps. The ratio is 3.98, so about 4.0. Not the ideal 5, since the 100 ps stations still take a full 200 ps slot."
                },
                {
                    type: "fill", id: "pipeline-period",
                    question: "With the station times of this lesson (200, 100, 200, 200, 100 ps), what is the clock period of the five-stage pipeline, in picoseconds? (A whole number.)",
                    answers: ["200"],
                    hint: "The clock must fit the slowest single station, not the whole path.",
                    explanation: "The slowest station takes 200 ps, so each stage gets a 200 ps slot. That is a quarter of the 800 ps single-cycle period."
                },
                {
                    type: "choice", id: "load-use",
                    question: "In the pipeline, an add needs a register that the previous lw has not yet loaded from memory. What must the processor do?",
                    choices: [
                        "Stall the add for a cycle so that the loaded value is ready",
                        "Run the add anyway, using the old value of the register",
                        "Cancel the load, since it is the slower of the two"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That gives a wrong answer silently. A dependent instruction must see the new value.",
                        "The load is part of the program. Dropping it would change what the program does."
                    ],
                    explanation: "This is a hazard: an instruction depends on a result that is not ready. The hardware inserts a bubble (a stall) to wait, so dependencies cost cycles and the real CPI is a little above 1."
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
        "In a single-cycle design the clock period must fit the slowest instruction. With 800 ps for a load, the clock is at most 1.25 GHz.",
        "The PC picks PC + 4 or the branch target by a multiplexer, taking the target only when the branch signal is 1 and the ALU says the condition holds.",
        "Time = instructions x CPI x clock period. A pipeline fits the clock to the slowest station (200 ps, not 800) and finishes about one instruction per cycle, a speedup near the number of stages.",
        "Dependencies between instructions cause hazards, such as the load-use stall, so real pipelines have a CPI a little above 1."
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
