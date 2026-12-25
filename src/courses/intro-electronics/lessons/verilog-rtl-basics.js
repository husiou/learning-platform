// Unit 7, step 4 of Intro Electronics: reading and writing small synthesizable Verilog. Worked examples are a shift
// chain, a decade counter and an edge detector; the learner's own counter, FSM and ALU are for the unit project.
export const verilogRtlBasics = {
    unit: 7,
    order: 4,
    slug: "verilog-rtl-basics",
    title: "Verilog RTL basics",
    summary: "Describing hardware, not a program: combinational and clocked blocks, blocking versus nonblocking assignment, and common traps.",
    minutes: 55,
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
                "Verilog describes hardware at the register-transfer level (RTL): which registers hold values, and what logic computes their next values. A module has inputs and outputs. Inside, two kinds of behaviour matter. Combinational logic has no memory: its output depends only on its inputs right now. Sequential logic has registers that capture new values only at a clock edge.",
                {
                    type: "code",
                    text: "module mux2 (input a, b, sel, output y);   // combinational\n    assign y = sel ? a : b;\nendmodule\n\nmodule chain (input clk, d, output reg q1, q2);   // sequential\n    always @(posedge clk) begin\n        q1 <= d;\n        q2 <= q1;\n    end\nendmodule"
                },
                "How to read the code above. A module is one block of hardware, like a chip: the names in the brackets after its name are its pins. Words like input and output say which way a signal goes, and output reg means an output that is stored in a register. Text after // is a comment. assign y = sel ? a : b; keeps y permanently wired to the answer of a choice: if sel is 1 then a, otherwise b. The line always @(posedge clk) begin ... end means \"every time clk rises from 0 to 1, do what is inside\". Here posedge is short for positive edge, which is the rising edge from the flip-flops lesson.",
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
                    hint: "q1 takes d. q2 takes the OLD q1, from before this edge.",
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
                    hint: "q1 = d runs first, so q2 = q1 just copies d.",
                    explanation: "q2 equals d on every edge, so the second flip-flop does nothing useful. The two coding styles describe different hardware."
                },
                {
                    type: "choice", id: "which-op",
                    question: "You are writing a clocked always @(posedge clk) block for a register. Which assignment should you normally use?",
                    choices: ["Nonblocking (<=)", "Blocking (=)", "Either, they are identical"],
                    answer: 0,
                    feedback: [
                        "",
                        "Blocking assignments in clocked code can make a chain of registers collapse or depend on statement order.",
                        "As the trace above showed, they give different results."
                    ],
                    explanation: "Nonblocking assignments model real flip-flops, which all sample their inputs at the same instant."
                }
            ]
        },
        {
            heading: "A decade counter",
            blocks: [
                "A counter is a register plus an incrementer. This one counts from 0 to 9 and wraps, with a synchronous reset (checked at the clock edge) and an enable.",
                {
                    type: "code",
                    text: "module decade (input clk, rst, en, output reg [3:0] count);\n    always @(posedge clk) begin\n        if (rst)           count <= 4'd0;\n        else if (en)       count <= (count == 4'd9) ? 4'd0 : count + 4'd1;\n    end\nendmodule"
                },
                "Two new pieces of notation here. [3:0] means a bundle of 4 wires, numbered 3 down to 0, so count is a 4-bit number. A number written 4'd9 is a constant with its width in front: 4 bits wide, written in decimal (d), with value 9. Writing 4'd0 instead of a plain 0 keeps every value the same width as count. Also note that == tests whether two values are equal, while a single = is an assignment.",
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
                    hint: "Reset wins. Without enable, the count holds.",
                    explanation: "Edge 4 has en = 0, so it holds at 2. Edge 6 resets it even though en is 1, because rst is checked first."
                },
                {
                    type: "fill", id: "wrap",
                    question: "The count is 9 and en is 1. What is the count after the next edge? (A number.)",
                    answers: ["0"],
                    hint: "The code wraps at 9.",
                    explanation: "It wraps back to 0, so it counts 0 to 9, a decade. Starting from 8 with enable held high the values are 9, 0, 1."
                },
                {
                    type: "fill", id: "bits-needed",
                    question: "How many bits wide must a counter be to hold the values 0 to 9? (A number.)",
                    answers: ["4"],
                    hint: "3 bits reach only 7, 4 bits reach 15.",
                    explanation: "2^3 = 8 is not enough for 10 values, and 2^4 = 16 is."
                }
            ]
        },
        {
            heading: "Combinational and edge logic",
            blocks: [
                "An edge detector produces a one-cycle pulse when an input goes from 0 to 1. It uses both kinds of logic: a register remembers the previous value, and a combinational expression compares the current input with it.",
                {
                    type: "code",
                    text: "module rise (input clk, d, output pulse);\n    reg prev;\n    always @(posedge clk) prev <= d;\n    assign pulse = d & ~prev;\nendmodule"
                },
                "In the last line, & is AND and ~ is NOT, the same gates as in Unit 1. So pulse is 1 only when d is 1 now and prev, the value one clock earlier, was 0: exactly a rise. The line reg prev; declares a one-bit register that the always block fills in.",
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
                    hint: "pulse = d AND NOT prev. prev holds last cycle's d.",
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
                        "The block is kept, with extra storage."
                    ],
                    explanation: "Combinational blocks must assign every output on every path, usually with a final else or a default value at the top."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking in lines of code",
                    text: "Verilog describes circuits that all exist at once. Order inside a clocked block does not matter with nonblocking assignments."
                },
                {
                    type: "note", title: "Blocking assignments in clocked blocks",
                    text: "They can collapse a register chain or make behaviour depend on statement order. Use <= for registers."
                },
                {
                    type: "note", title: "Incomplete if or case in combinational logic",
                    text: "A missing branch builds a latch. Give every output a value on every path."
                },
                {
                    type: "note", title: "Forgetting reset",
                    text: "A register with no reset starts as unknown (x) in simulation. Reset it before you trust any output."
                }
            ]
        }
    ],
    recap: [
        "Verilog describes hardware that all exists at once. assign and always @(*) describe combinational logic. always @(posedge clk) describes flip-flops.",
        "Use nonblocking (<=) in clocked blocks: all right sides are read first, so a two-flop chain delays by two edges. Blocking (=) would collapse it to one.",
        "A decade counter is a register with a wrap at 9. Reset is checked first and enable holds the count.",
        "An edge detector is a register plus pulse = d & ~prev. A combinational block with a missing branch builds a latch."
    ],
    quiz: [
        {
            question: "What does always @(posedge clk) create?",
            choices: ["Flip-flops", "Only wires", "A delay"],
            answer: 0,
            explanation: "Registers that update at the clock edge."
        },
        {
            question: "Which assignment should a clocked block normally use?",
            choices: ["<=", "=", "=="],
            answer: 0,
            explanation: "Nonblocking."
        },
        {
            question: "With nonblocking assignments, how many edges delay does the two-flop chain give?",
            choices: ["Two", "One", "Zero"],
            answer: 0,
            explanation: "q2 is d delayed twice."
        },
        {
            question: "With blocking assignments, q2 equals what after one edge?",
            choices: ["d", "The old q1", "0"],
            answer: 0,
            explanation: "q1 = d runs first, then q2 copies it."
        },
        {
            question: "In the trace, what is q2 after edge 4 (nonblocking)?",
            choices: ["1", "0", "x"],
            answer: 0,
            explanation: "It takes the old q1 from edge 3, which was 1."
        },
        {
            question: "How many bits does a 0 to 9 counter need?",
            choices: ["4", "3", "10"],
            answer: 0,
            explanation: "2^4 = 16 covers it."
        },
        {
            question: "What is the decade counter after 9 with enable high?",
            choices: ["0", "10", "9"],
            answer: 0,
            explanation: "It wraps."
        },
        {
            question: "In the edge detector, in which cycles does pulse go high for d = 0,0,1,1,1,0,1?",
            choices: ["3 and 7", "3, 4 and 5", "Only 7"],
            answer: 0,
            explanation: "Only where d rises."
        },
        {
            question: "What does a missing else in a combinational block build?",
            choices: ["A latch", "A wire", "A faster gate"],
            answer: 0,
            explanation: "The output must hold its old value."
        }
    ]
};
