// Unit 7, step 4 of Intro Electronics: reading and writing small synthesizable Verilog. Worked examples are a shift
// chain, a decade counter and an edge detector; the learner's own counter, FSM and ALU are for the unit project.
export const verilogRtlBasics = {
    unit: 7,
    order: 4,
    slug: "verilog-rtl-basics",
    title: "Verilog RTL basics",
    summary: "Describing hardware, not a program: combinational and clocked blocks, blocking versus nonblocking assignment, and common traps.",
    minutes: 70,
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
            heading: "Widths, concatenation and carry",
            blocks: [
                "Every Verilog signal has a width, and the width of a result is a design decision. Adding two 4-bit numbers into a 4-bit result keeps only the low 4 bits, so 9 + 9 gives 18 - 16 = 2, and the carry is silently lost. To keep it, make the result one bit wider. The concatenation operator { } glues signals together, leftmost first: {carry, sum} = a + b puts the extra bit on the top of a 5-bit result. The same operator builds values, for example {4'b1010, 4'b0011} is the 8-bit number 10100011.",
                {
                    type: "code",
                    text: "wire [3:0] a, b;\nwire [3:0] sum;\nwire       carry;\nassign {carry, sum} = a + b;     // 5-bit result split into carry and sum\nwire [7:0] packed = {a, b};      // a in the top 4 bits, b in the bottom 4"
                },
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
                    hint: "18 needs 5 bits (10010), so a 4-bit sum keeps 0010. 10100011 in binary is 128 + 32 + 2 + 1.",
                    explanation: "In 4 bits, 18 wraps to 18 - 16 = 2. In 5 bits it is 10010, so the carry is 1 and the sum is 0010. And {1010, 0011} is 10100011, which is 163 (0xA3)."
                },
                {
                    type: "fill", id: "clock-divider-bits",
                    question: "A counter must count from 0 to 49,999,999 to turn a 50 MHz clock into a once-per-second tick. How many bits wide must it be? (A whole number.)",
                    answers: ["26"],
                    hint: "2^25 = 33,554,432 is too small, and 2^26 = 67,108,864 is large enough.",
                    explanation: "26 bits. A counter of N bits holds 0 to 2^N - 1, so 25 bits stops at 33,554,431, short of 49,999,999."
                }
            ]
        },
        {
            heading: "A shift register",
            blocks: [
                "A shift register is a row of flip-flops where each passes its value to the next on every clock edge. It turns a stream of bits arriving one per clock into a parallel number, which is how serial data from a UART or SPI line becomes a byte. In Verilog the whole thing is one line, using concatenation: the new register is the old one without its top bit, with the input appended at the bottom.",
                {
                    type: "code",
                    text: "reg [3:0] sr;\nalways @(posedge clk) sr <= {sr[2:0], d};   // shift left, d enters at bit 0"
                },
                {
                    type: "trace", id: "shift-trace",
                    question: "The register starts at 0000. The input d is 1, 0, 1, 1 on four successive clock edges. Give sr in binary after each edge.",
                    columns: ["Edge", "d", "sr (binary)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", "1", { answer: "0001" }],
                        ["2", "0", { answer: "0010" }],
                        ["3", "1", { answer: "0101" }],
                        ["4", "1", { answer: "1011" }]
                    ],
                    hint: "Each edge: drop the top bit, shift the rest up, and put d at the bottom. Start 0000.",
                    explanation: "After four edges the first bit received (1) has moved to the top, so sr is 1011, the bits in the order they arrived. That is 11 in decimal."
                },
                {
                    type: "choice", id: "shift-nonblocking",
                    question: "The shift register uses <= . What would go wrong if each stage used blocking assignments (=) in sequence?",
                    choices: [
                        "The new value would race through every stage in one clock edge instead of moving one stage",
                        "It would not compile, since = is only for wires",
                        "It would shift in the opposite direction"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It compiles. Blocking assignment is legal in a clocked block, it just describes the wrong hardware.",
                        "The direction is set by how the bits are arranged, not by the operator."
                    ],
                    explanation: "A blocking assignment updates at once, so the next line sees the new value, and the input would reach the last stage in a single edge. Nonblocking reads all the old values first."
                }
            ]
        },
        {
            heading: "A state machine in Verilog",
            blocks: [
                "A finite state machine, from Unit 3, maps neatly onto Verilog: a register holds the state, a case statement lists what each state does next, and the output is a function of the state. This one watches a stream of bits and raises out once it has seen two 1s in a row. The localparam lines give names to the state numbers, and default sends any unused pattern back to the start, which makes the unused fourth value of the 2-bit register safe.",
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
                    hint: "From S0 a 1 goes to S1. From S1 a 1 goes to S2, and a 0 goes back to S0. From S2 a 1 stays in S2, and a 0 returns to S0.",
                    explanation: "out is high exactly when the state is S2, that is, after two or more 1s in a row. The 0 on edge 4 resets the count, so two more 1s are needed to get back to S2."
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
                        "It is not required by the language. It is good practice, and avoids unintended latches and stuck states.",
                        "Only the branch that matches the current state runs. Default covers the values with no branch of their own."
                    ],
                    explanation: "Two bits give four values but only three are used. A glitch or a bad power-up state could land in the fourth, and default sends the machine back to a known state."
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
        "An edge detector is a register plus pulse = d & ~prev. A combinational block with a missing branch builds a latch.",
        "Widths are design decisions: a 4-bit sum drops the carry, so use {carry, sum} = a + b. A counter that reaches N needs ceil(log2(N + 1)) bits.",
        "A shift register is sr <= {sr[2:0], d}. Nonblocking assignment makes each bit move one stage per clock.",
        "An FSM is a state register plus a case statement for the next state and an output from the state. List every state, and add a default so unused patterns recover."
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
