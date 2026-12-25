// Unit 2, step 4 of Intro Electronics: timing. Concepts and worked numbers only; checking the
// learner's own project timing is left to them.
export const timingAndAsynchronousInputs = {
    slug: "timing-and-asynchronous-inputs",
    title: "Timing and asynchronous inputs",
    summary: "Setup, hold, propagation delay, the fastest safe clock, and why an input that is not synchronized is dangerous.",
    minutes: 50,
    lesson: "/lessons/timing-budget.html",
    sections: [
        {
            heading: "Gates take time",
            blocks: [
                {
                    type: "choice", id: "pretest-delay", pretest: true,
                    question: "Before we explain it: a clock edge arrives at a flip-flop, and its output feeds some logic that feeds the next flip-flop. If you made the clock faster and faster, what would you expect to go wrong first?",
                    choices: [
                        "The signal would not reach the next flip-flop before the next edge arrives",
                        "The flip-flops would run out of power and the clock would stop",
                        "Nothing would go wrong, because a faster clock is always fine"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Speed does not run out of power in the logic itself. Think about what each stage needs time for.",
                        "If that were true, computers would have no clock limit. Signals are not instant."
                    ],
                    explanation: "Every gate takes a little time to respond. If the next edge comes before the new value has arrived, the flip-flop samples the wrong thing."
                },
                "So far we treated gates and flip-flops as instant. Real ones are not. A gate takes some time between its input changing and its output settling, called its propagation delay. A flip-flop takes some time between the clock edge and Q changing, called clock-to-Q delay. Delays are measured in nanoseconds (ns), billionths of a second.",
                "That matters because of how a clocked circuit works. At each edge, a flip-flop sends its new value out. The value then travels through logic to the D input of the next flip-flop. It must arrive and settle before the next edge. The clock period has to leave enough time for that whole trip.",
                {
                    type: "choice", id: "delay-unit",
                    question: "A gate has a propagation delay of 2 ns. What does that mean?",
                    choices: [
                        "Its output takes about 2 ns to settle after an input changes",
                        "It can switch at most 2 times in every second",
                        "Its output must wait for 2 whole clock cycles"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That would be a very slow gate. A nanosecond is a billionth of a second.",
                        "Delay is measured in time, not in clock cycles."
                    ],
                    explanation: "Propagation delay is the time from an input change to the settled output change. 2 ns is 0.000000002 seconds."
                }
            ]
        },
        {
            heading: "Setup and hold",
            blocks: [
                "A flip-flop is not perfectly instant at sampling. To capture D reliably, the input must be steady for a short time before the clock edge, called the setup time, and for a short time after it, called the hold time. Together they make a small window around the edge in which D must not change.",
                { type: "figure", diagram: "setup-hold", caption: "The window around a rising edge. A D that changes before the window is safe. A D that changes inside it can be captured wrongly." },
                "If D changes inside the window, the flip-flop may capture the old value, the new value, or end up somewhere in between for a while, which is called metastability. A setup violation means D arrived too late. A hold violation means D changed too soon after the edge.",
                {
                    type: "choice", id: "setup-vs-hold",
                    question: "D changes shortly after the clock edge, inside the hold time. What kind of violation is this?",
                    choices: ["A hold violation", "A setup violation", "Neither: it changed after the edge"],
                    answer: 0,
                    feedback: [
                        "",
                        "A setup violation is when D changes too close before the edge.",
                        "The hold time is a window after the edge. Changing inside it is still a violation."
                    ],
                    explanation: "Hold time is how long D must stay steady after the edge. Changing inside that time is a hold violation."
                },
                {
                    type: "fill", id: "setup-meaning",
                    question: "Which window ends at the clock edge: setup or hold?",
                    answers: ["setup"],
                    hint: "One window comes before the edge, the other after.",
                    explanation: "Setup is the time before the edge. Hold is the time after it."
                }
            ]
        },
        {
            heading: "The fastest safe clock",
            blocks: [
                "Between two flip-flops, the data leaves after the clock-to-Q delay, passes through the logic, and must still arrive one setup time before the next edge. So the clock period must be at least the sum of those three.",
                {
                    type: "code",
                    text: "T  >=  t_clk-to-q  +  t_logic  +  t_setup\nf_max  =  1 / T_min          (1000 / T in MHz when T is in ns)"
                },
                "Here t_logic means the slowest path through the logic, because the slowest signal sets the limit. A path that is fast does not help. Improving the speed of a design means shortening its longest path.",
                {
                    type: "trace", id: "period-trace",
                    question: "Your turn. Each row is a design with its delays in ns. Fill in the smallest clock period T in ns, and then the highest clock frequency in MHz (1000 divided by T).",
                    columns: ["Design", "clk-to-q", "logic", "setup", "T min (ns)", "f max (MHz)"],
                    rowLabels: ["design A", "design B", "design C"],
                    rows: [
                        ["A", "1", "6", "1", { answer: "8" }, { answer: "125" }],
                        ["B", "2", "7", "1", { answer: "10" }, { answer: "100" }],
                        ["C", "1", "3", "1", { answer: "5" }, { answer: "200" }]
                    ],
                    hint: "Add the three delays to get T. Then divide 1000 by T.",
                    explanation: "Design C is the fastest because its logic is shortest. Cutting the longest logic path is the main way to raise the clock speed."
                },
                {
                    type: "fill", id: "fmax-fill",
                    question: "A path has clk-to-q 2 ns, logic 12 ns and setup 1 ns. What is the smallest clock period in ns?",
                    answers: ["15"],
                    hint: "Add all three delays.",
                    explanation: "2 + 12 + 1 = 15 ns. That is a maximum of about 66.7 MHz."
                },
                {
                    type: "choice", id: "slowest-path",
                    question: "A design has several paths between flip-flops with logic delays of 3, 5 and 9 ns. Which one limits the clock?",
                    choices: ["The 9 ns path", "The 3 ns path", "The average"],
                    answer: 0,
                    feedback: [
                        "",
                        "The shortest path is the easiest. The clock must be slow enough for the longest one.",
                        "Every path must work, so the average is not what matters."
                    ],
                    explanation: "All paths must settle before the next edge, so the slowest one, the critical path, sets the minimum period."
                }
            ]
        },
        {
            heading: "Hold violations",
            blocks: [
                "Hold violations are the opposite problem: data that is too fast. If the new value gets from one flip-flop to the next less than the hold time after the edge, the second flip-flop may capture the new value instead of the old one, so data races through two stages in a single edge. The earliest a change can arrive is the fastest clock-to-Q plus the fastest logic path.",
                {
                    type: "code",
                    text: "hold is met when   t_clk-to-q(min) + t_logic(min)  >=  t_hold"
                },
                "Notice that a slower clock does not fix a hold violation, since the problem exists at every clock speed. Setup problems are cured by slowing the clock. Hold problems are not, which is why they are feared in real chips: they have to be fixed in the design, for example by adding delay on the fast path.",
                {
                    type: "choice", id: "hold-fix",
                    question: "A design fails its hold check. Does lowering the clock frequency fix it?",
                    choices: ["No: hold violations are independent of the clock period", "Yes: a slower clock gives the data more time and fixes timing", "Yes, but only if the clock is at least twice as slow"],
                    answer: 0,
                    feedback: [
                        "",
                        "That is true for setup violations, not hold violations.",
                        "The clock period does not appear in the hold check at all."
                    ],
                    explanation: "The hold check compares the earliest arrival with the hold time after the same edge. The period does not appear in it, so slowing the clock does nothing."
                },
                {
                    type: "trace", id: "hold-trace",
                    question: "Your turn. For each design, the fastest clock-to-Q and fastest logic path and the flip-flop's hold time are given in ns. Is hold met? Answer yes or no.",
                    columns: ["Design", "clk-to-q min", "logic min", "hold", "Hold met?"],
                    rowLabels: ["design A", "design B", "design C"],
                    rows: [
                        ["A", "1", "0", "2", { answer: "no" }],
                        ["B", "1", "2", "2", { answer: "yes" }],
                        ["C", "1", "1", "3", { answer: "no" }]
                    ],
                    hint: "Add clk-to-q min and logic min. Hold is met if that sum is at least the hold time.",
                    explanation: "A: 1 is less than 2, so it fails. B: 3 is at least 2, so it passes. C: 2 is less than 3, so it fails. Design A has no logic at all, as in a direct flip-flop to flip-flop connection, which is a common place for hold problems."
                }
            ]
        },
        {
            heading: "Asynchronous inputs",
            blocks: [
                "Everything above assumed the data comes from another flip-flop on the same clock, so its timing is known. An input from the outside world, such as a button press, a sensor or another chip with its own clock, can change at any moment, including inside the setup and hold window. It is asynchronous to the clock.",
                "Sampling such an input can give a metastable result: the flip-flop output hovers between 0 and 1 for an unpredictable time and then falls one way or the other. You cannot prevent it, but you can make it very unlikely to reach the rest of the circuit. The standard fix is a synchronizer: pass the input through two flip-flops in a row on the destination clock. The first may go metastable, but it has a whole clock period to settle before the second samples it.",
                {
                    type: "choice", id: "sync-why",
                    question: "Why is an input from a button wired directly to a state machine's logic a problem?",
                    choices: [
                        "It can change inside the setup and hold window, so a flip-flop may go metastable",
                        "Buttons are too slow for a clock to read them reliably",
                        "Buttons produce voltages that are too high for logic gates"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Slowness is not the problem. The problem is that the change has no relation to the clock.",
                        "Voltage levels are a separate issue. The issue here is timing."
                    ],
                    explanation: "An asynchronous change can land at any point relative to the clock, so the timing guarantees do not hold. A synchronizer gives it a clock period to settle."
                },
                {
                    type: "fill", id: "sync-ff",
                    question: "How many flip-flops are in the standard simple synchronizer?",
                    answers: ["2", "two"],
                    hint: "The first can go metastable. A second samples it a full period later.",
                    explanation: "Two flip-flops in a row. The first absorbs the risk and the second almost always passes on a settled value."
                },
                {
                    type: "choice", id: "sim-not-proof",
                    question: "A circuit works perfectly in a logic simulation with zero delays. What does that tell you about its timing in real hardware?",
                    choices: [
                        "Nothing about timing: it must be checked against real delays",
                        "That its timing is fine, because the logic passed",
                        "That it has no setup or hold violations at all"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A zero-delay simulation cannot see any timing problem.",
                        "Zero delay hides hold problems especially well."
                    ],
                    explanation: "A zero-delay simulation proves the logic is right, not that the timing works. Timing needs checking against real delay numbers."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Adding the average logic delay",
                    text: "Use the slowest path for the setup limit and the fastest path for the hold check. Using the average is wrong for both."
                },
                {
                    type: "note", title: "Forgetting clock-to-Q and setup",
                    text: "T is not just the logic delay. The flip-flops themselves use part of every period: the clk-to-q at the start and the setup at the end."
                },
                {
                    type: "note", title: "Trying to fix hold with a slower clock",
                    text: "Hold has no clock period in it. The fix is to add delay on the fast path, not to slow the clock."
                },
                {
                    type: "note", title: "Trusting a simulation for timing",
                    text: "A zero-delay simulation can show the logic is right and still say nothing about whether real hardware will work at a given speed."
                },
                {
                    type: "fill", id: "mistake-t",
                    question: "A path has clk-to-q 1 ns, logic 4 ns and setup 1 ns. What is T min in ns?",
                    answers: ["6"],
                    hint: "Add all three, not just the logic.",
                    explanation: "1 + 4 + 1 = 6 ns, not 4."
                }
            ]
        }
    ],
    recap: [
        "Gates and flip-flops have delays. The clock period must cover clk-to-q, the slowest logic path and the setup time.",
        "f max = 1000 / T min (MHz, with T in ns). The critical path, the slowest one, sets it.",
        "Setup is the steady time before the edge and hold is the steady time after it. Violating either risks a wrong or metastable capture.",
        "A hold check is clk-to-q min plus logic min against the hold time. Slowing the clock cannot fix it.",
        "Asynchronous inputs need a synchronizer, usually two flip-flops. A zero-delay simulation proves nothing about timing."
    ],
    quiz: [
        {
            question: "A path has clk-to-q 1 ns, logic 8 ns and setup 1 ns. What is the minimum clock period?",
            choices: ["8 ns", "10 ns", "9 ns"],
            answer: 1,
            explanation: "1 + 8 + 1 = 10 ns."
        },
        {
            question: "What is the highest clock frequency for a 10 ns period?",
            choices: ["10 MHz", "100 MHz", "1000 MHz"],
            answer: 1,
            explanation: "1000 divided by 10 is 100 MHz."
        },
        {
            question: "Which delay sets the limit on the clock period for setup?",
            choices: ["The fastest path", "The slowest path", "The average path"],
            answer: 1,
            explanation: "Every path must settle in time, so the slowest sets the limit."
        },
        {
            question: "What does hold time describe?",
            choices: [
                "How long D must stay steady after the clock edge",
                "How long D must be steady before the edge",
                "How long the clock stays high"
            ],
            answer: 0,
            explanation: "Hold is the time after the edge. Setup is the time before it."
        },
        {
            question: "Does lowering the clock frequency fix a hold violation?",
            choices: ["Yes", "No", "Only below 1 MHz"],
            answer: 1,
            explanation: "The hold check does not involve the clock period."
        },
        {
            question: "Clk-to-q min is 1 ns, logic min is 1 ns and the hold time is 3 ns. Is hold met?",
            choices: ["Yes", "No", "It depends on the clock"],
            answer: 1,
            explanation: "1 + 1 = 2 ns, which is less than 3 ns, so hold fails."
        },
        {
            question: "What is the usual fix for an input that is asynchronous to the clock?",
            choices: ["Make the clock faster", "Pass it through two flip-flops (a synchronizer)", "Use a longer wire"],
            answer: 1,
            explanation: "Two flip-flops give the first one a full period to settle before the second samples it."
        },
        {
            question: "What is metastability?",
            choices: [
                "A flip-flop output hovering between 0 and 1 after a setup or hold violation",
                "A flip-flop that gets stuck outputting 1 until it is reset",
                "A clock signal that runs too fast for its flip-flops"
            ],
            answer: 0,
            explanation: "After a violation the output may take an unpredictable time to settle to a clean 0 or 1."
        },
        {
            question: "A zero-delay simulation passes. What can you conclude?",
            choices: ["The timing is fine as well, since the logic passed", "The logic behaves as intended, and the timing is unchecked", "There are no setup or hold violations to worry about"],
            answer: 1,
            explanation: "A zero-delay run shows the logic, and says nothing about setup or hold."
        }
    ]
};
