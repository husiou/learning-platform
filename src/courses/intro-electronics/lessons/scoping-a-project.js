// Unit 8, step 1 of Intro Electronics: turning an idea into a bounded, testable project. The worked example is a
// made-up bicycle speed display; the learner's own capstone choice, scope and criteria are for the unit project.
export const scopingAProject = {
    unit: 8,
    order: 1,
    slug: "scoping-a-project",
    title: "Scoping a project",
    summary: "From a loose idea to a problem statement, measurable acceptance criteria and a time budget that holds up.",
    minutes: 45,
    sections: [
        {
            heading: "From idea to problem statement",
            blocks: [
                {
                    type: "choice", id: "pretest-scope", pretest: true,
                    question: "Before we explain it: which of these project goals could you test and mark as done or not done?",
                    choices: [
                        "Show the bike's speed to within 1% between 5 and 40 km/h",
                        "Make a really good bike computer",
                        "Build something with sensors and a display"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "'Really good' has no test. Two people would disagree on whether it is done.",
                        "That is a topic, not a goal. Almost anything would satisfy it."
                    ],
                    explanation: "A goal is testable when it names what is measured, how accurately and over what range. The other two cannot fail."
                },
                "A project starts as an idea, and ideas are usually too big and too vague. Scoping turns one into a bounded problem: what exactly will exist at the end, for whom, under which limits, and what will deliberately not be done. Our worked example is a made-up bicycle speed display: a sensor gives one pulse per wheel turn and a small screen shows the speed.",
                {
                    type: "choice", id: "out-of-scope",
                    question: "For the bike display, which of these is best written down as explicitly out of scope for a 20-hour project?",
                    choices: [
                        "Wireless phone app, GPS and trip history",
                        "Measuring the time between pulses",
                        "Showing a number on the screen"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is the core function: without it there is no speed.",
                        "That is the core output of the project."
                    ],
                    explanation: "Say no early, in writing, to the features that would double the work. They become the 'next step' in the report."
                }
            ]
        },
        {
            heading: "Measurable acceptance criteria",
            blocks: [
                "Acceptance criteria are the numbers that decide whether the project passes. Each one should say what is measured, the limit and the conditions. Speed is the wheel circumference divided by the time between pulses. For a 2.1 m wheel, one pulse every 0.378 s is 2.1 / 0.378 = 5.56 m/s, which is 20 km/h.",
                {
                    type: "trace", id: "period-trace", finish: { step: 1, of: 1 },
                    question: "A wheel of circumference 2.1 m. Find the time between pulses in seconds at each speed. The first row is done.",
                    columns: ["Speed (km/h)", "Speed (m/s)", "Time between pulses (s)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["20", "5.56", "0.378"],
                        ["10", { answer: "2.78" }, { answer: "0.756" }],
                        ["40", { answer: "11.11" }, { answer: "0.189" }]
                    ],
                    hint: "m/s = km/h / 3.6. Period = 2.1 / (m/s).",
                    explanation: "10 km/h is 2.78 m/s, so a pulse every 0.756 s. 40 km/h is 11.11 m/s, so every 0.189 s. Faster means shorter periods, which are harder to time accurately."
                },
                "Now a criterion can be turned into a design requirement. Suppose the goal is speed within 1%. A timer that ticks every 1 ms can be off by up to one tick in the period it measures. At the fastest speed the period is shortest, so the error is biggest there: 1 ms out of 189 ms.",
                {
                    type: "trace", id: "tick-trace",
                    question: "Worst-case timing error at 40 km/h (a 189 ms period) for each timer tick. Give the percentage to two decimal places, and say whether the 1% criterion is met.",
                    columns: ["Timer tick", "Error (%)", "Meets 1%?"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["0.5 ms", { answer: "0.26" }, { answer: "yes" }],
                        ["1 ms", { answer: "0.53" }, { answer: "yes" }],
                        ["2 ms", { answer: "1.06" }, { answer: "no" }]
                    ],
                    hint: "error = tick / 189 ms x 100.",
                    explanation: "0.5 / 189 = 0.26%, 1 / 189 = 0.53%, 2 / 189 = 1.06%, which fails. A 1% criterion needs a tick of at most 1.89 ms."
                },
                {
                    type: "fill", id: "max-tick",
                    question: "What is the largest timer tick, in milliseconds, that keeps the error within 1% at 40 km/h? (A number, to two decimal places.)",
                    answers: ["1.89"],
                    hint: "1% of 189 ms.",
                    explanation: "0.01 x 189 ms = 1.89 ms."
                },
                {
                    type: "choice", id: "worst-case",
                    question: "The criterion says 1% between 5 and 40 km/h. At which end of the range is the timing error from a fixed timer tick largest?",
                    choices: ["At 40 km/h, where the period is shortest", "At 5 km/h, where the period is longest", "It is the same everywhere"],
                    answer: 0,
                    feedback: [
                        "",
                        "A long period makes one tick a small fraction of it.",
                        "The tick is fixed, but the period it is compared with changes."
                    ],
                    explanation: "Check requirements at their worst case. Here one tick is the biggest share of the shortest period."
                }
            ]
        },
        {
            heading: "A time budget that holds up",
            blocks: [
                "Twenty hours is a hard limit, so split it before you start: 2 hours for requirements, 3 for design, 8 for building, 4 for testing and 3 for writing up. People are consistently too optimistic about how long tasks take. In a classic study, students predicted when they would finish their senior theses, and only about 30% finished within their own prediction. A remedy supported by that research is to base an estimate on how long similar tasks actually took you, not on how the task feels.",
                { type: "figure", diagram: "time-budget", caption: "The budget splits 20 hours. An honest first guess of 11.5 hours, scaled by a past overrun of 1.6 times, becomes 18.4 hours." },
                {
                    type: "fill", id: "budget-sum",
                    question: "The budget is 2 + 3 + 8 + 4 + 3 hours. What is the total? (A number.)",
                    answers: ["20"],
                    hint: "Add them.",
                    explanation: "20 hours, so the plan fits exactly and has no slack."
                },
                {
                    type: "fill", id: "scaled-estimate",
                    question: "Your first guesses are 1, 2, 5, 2 and 1.5 hours (11.5 in all). Similar past work took 1.6 times its estimate. What is the realistic total, in hours, to one decimal place? (A number.)",
                    answers: ["18.4"],
                    hint: "11.5 x 1.6.",
                    explanation: "18.4 hours. It fits in 20 with about 1.6 hours of room, so the plan is tight but credible."
                },
                {
                    type: "choice", id: "cut-scope",
                    question: "The scaled estimate comes to 26 hours against a 20-hour budget. What is the sound response?",
                    choices: [
                        "Cut features until the scaled estimate fits, keeping the core working version",
                        "Assume you will work faster than last time",
                        "Skip the testing and write-up phases"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is the optimism the research warns about.",
                        "Testing and evidence are required deliverables. Cutting them removes the proof the project works."
                    ],
                    explanation: "Time is fixed, so scope is the thing that gives. Keep a minimum working version and drop the extras first."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Criteria you cannot measure",
                    text: "'Fast', 'good' and 'accurate' need a number, a range and a way to check."
                },
                {
                    type: "note", title: "Checking only the easy end of the range",
                    text: "Work out the requirement at its worst case, here the shortest period."
                },
                {
                    type: "note", title: "No out-of-scope list",
                    text: "Features creep in. Write down what you will not do, and revisit it only if there is spare time at the end."
                },
                {
                    type: "note", title: "Trusting a gut estimate",
                    text: "Scale your estimate by how much your past work overran. Plan to cut scope, not to run faster."
                }
            ]
        }
    ],
    recap: [
        "Scoping turns an idea into a bounded problem: what exists at the end, under which limits, and what is deliberately left out.",
        "Acceptance criteria are measurable: what, how accurately, over what range. Turn them into design numbers and check the worst case (a 1.89 ms tick for 1% at 40 km/h).",
        "Split the 20 hours across requirements, design, build, test and write-up, and keep testing and evidence in the plan.",
        "Estimate from your own past overruns (11.5 h x 1.6 = 18.4 h), and cut scope, not testing, when it does not fit."
    ],
    quiz: [
        {
            question: "What makes an acceptance criterion measurable?",
            choices: ["A number, a range and a way to check it", "It sounds ambitious and impressive to a reader", "It is short and easy to remember"],
            answer: 0,
            explanation: "It must be able to pass or fail."
        },
        {
            question: "What is the time between pulses at 20 km/h for a 2.1 m wheel?",
            choices: ["0.378 s", "0.756 s", "0.189 s"],
            answer: 0,
            explanation: "2.1 / 5.56."
        },
        {
            question: "And at 40 km/h?",
            choices: ["0.189 s", "0.378 s", "1.89 s"],
            answer: 0,
            explanation: "Twice the speed halves the period."
        },
        {
            question: "A 1 ms timer tick against a 189 ms period gives what worst-case error?",
            choices: ["About 0.53%", "About 5.3%", "About 0.053%"],
            answer: 0,
            explanation: "1 / 189."
        },
        {
            question: "What is the largest tick that meets 1% at 40 km/h?",
            choices: ["1.89 ms", "18.9 ms", "0.189 ms"],
            answer: 0,
            explanation: "1% of 189 ms."
        },
        {
            question: "Why check the requirement at 40 km/h and not only at 5 km/h?",
            choices: ["That is where the error is largest", "It is the middle of the range", "It is easier to set up and to measure"],
            answer: 0,
            explanation: "Check the worst case."
        },
        {
            question: "In the studied thesis estimates, roughly what share finished within their own prediction?",
            choices: ["About 30%", "About 90%", "Nearly all"],
            answer: 0,
            explanation: "People are optimistic about time."
        },
        {
            question: "A first guess of 11.5 hours and a past overrun of 1.6 times gives what?",
            choices: ["18.4 hours", "7.2 hours", "13.1 hours"],
            answer: 0,
            explanation: "11.5 x 1.6."
        },
        {
            question: "The scaled estimate exceeds the budget. What do you cut first?",
            choices: ["Extra features", "Testing", "The write-up"],
            answer: 0,
            explanation: "Keep the core and the evidence."
        }
    ]
};
