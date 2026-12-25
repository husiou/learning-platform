// Unit 2, step 1 of Intro Electronics: storage and clocking. Teaches the ideas with new examples;
// the learner's own Unit 2 designs (a four-bit counter and a state machine) are left to them.
export const latchesAndFlipFlops = {
    slug: "latches-and-flip-flops",
    title: "Latches and flip-flops",
    summary: "How a circuit stores a bit: SR and D latches, the edge-triggered flip-flop, and the T and JK variants.",
    minutes: 55,
    lesson: "/lessons/latch-lab.html",
    sections: [
        {
            heading: "Circuits that remember",
            blocks: [
                {
                    type: "choice", id: "pretest-switch", pretest: true,
                    question: "Before we explain it: a light switch and a doorbell button. Which one remembers what you last did to it?",
                    choices: ["The light switch", "The doorbell button", "Both"],
                    answer: 0,
                    feedback: [
                        "",
                        "The doorbell only works while you hold it. Let go and it forgets. Think about which one stays put.",
                        "One of them forgets as soon as you let go."
                    ],
                    explanation: "The switch stays where you left it: it stores one bit of information. The button only reports what you are doing right now."
                },
                "Everything in Unit 1 was combinational: the outputs depend only on the inputs right now. An adder has no idea what it added a moment ago. But a computer has to remember things: a number it is working on, which instruction comes next, what a key press was. For that we need circuits with state.",
                "State is information a circuit holds on to. A sequential circuit's output depends on its inputs and on its stored state, so the same inputs can give different outputs at different times. The basic building block that holds one bit of state is the subject of this lesson.",
                "The trick is feedback. In a combinational circuit, signals only flow forward from inputs to outputs. If you wire an output back around into an input, the circuit can settle into a stable condition and stay in it after the input that put it there is gone. That is memory.",
                {
                    type: "choice", id: "combinational-or-not",
                    question: "A circuit's output is 1 now, and its inputs are the same as they were a second ago, when its output was 0. What does that tell you?",
                    choices: [
                        "It must be broken, since the same inputs gave a different output",
                        "It is sequential: its output depends on stored state as well as its inputs",
                        "It is combinational, and the inputs must have changed in between"
                    ],
                    answer: 1,
                    feedback: [
                        "It is not broken. A circuit with memory is allowed to behave this way.",
                        "",
                        "The question says the inputs are the same. A combinational circuit has to give the same output for the same inputs."
                    ],
                    explanation: "Same inputs, different outputs means something else is different: the stored state. That is exactly what makes a circuit sequential."
                }
            ]
        },
        {
            heading: "The SR latch",
            blocks: [
                "The simplest memory element is the SR latch: two NOR gates, with the output of each wired into an input of the other. It has two inputs, S (set) and R (reset), and two outputs, Q and Q' (read it as \"not Q\"), which are normally opposites.",
                { type: "figure", diagram: "sr-latch", caption: "An SR latch: two NOR gates in a loop. Q = NOR(R, Q') and Q' = NOR(S, Q)." },
                {
                    type: "code",
                    text: "S R | Q after      what it does\n0 0 | unchanged    HOLD: remembers\n1 0 | 1            SET\n0 1 | 0            RESET\n1 1 | not allowed  (both outputs become 0)"
                },
                "Set S to 1 and Q becomes 1. Take S back to 0 and Q stays 1. That second step is the whole point: with S = R = 0 the loop holds whatever it had. The latch remembers which of S or R was last pressed.",
                {
                    type: "trace", id: "sr-trace",
                    question: "Your turn. The latch starts with Q = 0. For each step, the inputs S and R are shown. Fill in Q after that step.",
                    columns: ["Step", "S", "R", "Q after"],
                    rowLabels: ["step 1", "step 2", "step 3", "step 4", "step 5"],
                    rows: [
                        ["1", "1", "0", { answer: "1" }],
                        ["2", "0", "0", { answer: "1" }],
                        ["3", "0", "1", { answer: "0" }],
                        ["4", "0", "0", { answer: "0" }],
                        ["5", "1", "0", { answer: "1" }]
                    ],
                    hint: "S = 1 sets Q to 1. R = 1 resets it to 0. When both are 0 the latch holds whatever Q was in the previous step.",
                    explanation: "Steps 2 and 4 are the holds: the inputs are both 0, and Q keeps the value that the previous step left. The same inputs (0, 0) gave Q = 1 once and Q = 0 another time. That is memory."
                },
                "What about S = R = 1? Both NOR gates see a 1, so both outputs are forced to 0, and Q and Q' are no longer opposites. That is already bad, but the real trouble comes when you release them. If S and R return to 0 at exactly the same moment, both gates try to switch to 1 at once, which pushes each other back to 0, and the latch can oscillate or land in an unpredictable state. For that reason, S = R = 1 is not allowed.",
                {
                    type: "choice", id: "sr-forbidden",
                    question: "Why is S = R = 1 not allowed on a NOR SR latch?",
                    choices: [
                        "It makes Q and Q' both 0, and releasing both inputs together leaves the final state unpredictable",
                        "It overheats the gates",
                        "It sets Q to 1 and resets it to 0 at the same time, which is a short circuit"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Heat is not the issue. It is a logic problem, not a power problem.",
                        "There is no short circuit. The outputs are both 0: the gates are in a well-defined but useless state, and the trouble starts when you release them."
                    ],
                    explanation: "With S = R = 1, both outputs are 0, so Q and Q' stop being opposites. Releasing both inputs together makes the gates race, and no one can say which way it will land."
                },
                {
                    type: "fill", id: "sr-hold",
                    question: "A latch has Q = 1. Then S = 0 and R = 0. What is Q now?",
                    answers: ["1"],
                    hint: "With both inputs at 0 the latch is in HOLD.",
                    explanation: "Hold keeps the old value, so Q stays 1."
                }
            ]
        },
        {
            heading: "The gated D latch",
            blocks: [
                "The SR latch has an awkward interface: two inputs, one of which must never overlap the other. The D latch fixes that. It has one data input D and an enable input E. When E is 1, Q follows D. When E is 0, Q holds. There is no forbidden combination.",
                "Inside, D drives S and its inverse drives R, and the enable gates both, so S and R can never both be 1. The behavior: E = 1 means \"transparent\" (D passes through), and E = 0 means \"opaque\" (the value is locked in).",
                {
                    type: "choice", id: "dlatch-transparent",
                    question: "A D latch has E = 1 for a long time, and during that time D goes 0, 1, 0. What does Q do?",
                    choices: [
                        "It holds the first value of D",
                        "It follows D: 0, 1, 0",
                        "It changes only when E changes"
                    ],
                    answer: 1,
                    feedback: [
                        "Holding happens when E is 0. While E is 1 the latch is open.",
                        "",
                        "That describes the opaque case. While E = 1 the latch is transparent."
                    ],
                    explanation: "While E is 1 the latch is transparent, so Q follows every change of D. It only holds when E falls back to 0."
                },
                "That transparency causes trouble. A computer needs a way to make all its parts move in step, and the tool for that is the clock: a signal that swings between 0 and 1 again and again at a steady rate, like a metronome. Each swing is one tick, and parts of the circuit are told to act on the ticks. If the output of one latch feeds the input of the next and they are all enabled by the same clock at once, a new value can race through several of them in one clock pulse (the time the clock stays at 1). We want a circuit that takes exactly one sample per clock tick, no matter how long the clock stays high.",
                {
                    type: "fill", id: "dlatch-hold",
                    question: "A D latch holds Q = 0. Then E = 0 and D changes to 1. What is Q?",
                    answers: ["0"],
                    hint: "E = 0 means opaque: the latch ignores D.",
                    explanation: "With E = 0 the latch holds, so Q stays 0 whatever D does."
                }
            ]
        },
        {
            heading: "The edge-triggered flip-flop",
            blocks: [
                {
                    type: "choice", id: "pretest-edge", pretest: true,
                    question: "Before we explain it: a flip-flop is told when to look at its input by a clock. Would you design it to look at D the whole time the clock is high, or at one instant?",
                    choices: ["The whole time the clock is high", "At one instant: the moment the clock rises"],
                    answer: 1,
                    feedback: [
                        "That is a latch, and it lets changes race through. Think about why we want exactly one sample per tick.",
                        ""
                    ],
                    explanation: "One instant. Taking a single sample per clock tick is what makes a whole chain of flip-flops move in step."
                },
                "A flip-flop looks at its D input at one instant only: the moment the clock rises from 0 to 1 (the rising edge). It copies D to Q at that instant, and then ignores D until the next rising edge. Between edges Q holds, however D wobbles.",
                { type: "figure", diagram: "dff-timing", caption: "A rising-edge D flip-flop. At each edge, Q takes whatever D is at that moment, then holds. The dip in D between edges changes nothing." },
                "You can build one from two D latches back to back, with opposite enables: the master is open while the clock is low and the slave is open while it is high. When the clock rises the master closes (locking in D) just as the slave opens (passing the locked value to Q). At no moment are both open, so nothing can race through.",
                { type: "figure", diagram: "latch-vs-ff", caption: "Same clock and same D. The latch follows D whenever the clock is high; the flip-flop changes only at the rising edges." },
                {
                    type: "fill", id: "ff-hold",
                    question: "A rising-edge D flip-flop has D = 1 at the edge, so Q = 1. Later, before the next edge, D falls to 0. What is Q just before the next edge?",
                    answers: ["1"],
                    hint: "A flip-flop only looks at D at the edge. What happens to Q between edges?",
                    explanation: "Q holds the value it captured at the edge, which was 1. The change in D is ignored until the next edge."
                },
                {
                    type: "choice", id: "latch-or-ff",
                    question: "A circuit's output can only change at the instant the clock goes from 0 to 1. Which is it?",
                    choices: ["A gated D latch with its enable held high", "An edge-triggered D flip-flop", "An SR latch with both inputs at 0"],
                    answer: 1,
                    feedback: [
                        "A D latch changes any time the enable is 1, not at a single instant.",
                        "",
                        "An SR latch changes whenever S or R changes. It has no clock at all."
                    ],
                    explanation: "Changing only at the clock edge is the defining property of an edge-triggered flip-flop."
                },
                {
                    type: "trace", id: "dff-trace",
                    question: "Your turn. A rising-edge D flip-flop starts with Q = 0. The value of D at each rising edge is shown. Fill in Q after each edge.",
                    columns: ["Edge", "D at the edge", "Q after the edge"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5"],
                    rows: [
                        ["1", "1", { answer: "1" }],
                        ["2", "1", { answer: "1" }],
                        ["3", "0", { answer: "0" }],
                        ["4", "1", { answer: "1" }],
                        ["5", "0", { answer: "0" }]
                    ],
                    hint: "After each edge, Q simply equals the D that was shown for that edge. The previous Q does not matter for a D flip-flop.",
                    explanation: "A D flip-flop delays its input by one clock tick: after each edge Q equals the D it saw. That is why it is also called a delay flip-flop."
                }
            ]
        },
        {
            heading: "T and JK flip-flops",
            blocks: [
                "The D flip-flop is the one most designs use, but you should know its cousins, because they show up in textbooks and old chips. Each is described by a characteristic table: what Q becomes at the next clock edge, given the inputs and the current Q (written Q).",
                {
                    type: "code",
                    text: "D flip-flop :  Q next = D\nT flip-flop :  Q next = Q XOR T      (T = 1 toggles, T = 0 holds)\nJK flip-flop:  J K | Q next\n               0 0 | Q          hold\n               0 1 | 0          reset\n               1 0 | 1          set\n               1 1 | Q'         toggle\nSR flip-flop:  S R | Q next     (S = R = 1 not allowed)\n               0 0 | Q\n               1 0 | 1\n               0 1 | 0"
                },
                "A JK flip-flop is an SR flip-flop with the forbidden case fixed: J = K = 1 toggles instead of failing. A T flip-flop is a JK with J and K tied together. A D flip-flop is a JK with K = J'. They can all be built from each other, so which one you use is a matter of convenience.",
                {
                    type: "fill", id: "t-toggle",
                    question: "A T flip-flop has Q = 1 and T = 1 at a clock edge. What is Q after the edge?",
                    answers: ["0"],
                    hint: "T = 1 means toggle: flip the stored value.",
                    explanation: "Toggling flips Q from 1 to 0."
                },
                {
                    type: "trace", id: "jk-trace",
                    question: "Your turn. A JK flip-flop starts with Q = 0. For each clock edge the inputs J and K are shown. Fill in Q after each edge.",
                    columns: ["Edge", "J", "K", "Q after"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5"],
                    rows: [
                        ["1", "1", "0", { answer: "1" }],
                        ["2", "0", "0", { answer: "1" }],
                        ["3", "1", "1", { answer: "0" }],
                        ["4", "1", "1", { answer: "1" }],
                        ["5", "0", "1", { answer: "0" }]
                    ],
                    hint: "Use the table: 00 holds, 01 resets, 10 sets and 11 toggles. Toggle means flip the Q from the previous row.",
                    explanation: "Set (1), hold (1), toggle (0), toggle (1), reset (0). The two toggles in a row show what J = K = 1 does: Q alternates every edge."
                },
                {
                    type: "choice", id: "jk-11",
                    question: "What does a JK flip-flop do when J = 1 and K = 1 at a clock edge?",
                    choices: ["It is not allowed", "It toggles Q", "It sets Q to 1"],
                    answer: 1,
                    feedback: [
                        "That is the SR flip-flop. The JK flip-flop gives the forbidden case a useful meaning.",
                        "",
                        "Setting is J = 1, K = 0. With both at 1 the value flips."
                    ],
                    explanation: "J = K = 1 toggles Q. That is the only difference between JK and SR."
                }
            ]
        },
        {
            heading: "Enable and reset",
            blocks: [
                "Real registers need two more controls. Enable says \"only load a new value this cycle if I tell you to\": when enable is 0 the flip-flop keeps its old value, even at a clock edge. You can build it by putting a mux in front of D that chooses between the new data and Q itself.",
                "Reset forces the stored value to a known starting point, usually 0. It comes in two kinds. A synchronous reset acts only at a clock edge: set reset to 1 and the next edge loads 0. An asynchronous reset acts immediately, without waiting for any clock edge. Many designs write the signal as reset_n, with the n meaning active-low: it resets when the signal is 0, not 1. Always check which polarity you are using.",
                {
                    type: "choice", id: "enable-hold",
                    question: "A register has enable = 0 at a rising clock edge, and D = 1 while Q = 0. What is Q afterwards?",
                    choices: ["1, because D = 1", "0, because enable = 0 means hold", "It is undefined, because the clock edge was ignored"],
                    answer: 1,
                    feedback: [
                        "That would happen if enable were 1. Enable decides whether the new value is loaded.",
                        "",
                        "It is perfectly defined. Enable = 0 is a hold."
                    ],
                    explanation: "With enable = 0 the flip-flop reloads its own Q, so it keeps its value despite the clock edge."
                },
                {
                    type: "choice", id: "sync-async",
                    question: "A synchronous reset is asserted halfway between two clock edges. When does Q become 0?",
                    choices: ["Immediately", "At the next clock edge", "Never, a reset needs two edges"],
                    answer: 1,
                    feedback: [
                        "That describes an asynchronous reset. A synchronous reset waits for the clock.",
                        "",
                        "One edge is enough. A synchronous reset takes effect at the first edge where it is asserted."
                    ],
                    explanation: "Synchronous means acting on the clock: the reset is only looked at at the clock edge."
                },
                {
                    type: "fill", id: "active-low",
                    question: "A design has a reset_n input (active-low). The pin is held at 0. Is the circuit being reset? Answer yes or no.",
                    answers: ["yes", "y"],
                    hint: "Active-low means the reset is active when the signal is low.",
                    explanation: "Yes. With an active-low reset, 0 means reset and 1 means normal operation."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking a flip-flop's Q follows D",
                    text: "Q only copies D at the clock edge. Between edges D can do anything and Q does not care. A latch follows D, and a flip-flop does not."
                },
                {
                    type: "note", title: "Mixing up latches and flip-flops",
                    text: "A latch is level-sensitive: it reacts for as long as its enable is 1. A flip-flop is edge-triggered: it reacts at one instant. People often say \"flip-flop\" for both, but the difference is the reason flip-flops are used for registers."
                },
                {
                    type: "note", title: "Reading the wrong edge or the wrong polarity",
                    text: "Check whether a flip-flop triggers on the rising or the falling edge, and whether its reset and enable are active-high or active-low. A circuit can look right and behave backwards because of one inverted signal."
                },
                {
                    type: "note", title: "Using S = R = 1 on an SR latch",
                    text: "It looks like a harmless input, but it makes the next state unpredictable when released. Design so it can never happen, or use a D latch or a JK flip-flop."
                },
                {
                    type: "fill", id: "mistake-follow",
                    question: "In an edge-triggered D flip-flop, does Q follow D continuously? Answer yes or no.",
                    answers: ["no", "n"],
                    hint: "When does a flip-flop look at D?",
                    explanation: "No. Q copies D only at the clock edge, and holds in between."
                }
            ]
        }
    ],
    recap: [
        "A sequential circuit has state, so the same inputs can give different outputs. Feedback is what lets a circuit hold a bit.",
        "An SR latch holds when S = R = 0, sets with S = 1 and resets with R = 1. S = R = 1 is not allowed.",
        "A D latch is transparent while enabled and holds otherwise. A flip-flop copies D only at the clock edge, then holds.",
        "T toggles when T = 1 (Q next = Q XOR T). JK holds, resets, sets or toggles. D delays its input by one tick.",
        "Enable decides whether a register loads this cycle. A synchronous reset acts at the clock edge, an asynchronous reset acts at once, and active-low means reset when the signal is 0."
    ],
    quiz: [
        {
            question: "An SR latch has S = 0 and R = 0. What does it do?",
            choices: ["Sets Q to 1", "Resets Q to 0", "Holds its value"],
            answer: 2,
            explanation: "With both inputs inactive the loop keeps the stored value. That is the memory."
        },
        {
            question: "An SR latch holds Q = 0. S goes to 1 and then back to 0, with R = 0 throughout. What is Q at the end?",
            choices: ["0", "1", "It is undefined"],
            answer: 1,
            explanation: "S = 1 sets Q to 1. When S returns to 0 the latch holds, so Q stays 1."
        },
        {
            question: "What is the difference between a latch and a flip-flop?",
            choices: [
                "A latch reacts for as long as its enable is high; a flip-flop reacts only at a clock edge",
                "A latch has two outputs, Q and its inverse, and a flip-flop has just one",
                "There is no real difference, just two names for one circuit"
            ],
            answer: 0,
            explanation: "Level-sensitive versus edge-triggered is the difference, and it matters for how reliably chains of them work."
        },
        {
            question: "A rising-edge D flip-flop has Q = 0. D is 1 for a while, and the clock rises. What is Q right after the edge?",
            choices: ["0", "1", "It depends on the previous Q"],
            answer: 1,
            explanation: "A D flip-flop copies D at the edge, whatever Q was before."
        },
        {
            question: "A T flip-flop has Q = 0 and T = 1 at two clock edges in a row. What is Q after the second edge?",
            choices: ["0", "1", "It is not defined"],
            answer: 0,
            explanation: "The first edge toggles 0 to 1, and the second toggles 1 back to 0."
        },
        {
            question: "Which JK input pair resets the flip-flop (Q becomes 0)?",
            choices: ["J = 1, K = 0", "J = 0, K = 1", "J = 1, K = 1"],
            answer: 1,
            explanation: "K is the reset input. J = 1, K = 0 sets, and J = K = 1 toggles."
        },
        {
            question: "Why is S = R = 1 avoided on a NOR SR latch?",
            choices: [
                "Both outputs go to 0, and releasing both inputs together makes the result unpredictable",
                "It uses far too much power and overheats the gates",
                "It erases the stored value so it can never be set again"
            ],
            answer: 0,
            explanation: "The race when S and R are released together can leave the latch in either state."
        },
        {
            question: "A register has an active-low synchronous reset, reset_n. At a clock edge reset_n = 0 and D = 1. What is Q afterwards?",
            choices: ["1", "0", "Unchanged"],
            answer: 1,
            explanation: "Active-low means 0 is the reset. A synchronous reset acts at the edge, so Q becomes 0."
        },
        {
            question: "Why do real designs use flip-flops rather than transparent latches for registers?",
            choices: [
                "A flip-flop takes exactly one sample per clock tick, so values cannot race through a chain",
                "Flip-flops are cheaper and smaller than latches",
                "Latches cannot store a bit once the enable falls"
            ],
            answer: 0,
            explanation: "Latches do store a bit, but while transparent a new value can race through several stages in one clock pulse. A flip-flop cannot."
        }
    ]
};
