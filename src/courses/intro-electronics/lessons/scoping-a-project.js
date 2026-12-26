// Unit 8, step 1 of Intro Electronics: turning an idea into a bounded, testable project. The worked example is a
// made-up bicycle speed display; the learner's own capstone choice, scope and criteria are for the unit project.
export const scopingAProject = {
    unit: 8,
    order: 1,
    slug: "scoping-a-project",
    title: "Scoping a project",
    summary: "From a loose idea to a problem statement, measurable acceptance criteria and a time budget that holds up.",
    minutes: 60,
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
            heading: "Prioritising: must, should, could, won't",
            blocks: [
                "Once the goals are written down there are always more of them than hours. Sort every feature into four groups. Must have: without it the project fails its purpose. Should have: important, but the project still works without it. Could have: nice if time is left over. Won't have (this time): written down on purpose, so that nobody expects it. Only the Must group is guaranteed, and the plan has to fit in the hours with the others left out. This is called MoSCoW prioritising, after the capital letters.",
                "For the bicycle speed display, the Musts are the ones the acceptance criteria already name: show the speed within 1%, and run from a battery. A trip distance counter is a Should. A backlight is a Could. Wireless upload to a phone is a Won't, and writing it down protects the schedule when someone suggests it halfway through.",
                {
                    type: "trace", id: "moscow-trace",
                    question: "Sort each feature of the bicycle speed display into Must, Should, Could or Won't, given the criteria above.",
                    columns: ["Feature", "Group"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Show the speed to within 1%", { answer: "Must" }],
                        ["Show the trip distance", { answer: "Should" }],
                        ["Backlight for night riding", { answer: "Could" }],
                        ["Upload rides to a phone over Bluetooth", { answer: "Won't" }]
                    ],
                    hint: "A Must is something the project fails without. A Won't is excluded deliberately.",
                    explanation: "The speed is the purpose, so it is a Must. Trip distance and the backlight are useful extras, in that order. Bluetooth is a project of its own, so for 20 hours it is explicitly out of scope."
                },
                {
                    type: "choice", id: "moscow-purpose",
                    question: "Why write down the Won't-have list instead of just leaving those items off?",
                    choices: [
                        "It records them as deliberately excluded, so they do not creep back in later",
                        "It makes the plan look longer and more impressive to a reader",
                        "It guarantees that they will be built in a later version"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The list is there to protect the schedule, not to pad the document.",
                        "Nothing is promised. The list only says that they are not part of this project."
                    ],
                    explanation: "An item that is not written anywhere gets suggested again and again. Written as out of scope, it can be pointed to when the question returns."
                }
            ]
        },
        {
            heading: "Risks and a reserve",
            blocks: [
                "Some parts of a project are more likely to go wrong than others, and the best time to learn that is at the start. A risk list names each uncertain item, the chance that it goes wrong (a probability from 0 to 1) and the extra hours it would cost. The expected cost, the risk exposure, is probability times hours. Sort the list from largest to smallest and attack the top item first, for instance by building a small test of the riskiest part before designing anything around it.",
                {
                    type: "trace", id: "risk-trace",
                    question: "Calculate the risk exposure of each item, in hours, to one decimal place, then the total.",
                    columns: ["Risk", "Chance of trouble", "Extra hours if it happens", "Exposure (hours)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Sensor signal is noisy", "0.5", "4", { answer: "2.0" }],
                        ["Battery life falls short", "0.2", "6", { answer: "1.2" }],
                        ["Display driver is hard to use", "0.3", "3", { answer: "0.9" }],
                        ["Total", "", "", { answer: "4.1" }]
                    ],
                    hint: "Exposure = chance x hours. Row 1 is 0.5 x 4.",
                    explanation: "0.5 x 4 = 2.0, 0.2 x 6 = 1.2 and 0.3 x 3 = 0.9, totalling 4.1 hours. The noisy sensor is the biggest, so test it first."
                },
                "The expected cost of the risks should not come out of thin air: hold some hours in reserve. A reserve of 15 to 25 percent of the total is a common rule. In a 20-hour project a 20 percent reserve is 4 hours, which leaves 16 hours of planned work, so each part of the plan shrinks by the same factor: 2, 3, 8, 4 and 3 hours become 1.6, 2.4, 6.4, 3.2 and 2.4. If the work will not fit in the smaller plan, it is the scope that must shrink, not the reserve.",
                {
                    type: "fill", id: "reserve-hours",
                    question: "A project has 20 hours in all and keeps a 20% reserve. How many hours are left for planned work? (A whole number.)",
                    answers: ["16"],
                    hint: "20% of 20 hours is 4 hours.",
                    explanation: "20 - 4 = 16 hours for planned work. The reserve is not spare time to spend on extras, it is the buffer that stops one bad surprise from wrecking the plan."
                },
                {
                    type: "fill", id: "scaled-build",
                    question: "The original plan gave 8 hours to building. After the 20% reserve is taken out, the plan is scaled by 0.8. How many hours does building get? (A number.)",
                    answers: ["6.4"],
                    hint: "8 x 0.8.",
                    explanation: "8 x 0.8 = 6.4 hours. If the build cannot be done in 6.4 hours, move a Should or Could feature out rather than eat the reserve."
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
        "Estimate from your own past overruns (11.5 h x 1.6 = 18.4 h), and cut scope, not testing, when it does not fit.",
        "Sort features into Must, Should, Could and Won't. Only the Musts are guaranteed, and the Won't list is written down so that those items stay out.",
        "A risk's exposure is its probability times its extra hours. Attack the largest first, and keep a 15 to 25 percent reserve instead of planning every hour.",
        "If the plan does not fit once the reserve is out, cut scope. Do not spend the reserve."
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
