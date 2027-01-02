// Unit 8, step 6 of Intro Electronics: repeat readings, traceability, planning the talk and reporting honestly, in the short task-first shape.
export const readingsTraceabilityAndReporting = {
    unit: 8,
    order: 6,
    slug: "readings-traceability-and-reporting",
    format: "task",
    title: "Readings, traceability and reporting",
    summary: "Repeat a measurement and report its spread, check that every criterion has a test, and present the results honestly.",
    minutes: 13,
    sections: [
        {
            heading: "One reading is not evidence",
            blocks: [
                "Real measurements wobble, and a single reading might be a lucky one, so repeat it and report the spread. Take the mean and the largest deviation from the true value, which is what a criterion such as within 1% really limits. Five readings at a true 20 km/h are 20.0, 20.1, 19.9, 20.0 and 20.1. Their mean is 20.02, the worst reading is 0.1 km/h off, and that is 0.5% of 20, inside the 1% criterion.",
                {
                    type: "trace", id: "repeat-trace",
                    question: "Using the five readings 20.0, 20.1, 19.9, 20.0 and 20.1 km/h for a true speed of 20 km/h, complete the summary.",
                    columns: ["Quantity", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Number of readings", "5"],
                        ["Mean (km/h)", { answer: "20.02" }],
                        ["Largest deviation from 20 (km/h)", { answer: "0.1" }],
                        ["Largest error (% of 20)", { answer: "0.5" }]
                    ],
                    hint: "Add them and divide by 5. The furthest readings are 19.9 and 20.1.",
                    explanation: "100.1 / 5 = 20.02. The furthest readings are 20.1 and 19.9, each 0.1 away, and 0.1 / 20 = 0.5%. Reporting only the mean would hide the spread."
                },
                {
                    type: "choice", id: "one-reading",
                    question: "A test shows 20.0 km/h on the display for a true speed of 20 km/h, and you stop there. What is wrong with that as evidence?",
                    choices: [
                        "One reading cannot show the spread of the readings",
                        "Nothing, because it was exactly the right value",
                        "The reading is too accurate for anyone to believe"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "An exact reading might be lucky. The criterion limits every reading, not one.",
                        "Accuracy is not suspicious, but a single value says nothing about spread."
                    ],
                    explanation: "Take several readings, at different times, to see whether the worst one is still inside the criterion."
                }
            ]
        },
        {
            heading: "Does every criterion have a test?",
            blocks: [
                "A test plan can be long and still leave a hole. A traceability table lists each criterion and the tests that check it. Suppose there are four criteria: C1, speed within 1%; C2, battery life at least 20 days; C3, the display shows 0 after 3 s with no pulse; C4, the display starts at 0 within 1 s of power-on. The plan has four tests: T1, T2 and T3 measure speed at 5, 20 and 40 km/h, and T4 unplugs the sensor and waits 3 s.",
                {
                    type: "trace", id: "trace-matrix",
                    question: "Match each test to the criterion it checks.",
                    columns: ["Test", "Criterion it checks"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["T1: speed at 5 km/h", { answer: "C1" }],
                        ["T2: speed at 20 km/h", { answer: "C1" }],
                        ["T3: speed at 40 km/h", { answer: "C1" }],
                        ["T4: unplug the sensor and wait 3 s", { answer: "C3" }]
                    ],
                    hint: "T4 waits 3 s with no pulse.",
                    explanation: "Three tests check C1 and one checks C3. C2 (battery life) and C4 (start-up) have no test at all."
                },
                {
                    type: "fill", id: "untested-criteria",
                    question: "In the table above, how many of the four criteria have no test? (A whole number.)",
                    answers: ["2"],
                    hint: "Which of C1 to C4 never appear?",
                    explanation: "C2 and C4, so only 2 of 4 criteria are covered. The plan needs a battery-current measurement and a power-on test."
                },
                {
                    type: "choice", id: "extra-tests",
                    question: "Three tests check the same criterion and two criteria have none. What should you do first?",
                    choices: [
                        "Write tests for the uncovered criteria before adding more to the covered one",
                        "Add more tests for the covered criterion, since it is important",
                        "Remove the uncovered criteria"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That deepens one claim while two have no evidence at all.",
                        "Dropping a criterion to hide a gap is dishonest."
                    ],
                    explanation: "A criterion with no test is a claim with no evidence. Cover every criterion at least once."
                }
            ]
        },
        {
            heading: "The talk and the report",
            blocks: [
                "A presentation has a time limit, and the number of slides follows from it. Reserve time for questions first, then allow about a minute and a half for each slide. Each slide carries one message, with the claim as its title (the display is within 1% at 40 km/h) and the evidence underneath. A short report answers five questions: what was built, what the criteria were, what the evidence shows, what does not work or was not tested, and what comes next. State whether each result came from simulation or real measurement.",
                {
                    type: "fill", id: "slide-count",
                    question: "A 10-minute slot reserves 2 minutes for questions, and each slide takes about 1.5 minutes. How many slides fit, rounding down? (A whole number.)",
                    answers: ["5"],
                    hint: "8 minutes divided by 1.5.",
                    explanation: "8 minutes of speaking at 1.5 minutes each is 5.3, so 5 slides. Going over time is worse than leaving a slide out."
                },
                {
                    type: "choice", id: "slide-title",
                    question: "Which is the best title for a slide showing the accuracy table?",
                    choices: [
                        "Speed is within 1% across the whole range",
                        "Results",
                        "Testing (table of readings)"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That names a topic and leaves the audience to find the message.",
                        "That also names a topic, with no claim in it."
                    ],
                    explanation: "A title that states the finding gives the audience the message even if they read nothing else."
                },
                {
                    type: "choice", id: "report-claim",
                    question: "Eight of your nine tests pass and one failure test fails. Which summary is most honest and useful?",
                    choices: [
                        "8 of 9 tests pass. The sensor-unplugged test fails (display freezes); fix planned.",
                        "The project works perfectly, and all the tests agree with that.",
                        "The project failed its testing overall, and so is no use."
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is not true, and the failed test will be found by the first reader.",
                        "That ignores the eight working results and says nothing useful."
                    ],
                    explanation: "State the numbers, name the failure and its cause, and give a credible next step."
                },
                {
                    type: "fill", id: "pass-rate",
                    question: "Eight of nine tests pass. What percentage is that, to the nearest whole number? (A number.)",
                    answers: ["89"],
                    hint: "8 / 9 × 100.",
                    explanation: "8 / 9 = 0.889, so 89%. Quote it as 8 of 9: the one failure matters more than the percentage."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-report", title: "Report on your project",
                    brief: "Write a one-page report and a five-slide talk for your project. Include a traceability table listing every criterion against the tests that check it, and write any missing tests. For your key measurement, take at least five readings and report the mean and the largest deviation. The report must answer five questions: what you built, the criteria, the evidence, what does not work or was not tested, and what comes next. Say for each result whether it came from simulation or measurement.",
                    rules: [
                        "Make a traceability table, and find and close at least one gap",
                        "Take five or more readings of one measurement, and report the mean and worst deviation",
                        "Answer the five report questions in a page, stating simulation versus measurement",
                        "Write five slides, each with a claim as its title and evidence beneath it"
                    ],
                    lookFor: ["Does every criterion have at least one test and a verdict?", "Would a stranger know exactly what was and was not verified?"],
                    push: "Give the talk to someone and ask them to say back your three main claims.",
                    reflect: {
                        question: "What was hardest to write honestly?",
                        options: [
                            { label: "What does not work", next: "Naming the failure with its cause and a next step makes the rest of the report more credible." },
                            { label: "What was not tested", next: "Gaps are normal. Listing them is what lets a reader trust the rest." },
                            { label: "Claims with evidence", next: "Every claim should point to a number. If it does not, either measure it or soften the claim." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Repeat measurements and report the mean and the worst deviation. One reading cannot show spread.",
        "A traceability table maps tests to criteria. A criterion with no test is a claim with no evidence, so cover every one first.",
        "Report honestly: the counts (8 of 9), the failure and its cause, simulation versus measurement, and a credible next step."
    ],
    quiz: [
        {
            question: "You took one reading, and it was exactly right. Is the criterion proved?",
            choices: ["No, take several and report the spread", "Yes, because exact is the best possible", "Only if the error is below one percent"],
            answer: 0,
            explanation: "A criterion limits every reading."
        },
        {
            question: "Your traceability table shows a criterion with no test. What do you do first?",
            choices: ["Write a test for it", "Remove the criterion", "Add more tests elsewhere"],
            answer: 0,
            explanation: "A claim with no evidence needs a test."
        },
        {
            question: "You have a 12-minute slot with 3 minutes for questions, at 1.5 minutes per slide. How many slides?",
            choices: ["6", "8", "9"],
            answer: 0,
            explanation: "9 minutes / 1.5 = 6."
        },
        {
            question: "One of nine tests fails. What do you write in the report?",
            choices: ["8 of 9 pass, plus the failure and its cause", "All of the tests pass, so say so", "The whole project failed its testing"],
            answer: 0,
            explanation: "State the numbers, name the failure, give a next step."
        }
    ]
};
