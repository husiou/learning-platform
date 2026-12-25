// Unit 2, step 2 of Intro Electronics: registers and counters. The examples here are a two-bit
// counter and a four-bit shift register. The learner's own four-bit counter (with the reset
// polarity, enable and rollover they choose) is the Unit 2 project and is left to them.
export const registersAndCounters = {
    slug: "registers-and-counters",
    title: "Registers and counters",
    summary: "Registers, shift registers and counters, and how to trace them cycle by cycle.",
    minutes: 55,
    lesson: "/lessons/counter-bench.html",
    sections: [
        {
            heading: "From one bit to many",
            blocks: [
                {
                    type: "choice", id: "pretest-shift", pretest: true,
                    question: "Before we explain it: four flip-flops in a row share one clock, and the output of each feeds the input of the next. A 1 enters the first one. What do you predict it does over the next few clock ticks?",
                    choices: [
                        "It moves one place along the row on each tick",
                        "It appears in all four at once",
                        "It disappears after one tick"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Each flip-flop copies its input at the edge, and its input is the old value of the one before it. Does that copy to all four at once?",
                        "A flip-flop that copies a 1 passes it on at the next edge. Think about where it goes."
                    ],
                    explanation: "Each edge, every flip-flop takes the value of its neighbor, so the 1 steps along one place per tick. That is a shift register."
                },
                "One flip-flop stores one bit. To store a number you need several, all sharing the same clock. A group of flip-flops that load and hold a multi-bit value together is a register. A four-bit register holds a number from 0 to 15, an eight-bit register holds a byte, and the registers inside a processor hold the numbers it is working on.",
                "Each bit of a register has its own D input, so at a clock edge the register loads all of its bits at once. With an enable input, it only loads when enable is 1 and otherwise holds its value. With a reset, it can be forced to 0 (or to another start value). Reset normally has priority: if reset and enable are both 1 at the edge, the register is cleared.",
                {
                    type: "trace", id: "register-trace",
                    question: "Your turn. A 3-bit register starts at 0 (decimal). At each clock edge the inputs reset, enable and D are shown. Fill in the value after each edge. Reset wins over enable.",
                    columns: ["Edge", "reset", "enable", "D", "Value after"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5"],
                    rows: [
                        ["1", "1", "0", "5", { answer: "0" }],
                        ["2", "0", "1", "5", { answer: "5" }],
                        ["3", "0", "0", "2", { answer: "5" }],
                        ["4", "0", "1", "2", { answer: "2" }],
                        ["5", "1", "1", "7", { answer: "0" }]
                    ],
                    hint: "First check reset: if it is 1, the value becomes 0. Otherwise, if enable is 1 the value becomes D. If neither, the value stays what it was.",
                    explanation: "Edge 3 holds (enable is 0), so the value stays 5 although D is 2. Edge 5 has both reset and enable at 1 and the reset wins, so the value is 0 and not 7."
                },
                {
                    type: "choice", id: "reset-priority",
                    question: "A register has reset = 1, enable = 1 and D = 6 at a clock edge. What does it hold after the edge?",
                    choices: ["6", "0", "Whatever it held before"],
                    answer: 1,
                    feedback: [
                        "That would be the result with reset = 0. When both are on, reset normally wins.",
                        "",
                        "That would be a hold, which needs enable = 0 and reset = 0."
                    ],
                    explanation: "Reset has priority. The register clears to 0, even though enable and D asked it to load 6."
                }
            ]
        },
        {
            heading: "Shift registers",
            blocks: [
                "A shift register is a register where each flip-flop's D input comes from the output of the one before it. On every clock edge, every bit moves one place along, a new bit enters at one end and the bit at the other end falls off.",
                { type: "figure", diagram: "shift-register", caption: "A four-bit shift register. One shared clock: on each edge every bit moves one place to the right." },
                "Why is it not a mess, with every flip-flop changing at once? Because each flip-flop samples its input at the edge, and its input is the value its neighbor had before the edge. All the flip-flops look first and update afterwards. That only works because they are edge-triggered. Transparent latches would let the new value race straight through the whole row.",
                {
                    type: "trace", id: "shift-trace",
                    question: "Your turn. A four-bit shift register starts as 0000, with the left-most bit first. At each edge a new bit enters on the left and every other bit moves one place right. The input bit at each edge is shown. Fill in the register after each edge.",
                    columns: ["Edge", "Input bit", "Register after"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5"],
                    rows: [
                        ["1", "1", { answer: "1000" }],
                        ["2", "0", { answer: "0100" }],
                        ["3", "1", { answer: "1010" }],
                        ["4", "1", { answer: "1101" }],
                        ["5", "0", { answer: "0110" }]
                    ],
                    hint: "Put the new bit on the left, move the old bits one place right, and drop the right-most bit.",
                    explanation: "Each row is the previous row shifted right with the new bit in front. The right-most bit of the old value is lost each time."
                },
                "Shift registers do real jobs. They turn a stream of bits arriving one at a time (serial) into a whole word (parallel), and back again, which is how many communication links work. They delay a signal by a fixed number of clock ticks. And shifting right by one place divides an unsigned number by 2, dropping any fraction, as long as a 0 enters on the left: 1101 (13) shifted right is 0110 (6), because 13 / 2 is 6.5 with the .5 dropped.",
                {
                    type: "fill", id: "shift-delay",
                    question: "A signal passes through a chain of 5 flip-flops on one clock. How many clock ticks is the output delayed compared with the input?",
                    answers: ["5"],
                    hint: "Each flip-flop delays the signal by one edge.",
                    explanation: "Every flip-flop adds one tick of delay, so five flip-flops delay the signal by five ticks."
                }
            ]
        },
        {
            heading: "Counters",
            blocks: [
                "A counter is a register that, on each clock edge, loads its own value plus one. Its next-state logic is an incrementer (an adder that adds 1). An n-bit counter has 2^n states, so it counts 0, 1, 2, and so on up to 2^n - 1, and then wraps back to 0. That wrap-around is called rollover.",
                { type: "figure", diagram: "counter-timing", caption: "A two-bit counter. The count steps up after each rising edge: 1, 2, 3, then rolls over to 0." },
                {
                    type: "trace", id: "counter-trace",
                    question: "Your turn. A two-bit counter starts at 0. At each rising edge the reset and enable inputs are shown. Fill in the count after each edge.",
                    columns: ["Edge", "reset", "enable", "Count after"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5", "edge 6", "edge 7"],
                    rows: [
                        ["1", "1", "1", { answer: "0" }],
                        ["2", "0", "1", { answer: "1" }],
                        ["3", "0", "1", { answer: "2" }],
                        ["4", "0", "0", { answer: "2" }],
                        ["5", "0", "1", { answer: "3" }],
                        ["6", "0", "1", { answer: "0" }],
                        ["7", "0", "1", { answer: "1" }]
                    ],
                    hint: "Reset gives 0. Otherwise enable = 1 adds one (3 + 1 wraps to 0 in two bits) and enable = 0 holds.",
                    explanation: "Edge 4 holds because enable is 0. At edge 6 the count was 3, the largest two-bit value, so adding one rolls over to 0."
                },
                {
                    type: "fill", id: "counter-states",
                    question: "How many different states does a 3-bit counter have?",
                    answers: ["8"],
                    hint: "n bits make 2^n patterns.",
                    explanation: "2^3 = 8 states, counting from 0 to 7."
                },
                {
                    type: "fill", id: "counter-rollover",
                    question: "A 3-bit counter holds 7 and is enabled. What is the count after the next clock edge?",
                    answers: ["0"],
                    hint: "7 is the largest 3-bit value. Adding one needs a fourth bit, which does not exist.",
                    explanation: "7 + 1 = 8, which needs four bits. Only three are kept, so the counter rolls over to 0."
                }
            ]
        },
        {
            heading: "Counting with toggle flip-flops",
            blocks: [
                "There is a neat way to see why a counter's bits behave as they do. In binary counting, the ones bit flips on every count, the twos bit flips every second count, the fours bit every fourth, and so on. A bit flips exactly when all the bits below it are 1 (that is when the carry reaches it). With T flip-flops, which toggle when T = 1, you set T0 = 1, T1 = Q0, T2 = Q0 and Q1, and so on.",
                "A useful consequence: the lowest bit toggles on every edge, so it has half the clock frequency. The next bit has a quarter, the next an eighth. A counter is a frequency divider. A bit n places up has the clock frequency divided by 2^(n+1).",
                {
                    type: "fill", id: "divider",
                    question: "A counter is clocked at 8 MHz. What is the frequency of its second-lowest bit, Q1, in MHz?",
                    answers: ["2", "2mhz"],
                    hint: "Q0 is at half the clock. Q1 is at half of Q0.",
                    explanation: "Q0 = 4 MHz and Q1 = 2 MHz. Each bit up halves the frequency again."
                },
                {
                    type: "choice", id: "toggle-when",
                    question: "In a binary up-counter, when does bit 2 (the fours place) toggle?",
                    choices: [
                        "On every clock edge, like bit 0 does",
                        "When bits 0 and 1 are both 1, just before the edge",
                        "Whenever bit 3 is 1, just before the edge"
                    ],
                    answer: 1,
                    feedback: [
                        "That is bit 0, the ones place.",
                        "",
                        "Higher bits never affect lower ones. A bit toggles when everything below it is 1."
                    ],
                    explanation: "Counting 3 to 4 (011 to 100) flips bit 2 because bits 1 and 0 were both 1, so the carry reached it."
                }
            ]
        },
        {
            heading: "Reading a timing diagram",
            blocks: [
                "A timing diagram shows signals against time. To read a register or counter diagram without mistakes, work one edge at a time. First find the rising clock edges. At each edge, look at the inputs just before it (the flip-flop is looking at what they were then). Then the state changes just after the edge, and holds until the next one. Never read the inputs after the edge to explain the change at the edge.",
                "That one habit prevents most mistakes with sequential circuits: the new state is decided by the inputs and the old state, at the edge. If you write the table first (edge by edge: inputs, old state, new state), the waveform follows.",
                {
                    type: "choice", id: "read-edge",
                    question: "On a timing diagram, a counter's output changes slightly after a rising clock edge. Which input values explain that change?",
                    choices: [
                        "The values just before the edge",
                        "The values just after the edge",
                        "The values at the previous falling edge"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Those had not happened yet when the flip-flop sampled. The values after the edge decide the next change.",
                        "The flip-flop does not look at the falling edge at all."
                    ],
                    explanation: "A flip-flop samples its inputs at the rising edge, so the values just before it decide the new state."
                }
            ]
        },
        {
            heading: "What a counter specification must say",
            blocks: [
                "A counter is simple to describe and easy to get slightly wrong, because a vague description leaves choices open. A good specification states each one: how many bits, whether reset is active-high or active-low, whether reset is synchronous or asynchronous, whether enable exists and what it does when low, which way it counts, and what happens at the end of the range. The end of the range is the one people forget.",
                "There are two common answers at the end. A wrapping counter rolls over from its maximum to 0. A saturating counter stays at its maximum until reset. Neither is more correct; it depends on what the counter is for. What matters is that the specification says which.",
                {
                    type: "choice", id: "saturate",
                    question: "A counter that reaches its maximum value and then stays there until it is reset is called:",
                    choices: ["A wrapping counter", "A saturating counter", "A ripple counter"],
                    answer: 1,
                    feedback: [
                        "A wrapping counter goes back to 0 after its maximum.",
                        "",
                        "\"Ripple\" describes how the flip-flops are connected, not what happens at the end of the range."
                    ],
                    explanation: "Saturating means it sticks at the maximum. A wrapping counter rolls over to 0."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Off by one cycle",
                    text: "The new value appears after the edge, so a table row for \"edge 3\" shows the state after edge 3. A common slip is to write down the state from before the edge."
                },
                {
                    type: "note", title: "Letting enable change the count when it is 0",
                    text: "With enable = 0 the register or counter holds, even though a clock edge arrived. The edge still happens; it just changes nothing."
                },
                {
                    type: "note", title: "Forgetting which of reset and enable wins",
                    text: "Normally reset wins over enable. If a design says otherwise, that must be written down. Check the priority before you trace."
                },
                {
                    type: "note", title: "Thinking an n-bit counter counts to 2^n",
                    text: "It counts to 2^n - 1 and then wraps to 0. A 3-bit counter's largest value is 7, not 8."
                },
                {
                    type: "fill", id: "mistake-max",
                    question: "What is the largest value a 2-bit counter reaches before rolling over?",
                    answers: ["3"],
                    hint: "A 2-bit counter has 4 states, counted from 0.",
                    explanation: "It counts 0, 1, 2, 3 and then rolls over, so the largest value is 3."
                }
            ]
        }
    ],
    recap: [
        "A register is flip-flops sharing a clock, so a multi-bit value loads at once. Enable decides whether it loads, and reset (normally with priority) clears it.",
        "A shift register passes each bit to its neighbor on every edge. It converts serial to parallel, delays signals, and shifting an unsigned number right divides it by 2, dropping any fraction.",
        "An n-bit counter has 2^n states, counts up by one per edge and rolls over from 2^n - 1 to 0. Each higher bit toggles at half the frequency of the one below.",
        "Read a timing diagram edge by edge: inputs just before the edge plus the old state decide the new state.",
        "A counter specification must state reset polarity and type, enable behavior, direction and what happens at the end of the range."
    ],
    quiz: [
        {
            question: "A register has enable = 0 at a clock edge. What happens to its value?",
            choices: ["It loads D", "It holds", "It resets to 0"],
            answer: 1,
            explanation: "With enable low, the register keeps its value, even though a clock edge occurred."
        },
        {
            question: "A four-bit shift register holds 1010 and shifts right with a new input bit of 1. What does it hold?",
            choices: ["0101", "1101", "0100"],
            answer: 1,
            explanation: "The new bit enters on the left and the right-most bit is lost: 1 then 101 gives 1101."
        },
        {
            question: "A 3-bit counter holds 5 and is enabled. What does it hold after two clock edges?",
            choices: ["7", "0", "6"],
            answer: 0,
            explanation: "5 to 6 to 7."
        },
        {
            question: "A 2-bit counter holds 3 and is enabled. What does it hold after the next edge?",
            choices: ["4", "0", "3"],
            answer: 1,
            explanation: "3 is the largest two-bit value, so adding one rolls over to 0."
        },
        {
            question: "A 4-bit counter is clocked at 16 MHz. What is the frequency of its highest bit, Q3?",
            choices: ["8 MHz", "2 MHz", "1 MHz"],
            answer: 2,
            explanation: "Q0 = 8, Q1 = 4, Q2 = 2, Q3 = 1 MHz."
        },
        {
            question: "How many clock ticks does it take a signal to pass through a chain of 8 flip-flops?",
            choices: ["1", "8", "16"],
            answer: 1,
            explanation: "One tick per flip-flop."
        },
        {
            question: "In a timing diagram, which input values explain a state change at a rising clock edge?",
            choices: ["The values just before the edge", "The values just after the edge", "The values halfway between two edges"],
            answer: 0,
            explanation: "A flip-flop samples at the edge, so what the inputs were just before it decides the new state."
        },
        {
            question: "A register has reset = 1 and enable = 1 and D = 5. What does it hold after the edge?",
            choices: ["5", "0", "It depends on the previous value"],
            answer: 1,
            explanation: "Reset has priority, so the register clears to 0."
        },
        {
            question: "Which is a wrap-around counter?",
            choices: [
                "One that goes from its maximum back to 0",
                "One that stays at its maximum until reset",
                "One that counts down only"
            ],
            answer: 0,
            explanation: "Rolling over to 0 after the maximum is wrapping. Staying at the maximum is saturating."
        }
    ]
};
