// Unit 8, step 1 of Intro Electronics: turning an idea into a bounded, testable project, in the short task-first shape.
// Time budgets, priorities and risk are in the next lesson.
export const scopingAProject = {
    unit: 8,
    order: 1,
    slug: "scoping-a-project",
    format: "task",
    title: "Scoping a project",
    summary: "Turn a vague idea into a bounded problem with measurable acceptance criteria, using a bicycle speed display as the worked example.",
    minutes: 13,
    sections: [
        {
            heading: "From idea to problem statement",
            blocks: [
                "Ideas are usually too big and too vague. Scoping turns one into a bounded problem: what exactly will exist at the end, for whom, under which limits, and what will deliberately not be done. Our worked example is a made-up bicycle speed display: a sensor gives one pulse per wheel turn and a small screen shows the speed.",
                {
                    type: "choice", id: "pretest-scope", pretest: true,
                    question: "Before we explain it: which of these project goals could you test and mark as done or not done?",
                    choices: [
                        "Show speed within 1% between 5 and 40 km/h",
                        "Make a really good bike computer",
                        "Make it as useful as possible"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "'Really good' has no test. Two people would disagree on whether it is done.",
                        "'As useful as possible' can never be finished or failed."
                    ],
                    explanation: "A goal is testable when it names what is measured, how accurately and over what range. The other two cannot fail."
                },
                {
                    type: "choice", id: "out-of-scope",
                    question: "For the bike display, which of these is best written down as explicitly out of scope for a 20-hour project?",
                    choices: [
                        "Uploading rides to a phone over Bluetooth",
                        "Showing the speed on the screen",
                        "Running from a battery"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Showing the speed is the whole purpose.",
                        "Battery operation is part of the purpose of a bike computer."
                    ],
                    explanation: "Say no early, in writing, to the features that would double the work. They become the 'next step' in the report."
                }
            ]
        },
        {
            heading: "Measurable acceptance criteria",
            blocks: [
                "Acceptance criteria are the numbers that decide whether the project passes. Each says what is measured, the limit and the conditions. Speed is the wheel circumference divided by the time between pulses: for a 2.1 m wheel, a pulse every 0.378 s is 2.1 / 0.378 = 5.56 m/s, which is 20 km/h. A criterion then becomes a design requirement. If the goal is speed within 1%, a timer that ticks every 1 ms can be off by one tick in the period it measures, and the error is biggest where the period is shortest, at the top speed.",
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
                    hint: "Divide km/h by 3.6 for m/s, then 2.1 by the speed.",
                    explanation: "10 km/h is 2.78 m/s, so a pulse every 0.756 s. 40 km/h is 11.11 m/s, so every 0.189 s. Faster means shorter periods, harder to time accurately."
                },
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
                    hint: "Tick divided by 189 ms.",
                    explanation: "0.5 / 189 = 0.26%, 1 / 189 = 0.53%, 2 / 189 = 1.06%, which fails. A 1% criterion needs a tick of at most 1.89 ms."
                },
                {
                    type: "fill", id: "max-tick",
                    question: "What is the largest timer tick, in milliseconds, that keeps the error within 1% at 40 km/h? (A number, to two decimal places.)",
                    answers: ["1.89"],
                    hint: "1% of 189 ms.",
                    explanation: "0.01 × 189 ms = 1.89 ms."
                },
                {
                    type: "choice", id: "worst-case",
                    question: "The criterion says 1% between 5 and 40 km/h. At which end of the range is the timing error from a fixed timer tick largest?",
                    choices: ["At 40 km/h, where the period is shortest", "At 5 km/h, where the period is longest", "It is the same everywhere"],
                    answer: 0,
                    feedback: [
                        "",
                        "A longer period makes one tick a smaller share.",
                        "A fixed tick is a bigger share of a shorter period, so it is not the same."
                    ],
                    explanation: "Check requirements at their worst case. One tick is the biggest share of the shortest period."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-scope", title: "Scope your own project",
                    brief: "Pick a project you would like to build in about 20 hours (or use the bike display). Write a problem statement in three sentences: what will exist, for whom, and under what limits. Write four acceptance criteria, each with what is measured, the limit and the conditions. Pick the most demanding criterion and turn it into a design requirement with a worst-case calculation, as the timer tick was. Then write three things the project will not do.",
                    rules: [
                        "Write the problem statement in three sentences or fewer",
                        "Write four acceptance criteria, each naming what is measured, the limit and the conditions",
                        "Calculate one worst-case design requirement from a criterion, showing the arithmetic",
                        "List three explicit out-of-scope items"
                    ],
                    lookFor: ["Could a stranger mark each criterion as pass or fail with a measurement?", "Is your worst-case calculation at the hardest end of the range?"],
                    push: "Ask someone to suggest a feature, and decide whether it goes in scope or on the out-of-scope list.",
                    reflect: {
                        question: "What was hardest to pin down?",
                        options: [
                            { label: "Making criteria measurable", next: "Ask of each goal: what would I measure, and what number means pass? A goal with no answer is still a wish." },
                            { label: "Choosing the limits", next: "Limits come from the user's need. Ask what the worst realistic use is, and set the limit there." },
                            { label: "Saying no to things", next: "Every out-of-scope item protects the schedule. Write them down now, while it is easy." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Scoping turns a vague idea into what will exist, for whom, under which limits, and what will not be done.",
        "Acceptance criteria say what is measured, the limit and the conditions. Write them as numbers you can test.",
        "Check each requirement at its worst case: a fixed timer tick is the biggest share of the shortest period, at the top speed."
    ],
    quiz: [
        {
            question: "Your goal is 'a really good display'. What is wrong with it?",
            choices: ["It has no measurable test", "It is too specific", "It has too many numbers"],
            answer: 0,
            explanation: "Two people would disagree on whether it is done."
        },
        {
            question: "A 2 ms timer tick gives 1.06% error at 40 km/h, and your criterion is 1%. What do you change?",
            choices: ["Use a tick of 1.89 ms or finer", "Relax the criterion to 2%", "Measure at 5 km/h instead"],
            answer: 0,
            explanation: "Fix the design to meet the criterion, at the worst-case speed."
        },
        {
            question: "Someone suggests a phone app halfway through your 20-hour project. What protects your schedule?",
            choices: ["It was written down as out of scope", "A bigger reserve", "A faster timer"],
            answer: 0,
            explanation: "A written out-of-scope list lets you point back to it."
        },
        {
            question: "A wheel of 2.1 m turns once every 0.378 s. What is the speed in km/h?",
            choices: ["20", "5.56", "72"],
            answer: 0,
            explanation: "2.1 / 0.378 = 5.56 m/s, times 3.6 is 20 km/h."
        }
    ]
};
