// Unit 7, step 8 of Intro Electronics: edge detectors, widths and carry, shift registers and state machines in Verilog,
// in the short task-first shape.
export const verilogEdgesWidthsAndStateMachines = {
    unit: 7,
    order: 8,
    slug: "verilog-edges-widths-and-state-machines",
    format: "task",
    title: "Verilog: edges, widths and state machines",
    summary: "Detect an edge, keep a carry, shift bits into a register and write a state machine, all in a few lines of Verilog.",
    minutes: 13,
    sections: [
        {
            heading: "Edge detector and latches",
            blocks: [
                "An edge detector produces a one-cycle pulse when an input goes from 0 to 1. A register remembers the previous value, and a combinational expression compares it with the current input. Here & is AND and ~ is NOT, so pulse is 1 only when d is 1 now and prev, one clock earlier, was 0.",
                {
                    type: "code",
                    text: "module rise (input clk, d, output pulse);\n    reg prev;\n    always @(posedge clk) prev <= d;\n    assign pulse = d & ~prev;\nendmodule"
                },
                {
                    type: "trace", id: "edge-trace",
                    question: "The input d over seven clock cycles, with prev starting at 0. Give pulse in each cycle (the value just before each clock edge).",
                    columns: ["Cycle", "d", "prev", "pulse"],
                    rowLabels: ["1", "2", "3", "4", "5", "6", "7"],
                    rows: [
                        ["1", "0", "0", { answer: "0" }],
                        ["2", "0", "0", { answer: "0" }],
                        ["3", "1", "0", { answer: "1" }],
                        ["4", "1", "1", { answer: "0" }],
                        ["5", "1", "1", { answer: "0" }],
                        ["6", "0", "1", { answer: "0" }],
                        ["7", "1", "0", { answer: "1" }]
                    ],
                    hint: "pulse = d AND NOT prev.",
                    explanation: "Pulses appear only in cycles 3 and 7, where d rises. Held high, it does not repeat."
                },
                {
                    type: "choice", id: "latch",
                    question: "A combinational always @(*) block has an if with no else, so for some inputs the output is never assigned. What does the synthesis tool build?",
                    choices: [
                        "A latch, which holds the old value: usually an accident",
                        "A plain wire, with no memory at all",
                        "Nothing, it removes the block"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A wire would follow the inputs. The missing branch forces the output to remember its old value.",
                        "The block is kept, and the missing branch is built as memory."
                    ],
                    explanation: "Combinational blocks must assign every output on every path, usually with a final else or a default value at the top."
                }
            ]
        },
        {
            heading: "Widths and shift registers",
            blocks: [
                "Every signal has a width. Adding two 4-bit numbers into a 4-bit result keeps only the low 4 bits, so 9 + 9 gives 18 − 16 = 2, and the carry is silently lost. Make the result a bit wider, and glue signals with { }: {carry, sum} = a + b. A shift register is a row of flip-flops where each passes its value to the next, turning a stream of bits into a parallel number, which is how a UART or SPI line becomes a byte: sr <= {sr[2:0], d}.",
                {
                    type: "trace", id: "width-trace",
                    question: "Give each result as a decimal number. (a and b are 4-bit unsigned values.)",
                    columns: ["Expression", "Result"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["a + b into 4 bits, with a = 9 and b = 9", { answer: "2" }],
                        ["{carry, sum} = a + b, with a = 9 and b = 9 (the whole 5-bit value)", { answer: "18" }],
                        ["carry in that last case", { answer: "1" }],
                        ["{4'b1010, 4'b0011}", { answer: "163" }]
                    ],
                    hint: "In 4 bits, 18 wraps. In 5 bits, 18 is 10010.",
                    explanation: "In 4 bits, 18 wraps to 2. In 5 bits it is 10010, so the carry is 1 and the sum is 0010. And {1010, 0011} is 10100011, which is 163 (0xA3)."
                },
                {
                    type: "fill", id: "clock-divider-bits",
                    question: "A counter must count from 0 to 49,999,999 to turn a 50 MHz clock into a once-per-second tick. How many bits wide must it be? (A whole number.)",
                    answers: ["26"],
                    hint: "25 bits stops at 33,554,431.",
                    explanation: "26 bits. A counter of N bits holds 0 to 2^N − 1, so 25 bits stops short of 49,999,999."
                },
                {
                    type: "trace", id: "shift-trace",
                    question: "The register sr starts at 0000. The input d is 1, 0, 1, 1 on four successive clock edges. Give sr in binary after each edge.",
                    columns: ["Edge", "d", "sr (binary)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", "1", { answer: "0001" }],
                        ["2", "0", { answer: "0010" }],
                        ["3", "1", { answer: "0101" }],
                        ["4", "1", { answer: "1011" }]
                    ],
                    hint: "Each edge: drop the top bit, shift the rest up, and put d at the bottom.",
                    explanation: "After four edges the first bit received has moved to the top, so sr is 1011, the bits in the order they arrived. That is 11 in decimal."
                }
            ]
        },
        {
            heading: "A state machine in Verilog",
            blocks: [
                "A finite state machine maps neatly onto Verilog: a register holds the state, a case statement lists what each state does next, and the output is a function of the state. This one raises out once it has seen two 1s in a row. default sends any unused pattern back to the start, which makes the unused fourth value of the 2-bit register safe.",
                {
                    type: "code",
                    text: "module det11 (input clk, rst, d, output out);\n    reg [1:0] state;\n    localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2;\n    always @(posedge clk) begin\n        if (rst) state <= S0;\n        else case (state)\n            S0:      state <= d ? S1 : S0;\n            S1:      state <= d ? S2 : S0;\n            S2:      state <= d ? S2 : S0;\n            default: state <= S0;\n        endcase\n    end\n    assign out = (state == S2);\nendmodule"
                },
                {
                    type: "trace", id: "det-trace",
                    question: "After a reset the state is S0. The input d is 1, 1, 1, 0, 1, 1 on six successive clock edges. Give the state and out after each edge.",
                    columns: ["Edge", "d", "State", "out"],
                    rowLabels: ["1", "2", "3", "4", "5", "6"],
                    rows: [
                        ["1", "1", "S1", "0"],
                        ["2", "1", { answer: "S2" }, { answer: "1" }],
                        ["3", "1", { answer: "S2" }, { answer: "1" }],
                        ["4", "0", { answer: "S0" }, { answer: "0" }],
                        ["5", "1", { answer: "S1" }, { answer: "0" }],
                        ["6", "1", { answer: "S2" }, { answer: "1" }]
                    ],
                    hint: "From S0 a 1 goes to S1. From S1 a 1 goes to S2, and a 0 goes back to S0. From S2 a 1 stays, and a 0 returns to S0.",
                    explanation: "out is high exactly when the state is S2, after two or more 1s in a row. The 0 on edge 4 resets the count."
                },
                {
                    type: "choice", id: "default-case",
                    question: "Why does the case statement include a default branch even though the three states are all listed?",
                    choices: [
                        "A 2-bit register can hold a fourth value, and default makes it recover safely",
                        "Verilog requires a default in every case statement or it will not compile",
                        "The default is the branch that runs on every clock edge"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It is not required by the language. It is good practice, and avoids stuck states.",
                        "Only the branch that matches the current state runs. Default covers the values with no branch of their own."
                    ],
                    explanation: "Two bits give four values but only three are used. A glitch could land in the fourth, and default sends the machine back to a known state."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-fsm", title: "Design a sequence detector",
                    brief: "Design a state machine that detects the bit pattern 101 in a stream (overlapping allowed), then write it as Verilog with a case statement and a default. Draw the state diagram first, write out the states and outputs for a 12-bit input stream by hand, then simulate it and compare. Put the incoming bits through a 4-bit shift register too, and show the register contents beside the detector's output.",
                    rules: [
                        "Draw the state diagram and a table of state and output for a 12-bit stream",
                        "Write the Verilog with a case statement and a default branch",
                        "Simulate and compare every edge with your hand table",
                        "Add a shift register on the input and show its contents beside the detector output"
                    ],
                    lookFor: ["Does the output go high exactly on the bit that completes 101?", "Does your detector catch overlapping patterns like 10101?"],
                    push: "Use the edge detector to start the detector only on a rising input.",
                    reflect: {
                        question: "What was the trickiest part?",
                        options: [
                            { label: "Overlapping patterns", next: "When a pattern fails partway, the last bits may already be the start of a new one. Decide the next state carefully in each case." },
                            { label: "When the output changes", next: "An output from the state changes one cycle after the input. Mark it on the waveform so you expect it." },
                            { label: "Forgetting a default", next: "A default gives unused states a way out, so a glitch cannot leave the machine stuck." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "An edge detector is a register that remembers the previous input, plus pulse = d & ~prev. An if with no else in a combinational block builds a latch by accident.",
        "Widths matter: 9 + 9 in 4 bits loses the carry, so make the result wider and use { } to join or split bits. A shift register is sr <= {sr[2:0], d}.",
        "A state machine is a state register plus a case statement, with a default so unused states recover."
    ],
    quiz: [
        {
            question: "Your 4-bit adder gives 2 for 9 + 9. What is missing?",
            choices: ["A wider result to hold the carry", "A faster clock", "A reset"],
            answer: 0,
            explanation: "18 does not fit in 4 bits, so only the low 4 bits remain."
        },
        {
            question: "Your combinational block holds its old output for some inputs, and the tool reports a latch. What is the fix?",
            choices: ["Assign the output on every path", "Add a clock", "Use blocking assignment in a clocked block"],
            answer: 0,
            explanation: "A final else or a default value removes the memory."
        },
        {
            question: "You need a one-cycle pulse whenever a button input rises. What do you build?",
            choices: ["A register of the previous value and d & ~prev", "A counter", "A bigger shift register"],
            answer: 0,
            explanation: "The pulse is 1 only when d is now 1 and was 0 a cycle ago."
        },
        {
            question: "Your state machine gets stuck after a power glitch. What should its case statement have?",
            choices: ["A default branch", "A longer clock", "A wider output"],
            answer: 0,
            explanation: "Default returns the unused state patterns to a known state."
        }
    ]
};
