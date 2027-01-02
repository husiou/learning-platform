// Unit 7, step 7 of Intro Electronics: Verilog as hardware, nonblocking assignment and a counter, in the short task-first shape.
// Edge detectors, widths, shift registers and state machines are in the next lesson.
export const verilogRtlBasics = {
    unit: 7,
    order: 7,
    slug: "verilog-rtl-basics",
    format: "task",
    title: "Verilog RTL basics",
    summary: "Describe hardware, not a program: combinational and clocked logic, why nonblocking assignment matters, and a counter.",
    minutes: 13,
    sections: [
        {
            heading: "Hardware, not a program",
            blocks: [
                {
                    type: "choice", id: "pretest-rtl", pretest: true,
                    question: "Before we explain it: two lines of ordinary code, a = 1; b = a;, run one after the other. In a hardware description, two flip-flops might both update at the same clock edge. Which is closer to how a chip works?",
                    choices: [
                        "All the flip-flops update together at the clock edge, in parallel",
                        "Each line runs after the previous one finishes",
                        "Only one thing ever happens per clock edge"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is how software runs. In hardware there is no program counter stepping through lines.",
                        "Thousands of flip-flops can change on the same edge."
                    ],
                    explanation: "A chip is many circuits working at once. Verilog describes those circuits, and a simulator imitates their parallel behaviour."
                },
                "Verilog describes hardware at the register-transfer level (RTL): which registers hold values, and what logic computes their next values. Combinational logic has no memory: its output depends only on its inputs right now. Sequential logic has registers that capture new values only at a clock edge. In the code below, a module is one block of hardware with its pins in brackets. assign keeps y permanently wired to the answer of a choice, and always @(posedge clk) means every time clk rises, do what is inside.",
                {
                    type: "code",
                    text: "module mux2 (input a, b, sel, output y);   // combinational\n    assign y = sel ? a : b;\nendmodule\n\nmodule chain (input clk, d, output reg q1, q2);   // sequential\n    always @(posedge clk) begin\n        q1 <= d;\n        q2 <= q1;\n    end\nendmodule"
                },
                {
                    type: "choice", id: "comb-vs-seq",
                    question: "In the code above, which module remembers a value between clock edges?",
                    choices: ["chain, because its outputs are registers", "mux2, because it uses assign", "Both of them remember a value"],
                    answer: 0,
                    feedback: [
                        "",
                        "assign describes wires and gates. The output follows the inputs immediately, with no storage.",
                        "mux2 has no storage. Only the clocked block creates flip-flops."
                    ],
                    explanation: "always @(posedge clk) creates flip-flops. assign creates only combinational logic."
                }
            ]
        },
        {
            heading: "Blocking and nonblocking",
            blocks: [
                "Inside an always block there are two assignment operators. Nonblocking (<=) schedules the update for the end of the time step: every right-hand side is read first, then all the registers change together. Blocking (=) updates immediately, so later lines see the new value. The rule for synthesizable code: use <= in clocked blocks, and = in combinational blocks.",
                { type: "figure", diagram: "flop-chain", caption: "Nonblocking assignments describe two flip-flops in a chain. Blocking ones would make the second line read the already updated q1." },
                {
                    type: "trace", id: "chain-trace",
                    question: "Input d is 1, 0, 1, 1, 0 on five successive clock edges, with q1 and q2 starting at 0. Give q1 and q2 after each edge for the nonblocking version.",
                    columns: ["Edge", "d", "q1", "q2"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["1", "1", "1", "0"],
                        ["2", "0", { answer: "0" }, { answer: "1" }],
                        ["3", "1", { answer: "1" }, { answer: "0" }],
                        ["4", "1", { answer: "1" }, { answer: "1" }],
                        ["5", "0", { answer: "0" }, { answer: "1" }]
                    ],
                    hint: "q2 takes the old q1, while q1 takes the new d.",
                    explanation: "At edge 2, q2 gets the old q1 (1), while q1 gets the new d (0). q2 is d delayed by two edges."
                },
                {
                    type: "trace", id: "blocking-trace",
                    question: "The same input with blocking assignments (q1 = d; q2 = q1;). Give q2 after each edge.",
                    columns: ["Edge", "d", "q2 (blocking)"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["1", "1", { answer: "1" }],
                        ["2", "0", { answer: "0" }],
                        ["3", "1", { answer: "1" }],
                        ["4", "1", { answer: "1" }],
                        ["5", "0", { answer: "0" }]
                    ],
                    hint: "Here q1 is updated first, so q2 copies the new value.",
                    explanation: "q2 equals d on every edge, so the second flip-flop does nothing useful. The two styles describe different hardware."
                },
                {
                    type: "choice", id: "which-op",
                    question: "You are writing a clocked always @(posedge clk) block for a register. Which assignment should you normally use?",
                    choices: ["Nonblocking (<=)", "Blocking (=)", "Either, they are identical"],
                    answer: 0,
                    feedback: [
                        "",
                        "Blocking assignment in a clocked block can make later lines see new values, which real flip-flops do not.",
                        "They are not identical, as the two traces just showed."
                    ],
                    explanation: "Nonblocking assignments model real flip-flops, which all sample their inputs at the same instant."
                }
            ]
        },
        {
            heading: "A decade counter",
            blocks: [
                "A counter is a register plus an incrementer. This one counts from 0 to 9 and wraps, with a synchronous reset (checked at the clock edge) and an enable. [3:0] means a bundle of 4 wires, and 4'd9 is a 4-bit constant written in decimal.",
                {
                    type: "code",
                    text: "module decade (input clk, rst, en, output reg [3:0] count);\n    always @(posedge clk) begin\n        if (rst)           count <= 4'd0;\n        else if (en)       count <= (count == 4'd9) ? 4'd0 : count + 4'd1;\n    end\nendmodule"
                },
                {
                    type: "trace", id: "decade-trace", finish: { step: 1, of: 1 },
                    question: "The counter starts at 0. Give the count after each clock edge. The first row is done.",
                    columns: ["Edge", "rst", "en", "count"],
                    rowLabels: ["1", "2", "3", "4", "5", "6"],
                    rows: [
                        ["1", "1", "1", "0"],
                        ["2", "0", "1", { answer: "1" }],
                        ["3", "0", "1", { answer: "2" }],
                        ["4", "0", "0", { answer: "2" }],
                        ["5", "0", "1", { answer: "3" }],
                        ["6", "1", "1", { answer: "0" }]
                    ],
                    hint: "rst is checked first, then en.",
                    explanation: "Edge 4 has en = 0, so it holds at 2. Edge 6 resets it even though en is 1, because rst is checked first."
                },
                {
                    type: "fill", id: "wrap",
                    question: "The count is 9 and en is 1. What is the count after the next edge? (A number.)",
                    answers: ["0"],
                    hint: "It counts 0 to 9.",
                    explanation: "It wraps back to 0, so it counts 0 to 9, a decade. Starting from 8 with enable held high the values are 9, 0, 1."
                },
                {
                    type: "fill", id: "bits-needed",
                    question: "How many bits wide must a counter be to hold the values 0 to 9? (A number.)",
                    answers: ["4"],
                    hint: "2^3 = 8 is not enough.",
                    explanation: "2^3 = 8 is not enough for 10 values, and 2^4 = 16 is."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-counter", title: "Build and simulate a counter",
                    brief: "Write a counter of your own in Verilog, such as a counter that counts 0 to 5 for a die, or one that counts up and down on two enable inputs. Write out by hand the expected count for twelve clock edges that include a reset and a pause, then simulate it in a free tool (Icarus Verilog with GTKWave, or an online simulator) and compare the waveform. Finally, change one <= to = in a two-register chain and find out what changes.",
                    rules: [
                        "Write the module, with a synchronous reset and an enable",
                        "Write the expected count for twelve edges before you simulate",
                        "Compare the simulated waveform with your table, and explain any difference",
                        "Change one <= to = in a two-register chain and describe the difference in behaviour"
                    ],
                    lookFor: ["Does the simulated count match your hand trace on every edge?", "Can you point at the clock edge where the reset takes effect?"],
                    push: "Add a terminal-count output that pulses for one cycle when the counter wraps.",
                    reflect: {
                        question: "What was hardest to predict?",
                        options: [
                            { label: "Reset versus enable priority", next: "The order of the if branches decides priority. Write the priority you want in a comment beside it." },
                            { label: "When values change", next: "Registers update at the edge, so a change shows up one cycle later than the input. Mark the edges on your table." },
                            { label: "Blocking versus nonblocking", next: "Use <= in clocked blocks so all registers see the old values, as real flip-flops do." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Verilog describes hardware that works in parallel. assign makes combinational logic, and always @(posedge clk) makes flip-flops.",
        "Use nonblocking (<=) in clocked blocks, so every register reads the old values and they all change together.",
        "A counter is a register plus an incrementer with a reset and enable. A counter for 0 to 9 needs 4 bits."
    ],
    quiz: [
        {
            question: "Your two-register chain in simulation behaves as a single register. What is the likely cause?",
            choices: ["Blocking assignments in a clocked block", "A missing clock", "A wrong width"],
            answer: 0,
            explanation: "With =, the second line reads the new value of the first."
        },
        {
            question: "You need a value that follows its inputs with no storage. What do you write?",
            choices: ["assign", "always @(posedge clk)", "A reset"],
            answer: 0,
            explanation: "assign creates combinational logic."
        },
        {
            question: "Your counter's reset is ignored when enable is high. What should you check?",
            choices: ["That rst is tested before en", "The clock period", "The module name"],
            answer: 0,
            explanation: "The if order gives reset priority."
        },
        {
            question: "You need to count to 49. How many bits does the counter need?",
            choices: ["6", "5", "4"],
            answer: 0,
            explanation: "2^5 = 32 is too few, and 2^6 = 64 is enough."
        }
    ]
};
