// Unit 8, step 3 of Intro Electronics: block diagrams, budgets and building in tested increments, in the short task-first shape.
// The error budget and version-control checkpoints are in the next lesson.
export const designAndBuildInIncrements = {
    unit: 8,
    order: 3,
    slug: "design-and-build-in-increments",
    format: "task",
    title: "Design and build in increments",
    summary: "Break a project into blocks with clear interfaces, check a power and processing budget at the worst case, and build a working version first.",
    minutes: 13,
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
                "A block diagram breaks the project into pieces and shows the signals between them. Each block has a clear job and an interface: what goes in, what comes out, and the rules (units, voltage levels, timing). Our bicycle speed display has five blocks in a row.",
                { type: "figure", diagram: "block-diagram", caption: "Each arrow is an interface that can be tested on its own, for example a fake pulse generator in place of the sensor." },
                {
                    type: "choice", id: "interface-def",
                    question: "Which of these is a proper interface description between the timer block and the speed block?",
                    choices: [
                        "A count of 1 ms ticks between pulses, as a whole number",
                        "The timer sends the time somehow",
                        "They share some variables"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "'Somehow' cannot be tested. State the data, units and format.",
                        "That says nothing about what the data is or how it is used."
                    ],
                    explanation: "A usable interface names the data, its units and its format, so each side can be checked without the other."
                }
            ]
        },
        {
            heading: "Budgets",
            blocks: [
                "A budget is an early calculation showing whether the design can possibly work. A power budget shows how long a battery lasts: the average current is the active current for the active fraction of time plus the sleep current for the rest. A processing budget compares the work per event with the time between events. Check both at the worst case, which here is the fastest speed, where pulses are closest together.",
                {
                    type: "fill", id: "cpu-load",
                    question: "Each pulse needs 20 ms of processing, and pulses can come every 189 ms. What percentage of the processor's time is used, to one decimal place? (A number.)",
                    answers: ["10.6"],
                    hint: "20 / 189.",
                    explanation: "20 / 189 = 0.1058, so 10.6%. There is plenty of headroom, so the design does not need a faster chip."
                },
                {
                    type: "trace", id: "power-trace",
                    question: "The microcontroller draws 3 mA for 20 ms after each pulse and 5 µA asleep; the display draws a steady 0.1 mA. A coin cell holds 220 mAh. For each speed find the processor load, the total current and the battery life in days.",
                    columns: ["Speed (km/h)", "Pulse period (ms)", "CPU load (%)", "Total current (mA)", "Battery life (days)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["40", "189", { answer: "10.6" }, { answer: "0.422" }, { answer: "21.7" }],
                        ["20", "378", { answer: "5.3" }, { answer: "0.263" }, { answer: "34.8" }],
                        ["5", "1512", { answer: "1.3" }, { answer: "0.145" }, { answer: "63.4" }]
                    ],
                    hint: "Total is the average processor current plus 0.1 mA. Life is 220 mAh divided by it, over 24 hours.",
                    explanation: "At 40 km/h the processor is busy 10.6% of the time and the battery lasts 21.7 days. At 5 km/h it lasts 63.4 days. Quote the worst case."
                },
                {
                    type: "choice", id: "worst-case-budget",
                    question: "Which speed should you use when claiming the battery life of the finished product?",
                    choices: [
                        "The fastest speed in the requirement, where the battery drains quickest",
                        "The slowest speed, where the battery lasts longest",
                        "An average of all the speeds"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That gives the most flattering number, which is an optimistic claim.",
                        "An average hides the case that the user might actually hit."
                    ],
                    explanation: "Budget at the worst case in the requirement. Anything easier is an optimistic claim."
                }
            ]
        },
        {
            heading: "Build in increments",
            blocks: [
                "A minimum working version does the core job in the simplest way, and each increment adds one thing and is tested before moving on. For the bike display the order is: a fake pulse generator driving the timer (which sets the accuracy), then speed arithmetic, then the display, then the real sensor, then debouncing, then low-power sleep. At every stage there is a working program, and when a test fails the first place to look is the last thing added.",
                {
                    type: "choice", id: "first-step",
                    question: "The accuracy requirement depends on the timer. What is a good first thing to build and test?",
                    choices: [
                        "The timer block, driven by a fake pulse train of known period",
                        "The whole project, in one go",
                        "The display, since it is the visible part"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is the plan the pretest warned against.",
                        "The display is not what decides accuracy, and it gives no early test of the risk."
                    ],
                    explanation: "Do the riskiest, most requirement-critical piece early, and use a known input so any error is the block's own."
                },
                {
                    type: "fill", id: "fake-pulse",
                    question: "To test the timer, a fake pulse train simulates 20 km/h with the 2.1 m wheel. What period, in milliseconds, should it have? (A number.)",
                    answers: ["378"],
                    hint: "20 km/h is 5.56 m/s, and 2.1 m divided by that.",
                    explanation: "2.1 / 5.5556 = 0.378 s, which is 378 ms. The expected reading is 20.0 km/h."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-design", title: "Design your project in blocks",
                    brief: "Using the project you scoped, draw a block diagram with four to six blocks and write the interface for each arrow: the data, its units and its format. Work out one power or processing budget at the worst case in your requirements, showing the arithmetic. Then write your build order as a list of increments, each with a test that uses a known input (such as a fake pulse train), starting with the block that carries the most risk.",
                    rules: [
                        "Draw four to six blocks and label each arrow with its data, units and format",
                        "Work out a power or processing budget at the worst case, and say if the design passes",
                        "Write your build order with a test for each increment, using a known input",
                        "Start with the riskiest block, and explain why"
                    ],
                    lookFor: ["Could someone test each block on its own using only your interface notes?", "Is your budget calculated at the worst case in the requirement?"],
                    push: "Change one requirement (a faster input or a smaller battery) and redo the budget to see what breaks first.",
                    reflect: {
                        question: "What did the budget show you?",
                        options: [
                            { label: "A comfortable margin", next: "Good. Note the margin, and recheck it if the requirement changes." },
                            { label: "It just fits", next: "A tight budget is a risk. List what you would change first if it did not fit." },
                            { label: "It failed", next: "Finding this on paper costs minutes, and finding it on the bench costs days. Change the design, or the requirement." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A block diagram gives each piece one job and an interface: the data, units and format. Each interface can be tested alone.",
        "Budgets check a design on paper: average current is active current times active fraction plus sleep current. Use the worst case in the requirement.",
        "Build the minimum working version first, and add one tested increment at a time, riskiest first."
    ],
    quiz: [
        {
            question: "Your interface note says 'the timer sends the time somehow'. What is missing?",
            choices: ["The data, its units and format", "A faster clock", "A second block"],
            answer: 0,
            explanation: "A testable interface names what, in what units and in what format."
        },
        {
            question: "You must claim the battery life of your bike display. Which speed do you use?",
            choices: ["40 km/h, the worst case", "5 km/h", "20 km/h"],
            answer: 0,
            explanation: "At the fastest speed the processor works most and the battery drains quickest."
        },
        {
            question: "You are about to start building. Which piece do you do first?",
            choices: ["The one your accuracy depends on", "The display", "The write-up"],
            answer: 0,
            explanation: "Test the riskiest, most critical piece early, with a known input."
        },
        {
            question: "What fake pulse period simulates 20 km/h with a 2.1 m wheel?",
            choices: ["378 ms", "189 ms", "756 ms"],
            answer: 0,
            explanation: "2.1 m at 5.56 m/s takes 0.378 s."
        }
    ]
};
