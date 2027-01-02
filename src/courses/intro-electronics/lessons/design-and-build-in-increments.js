// Unit 8, step 2 of Intro Electronics: block diagrams, budgets and building a minimum working version in small steps.
// The worked example is a made-up coin-cell bicycle speed display; the learner's own design is for the unit project.
export const designAndBuildInIncrements = {
    unit: 8,
    order: 2,
    slug: "design-and-build-in-increments",
    title: "Design and build in increments",
    summary: "Block diagrams, interfaces, power and processing budgets, and growing a minimum working version one tested step at a time.",
    minutes: 60,
    sections: [
        {
            heading: "Blocks and interfaces",
            blocks: [
                {
                    type: "choice", id: "pretest-blocks", pretest: true,
                    question: "Before we explain it: you have a project with five parts and about eight hours to build it. Which plan is most likely to end with something working?",
                    choices: [
                        "Build and test one small piece at a time, so there is always a working version",
                        "Build all five parts, then connect and test everything at the end",
                        "Build the hardest part last"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "If something fails at the end, you cannot tell which of the five parts caused it.",
                        "Leaving the riskiest piece to the end leaves no time to recover if it fails."
                    ],
                    explanation: "Small tested steps keep a working version at all times and isolate each bug to the step that was just added."
                },
                "A block diagram breaks the project into pieces and shows the signals between them. Each block has a clear job and an interface: what goes in, what comes out, and the rules (units, voltage levels, timing). Our example, the bicycle speed display, has five blocks in a row.",
                { type: "figure", diagram: "block-diagram", caption: "Each arrow is an interface that can be tested on its own, for example a fake pulse generator in place of the sensor." },
                {
                    type: "choice", id: "interface-def",
                    question: "Which of these is a proper interface description between the timer block and the speed block?",
                    choices: [
                        "A count of 1 ms ticks between pulses, as a whole number",
                        "The timer sends the time across in some agreed-enough way",
                        "They share some variables"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "'Somehow' cannot be tested. State the data, units and format.",
                        "That says nothing about meaning or units, so the blocks cannot be tested apart."
                    ],
                    explanation: "A usable interface names the data, its units and its format, so each side can be checked without the other."
                }
            ]
        },
        {
            heading: "Budgets",
            blocks: [
                "A budget is an early calculation showing whether the design can possibly work. Two are common. A power budget shows how long a battery lasts: the average current is the active current for the active fraction of time plus the sleep current for the rest. A processing budget compares the work done per event with the time between events. Both should be checked at the worst case, which here is the fastest speed, where pulses are closest together.",
                {
                    type: "trace", id: "power-trace",
                    question: "The microcontroller draws 3 mA for 20 ms after each pulse and 5 µA asleep; the display draws a steady 0.1 mA. A coin cell holds 220 mAh. For each speed find the pulse period, the processor load, and the battery life in days.",
                    columns: ["Speed (km/h)", "Pulse period (ms)", "CPU load (%)", "Total current (mA)", "Battery life (days)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["40", "189", { answer: "10.6" }, { answer: "0.422" }, { answer: "21.7" }],
                        ["20", "378", { answer: "5.3" }, { answer: "0.263" }, { answer: "34.8" }],
                        ["5", "1512", { answer: "1.3" }, { answer: "0.145" }, { answer: "63.4" }]
                    ],
                    hint: "CPU load = 20 / period. Average MCU current = (3 x 20 + 0.005 x (period - 20)) / period; add 0.1 for the display. Days = 220 / total / 24.",
                    explanation: "At 40 km/h the processor is busy 10.6% of the time and the battery lasts 21.7 days. At 5 km/h it lasts 63.4 days. Quote the worst case."
                },
                {
                    type: "choice", id: "worst-case-budget",
                    question: "Which speed should you use when claiming the battery life of the finished product?",
                    choices: [
                        "The fastest speed, where the battery drains quickest",
                        "The slowest speed, which is the most flattering",
                        "An average chosen to look best"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That overstates what a user riding fast would see.",
                        "A claim should hold in the worst case in your criteria, or state clearly which case it covers."
                    ],
                    explanation: "Budget at the worst case in the requirement. Anything easier is an optimistic claim."
                },
                {
                    type: "fill", id: "cpu-load",
                    question: "Each pulse needs 20 ms of processing, and pulses can come every 189 ms. What percentage of the processor's time is used, to one decimal place? (A number.)",
                    answers: ["10.6"],
                    hint: "20 / 189 x 100.",
                    explanation: "20 / 189 = 0.1058, so 10.6%. There is plenty of headroom: the design does not need a faster chip."
                }
            ]
        },
        {
            heading: "An error budget",
            blocks: [
                "A requirement such as speed within 1% has to be shared among the things that cause error. List each source, work out its size as a percentage of the reading, and combine them. Three sources matter for the speed display at its fastest, 40 km/h, with a pulse every 189 ms. First, the 1 ms timer tick can misplace the period by one tick: 1 / 189 = 0.53%. Second, the rider enters the wheel circumference to the nearest 10 mm out of 2100 mm: 10 / 2100 = 0.48%. Third, a 50 ppm crystal clock: 50 parts per million is 0.005%.",
                "The pessimistic way to combine them is to add them, which assumes every error is at its worst in the same direction at once. Here that gives 0.53 + 0.48 + 0.005 = 1.01%, just over the limit. Independent errors rarely line up, so engineers also combine them as the root of the sum of squares (RSS): sqrt(0.53² + 0.48² + 0.005²) = 0.71%, comfortably inside. Which to trust depends on the stakes: for a safety limit, use the sum, and for a typical-performance claim, RSS is fair if you say so.",
                {
                    type: "trace", id: "error-trace",
                    question: "Complete the error budget at 40 km/h (a 189 ms period), in percent, to two decimal places.",
                    columns: ["Source", "Size", "Error (%)"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["Timer tick", "1 ms in 189 ms", { answer: "0.53" }],
                        ["Wheel circumference entry", "10 mm in 2100 mm", { answer: "0.48" }],
                        ["Crystal clock", "50 ppm", { answer: "0.01" }],
                        ["Worst case (the sum of the three above)", "", { answer: "1.01" }],
                        ["Root sum of squares", "", { answer: "0.71" }]
                    ],
                    hint: "50 ppm = 50 / 1,000,000 = 0.005%, which rounds to 0.01 to two places. The sum uses the unrounded values: 0.529 + 0.476 + 0.005.",
                    explanation: "0.529 + 0.476 + 0.005 = 1.010%, so the worst case just misses the 1% criterion. The RSS is sqrt(0.280 + 0.227 + 0.000025) = 0.71%, which meets it."
                },
                {
                    type: "fill", id: "finer-tick",
                    question: "To bring the worst case well under 1%, the timer tick is made 0.5 ms. What is the tick error at the 189 ms period, in percent, to two decimal places? (A number.)",
                    answers: ["0.26"],
                    hint: "0.5 / 189 x 100.",
                    explanation: "0.5 / 189 = 0.265%, so 0.26 to two decimals. The new worst case is 0.265 + 0.476 + 0.005 = 0.75%, so a design change that costs almost nothing fixes the budget."
                },
                {
                    type: "choice", id: "biggest-error",
                    question: "Which error source should you reduce first to improve the budget?",
                    choices: [
                        "The largest one, since it contributes most to the total",
                        "The smallest one, since it is the easiest to remove",
                        "The one that was found last, since it is the freshest"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Removing a tiny error barely changes the total. It is the large ones that count.",
                        "The order in which a source was found has no bearing on its size."
                    ],
                    explanation: "The budget shows where the money is. Halving the 0.005% crystal error changes nothing, while halving the 0.53% tick error changes everything."
                }
            ]
        },
        {
            heading: "Commits as checkpoints",
            blocks: [
                "Building in increments only works if you can return to the last good step. Version control gives you that. Make a commit each time an increment passes its test, with a message that says what was added, such as Add speed arithmetic and test it at 5, 20 and 40 km/h. Small commits have three payoffs. If a new step breaks something, you can compare against the last commit and see exactly what changed. If it is a mess, you can go back to the last working commit and try again. And the history is the story of the project that a reader, or you in a month, can follow.",
                {
                    type: "choice", id: "when-to-commit",
                    question: "When is the best time to make a commit in an incremental build?",
                    choices: [
                        "After each increment passes its test, so every commit is a working state",
                        "Once at the very end, when everything is finished and tidy",
                        "Whenever the code compiles, even if the tests are failing"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A single commit gives no way back and no story. A failure at the end has nowhere to return to.",
                        "A commit that fails its tests is a poor place to return to, and hides which step broke it."
                    ],
                    explanation: "Each commit should be a state that you trust. Then when step 5 breaks, step 4 is one command away."
                },
                {
                    type: "choice", id: "broke-last-step",
                    question: "After adding the debouncing step, the speed readings are wrong at every speed. What is the most useful first move?",
                    choices: [
                        "Compare with the previous commit and look at what the debouncing step changed",
                        "Rewrite the speed arithmetic from scratch, since the numbers are wrong",
                        "Start the project again from the first step"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The arithmetic passed its tests before. The new step is the likely culprit, though not the only possibility.",
                        "A restart throws away all the work that was known to be good."
                    ],
                    explanation: "The last increment is the first suspect, since everything before it passed. Reviewing the difference narrows the search to a few lines (and if they look fine, suspect that the new step exposed an older bug)."
                }
            ]
        },
        {
            heading: "Build in increments",
            blocks: [
                "A minimum working version does the core job in the simplest way. Then each increment adds one thing and is tested before moving on. For the example the order is: a fake pulse generator driving the timer (build step 1, which sets the accuracy), then speed arithmetic, then the display, then the real sensor, then debouncing, then low-power sleep. At every stage there is a working program, and when a test fails the first place to look is the last thing added (though a new step can expose an older bug).",
                {
                    type: "choice", id: "first-step",
                    question: "The accuracy requirement depends on the timer. What is a good first thing to build and test?",
                    choices: [
                        "The timer measuring a fake, perfectly regular pulse train of known period",
                        "The display layout and how the numbers look on the small screen",
                        "Low-power sleep mode and the battery life"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The display is needed, but nothing about it is risky, so it can wait.",
                        "That is an optimisation. Get the core working first."
                    ],
                    explanation: "Do the riskiest, most requirement-critical piece early, and use a known input so any error is the block's own."
                },
                {
                    type: "fill", id: "fake-pulse",
                    question: "To test the timer, a fake pulse train simulates 20 km/h with the 2.1 m wheel. What period, in milliseconds, should it have? (A number.)",
                    answers: ["378"],
                    hint: "2.1 m divided by 5.556 m/s.",
                    explanation: "2.1 / 5.5556 = 0.378 s, which is 378 ms. The expected reading is 20.0 km/h."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Big-bang integration",
                    text: "Joining untested pieces at the end makes failures impossible to locate. Add one piece at a time."
                },
                {
                    type: "note", title: "Vague interfaces",
                    text: "Name the data, units and format between blocks. A block you cannot test alone is not a block."
                },
                {
                    type: "note", title: "Budgeting the average case",
                    text: "Budget power and processing at the worst case in your criteria."
                },
                {
                    type: "note", title: "Saving the risky part for last",
                    text: "Start with what could sink the project, such as the accuracy-critical block."
                }
            ]
        }
    ],
    recap: [
        "A block diagram splits the project into blocks with testable interfaces: named data, units and format.",
        "Budget power and processing early, at the worst case: at 40 km/h the example uses 10.6% of the CPU and the battery lasts 21.7 days, not 63.",
        "Build a minimum working version, then add one tested increment at a time, riskiest and requirement-critical blocks first.",
        "Use fake inputs of known value (a 378 ms pulse train means 20 km/h) so a wrong result is the block's own fault.",
        "An error budget lists each source as a percentage and combines them: the plain sum is the pessimistic case, the root sum of squares the typical one. Reduce the largest source first.",
        "Commit after each increment passes its test, so each commit is a trusted state. When a step breaks things, compare with the last commit first."
    ],
    quiz: [
        {
            question: "What is an interface between blocks?",
            choices: ["The data, units and format passed between them", "A cable or connector between the two blocks", "A drawing style for the block diagram"],
            answer: 0,
            explanation: "It defines what crosses the boundary."
        },
        {
            question: "Why build in small increments?",
            choices: ["A failure is located in the last thing added", "It looks more professional to the people who read it", "It uses less code"],
            answer: 0,
            explanation: "There is always a working version."
        },
        {
            question: "What is the CPU load at 40 km/h in the example?",
            choices: ["About 10.6%", "About 1.3%", "About 50%"],
            answer: 0,
            explanation: "20 / 189."
        },
        {
            question: "What is the battery life at 40 km/h in the example?",
            choices: ["About 21.7 days", "About 63.4 days", "About 141 days"],
            answer: 0,
            explanation: "220 mAh / 0.422 mA."
        },
        {
            question: "What is the total current at 5 km/h?",
            choices: ["About 0.145 mA", "About 0.422 mA", "About 1.45 mA"],
            answer: 0,
            explanation: "0.045 plus 0.1."
        },
        {
            question: "Which speed gives the shortest battery life?",
            choices: ["The fastest", "The slowest", "They are the same"],
            answer: 0,
            explanation: "More pulses mean more active time."
        },
        {
            question: "What should a fake pulse train for 20 km/h have as its period?",
            choices: ["378 ms", "189 ms", "756 ms"],
            answer: 0,
            explanation: "2.1 m at 5.56 m/s."
        },
        {
            question: "What should be built first?",
            choices: ["The riskiest, requirement-critical block", "The nicest-looking part of the whole project", "The write-up"],
            answer: 0,
            explanation: "Find the problems early."
        },
        {
            question: "What is the problem with testing everything only at the end?",
            choices: ["You cannot tell which part caused a failure", "It is too slow to compile the whole project", "It needs far more hardware than you own"],
            answer: 0,
            explanation: "Many untested parts hide each other's faults."
        }
    ]
};
