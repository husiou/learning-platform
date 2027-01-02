// Unit 8, step 5 of Intro Electronics: four kinds of tests, results that prove a criterion and testing at boundaries and failures,
// in the short task-first shape. Repeat readings, traceability and the report and talk are in the next lesson.
export const testingAndPresenting = {
    unit: 8,
    order: 5,
    slug: "testing-and-presenting",
    format: "task",
    title: "Testing a project",
    summary: "Plan tests of four kinds, record results in a table that proves a criterion, and test both sides of every limit.",
    minutes: 13,
    sections: [
        {
            heading: "Four kinds of tests",
            blocks: [
                "A good test plan covers four kinds of behaviour. Normal: typical use. Boundary: the edges of the stated range, and just beyond them. Startup and reset: power on, reset mid-run, no input yet. Failure: missing, noisy or impossible inputs. Each test has a stimulus, an expected result written before you run it, and a pass or fail verdict.",
                {
                    type: "choice", id: "pretest-testing", pretest: true,
                    question: "Before we explain it: your speed display reads correctly at five ordinary speeds. Is the project tested?",
                    choices: [
                        "Not yet: ordinary cases are only one of four kinds, and the others are where projects often break",
                        "Yes, five readings are plenty",
                        "Yes, if the readings are all exactly right"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Five readings of the same kind say nothing about the edges, startup or failures.",
                        "Exact readings at ordinary speeds still leave three kinds of behaviour untested."
                    ],
                    explanation: "Ordinary cases are only one of four kinds. The others are where projects most often break."
                },
                {
                    type: "trace", id: "kinds-trace",
                    question: "Classify each test for the speed display as normal, boundary, startup or failure.",
                    columns: ["Test", "Kind"],
                    rowLabels: ["1", "2", "3", "4", "5", "6"],
                    rows: [
                        ["Ride at 25 km/h and read the display", { answer: "normal" }],
                        ["Ride at exactly 5 km/h, the bottom of the range", { answer: "boundary" }],
                        ["Switch on with the wheel stopped", { answer: "startup" }],
                        ["Unplug the sensor while riding", { answer: "failure" }],
                        ["Ride at 45 km/h, just over the stated 40", { answer: "boundary" }],
                        ["Press reset while at speed", { answer: "startup" }]
                    ],
                    hint: "Reset belongs with startup. Tests at the edges of the range are boundary tests.",
                    explanation: "Testing at 5 and 45 km/h, either side of the stated range, is boundary testing, and reset belongs with startup."
                },
                {
                    type: "fill", id: "boundary-count",
                    question: "In the table above, how many tests are boundary tests? (A number.)",
                    answers: ["2"],
                    hint: "Look at the edges of the range.",
                    explanation: "Rows 2 and 5: 5 km/h and 45 km/h."
                }
            ]
        },
        {
            heading: "Results that prove something",
            blocks: [
                "A criterion is proved by a table of measurements, not an impression. The display measures the pulse period in whole 1 ms ticks, so at some speeds it rounds. For each test speed we record what the display should show, what it did show and the error. The criterion is an error within ±1%.",
                {
                    type: "trace", id: "results-trace",
                    question: "The display shows speeds computed from the pulse period in whole milliseconds. For each true speed give the displayed value (two decimal places) and the error as a percentage (two decimal places), and whether it passes ±1%.",
                    columns: ["True speed (km/h)", "Period (ms)", "Displayed (km/h)", "Error (%)", "Pass?"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["13", "581.54", { answer: "12.99" }, { answer: "-0.08" }, { answer: "yes" }],
                        ["25", "302.4", { answer: "25.03" }, { answer: "0.13" }, { answer: "yes" }],
                        ["37", "204.32", { answer: "37.06" }, { answer: "0.16" }, { answer: "yes" }],
                        ["43", "175.81", { answer: "42.95" }, { answer: "-0.11" }, { answer: "yes" }]
                    ],
                    hint: "Round the period to whole ms, then convert it back to a speed.",
                    explanation: "At 37 km/h the period 204.32 ms rounds to 204 ms, which displays 37.06 km/h, 0.16% high. All four are far inside ±1%."
                },
                { type: "figure", diagram: "evidence-plot", caption: "Nine test runs plotted against the band the criterion allows. Every point sits near zero." },
                {
                    type: "choice", id: "why-table",
                    question: "Why is a table of true value, measured value and error better evidence than 'it worked'?",
                    choices: [
                        "A reader can check it against the criterion, and re-run it themselves",
                        "A table looks more professional",
                        "It is shorter than writing a sentence"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Looks are not the point. What matters is that it can be verified.",
                        "It is usually longer. What matters is what it proves."
                    ],
                    explanation: "Evidence is reproducible and tied to the criterion."
                }
            ]
        },
        {
            heading: "Boundaries and failures",
            blocks: [
                "The display shows 0 if no pulse arrives within 3 seconds. That sets the slowest speed it can show: a pulse every 3 s is 2.1 / 3 × 3.6 = 2.52 km/h, and below that it reads 0 even though the bike is moving. Whether that is acceptable is a requirement to state, not a bug to hide. Test on both sides of a limit to find the exact behaviour.",
                {
                    type: "fill", id: "min-readable",
                    question: "What is the slowest speed, in km/h, that still gets a reading before the 3 s timeout? (A number, to two decimal places.)",
                    answers: ["2.52"],
                    hint: "2.1 m in 3 s, times 3.6.",
                    explanation: "0.7 m/s × 3.6 = 2.52 km/h."
                },
                {
                    type: "trace", id: "timeout-trace",
                    question: "Test around the timeout. Give the displayed value, to one decimal place.",
                    columns: ["True speed (km/h)", "Pulse period (ms)", "Displayed (km/h)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["2.5", "3024", { answer: "0" }],
                        ["2.6", "2908", { answer: "2.6" }],
                        ["2", "3780", { answer: "0" }]
                    ],
                    hint: "A period over 3000 ms times out and shows 0.",
                    explanation: "2.5 km/h has a 3024 ms period, just over the timeout, so it shows 0. 2.6 km/h has 2908 ms, just under it."
                },
                {
                    type: "choice", id: "failure-result",
                    question: "In a failure test you unplug the sensor and the display freezes on the last speed. The requirement says it should show 0. What do you record?",
                    choices: [
                        "A failure, with the cause, and either a fix or a listed limitation",
                        "A pass, because the display did not crash",
                        "Nothing, since unplugging a sensor is unfair"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The requirement says 0, so a frozen value does not meet it.",
                        "Failure tests exist to find exactly this kind of behaviour."
                    ],
                    explanation: "Report it as failed, say why, and fix it or list it as a known limitation. Honest results are worth more than a clean-looking table."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-test-plan", title: "Write the test plan for your project",
                    brief: "For your project, write a test plan with at least eight tests covering all four kinds: normal, boundary (both sides of each limit), startup and reset, and failure. For each test write the stimulus and the expected result before you run anything. Then run as many as you can, and record true value, measured value, error and verdict in a table. Include one timeout or limit you found, and write it down as a stated requirement.",
                    rules: [
                        "Write at least eight tests covering all four kinds, with expected results written first",
                        "Test just below and just above at least one limit",
                        "Record results in a table of true value, measured value, error and verdict",
                        "State any limit you discover as a requirement, and not as a hidden bug"
                    ],
                    lookFor: ["Did you write every expected result before you ran the test?", "Does your table let a reader judge each criterion without asking you?"],
                    push: "Plot your errors against the allowed band, as in the evidence plot.",
                    reflect: {
                        question: "Which kind of test found the most?",
                        options: [
                            { label: "Boundary", next: "Boundaries are where designs and assumptions meet. Keep testing just either side of every limit." },
                            { label: "Failure", next: "Real use includes unplugged sensors and bad inputs. The more you test, the fewer surprises later." },
                            { label: "Startup", next: "Power-on and reset states are easy to forget. Test them on every change." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Test four kinds of behaviour: normal, boundary (both sides of each limit), startup and reset, and failure. Write the expected result before you run it.",
        "Prove criteria with a table of true value, measured value, error and verdict. The example errors are about ±0.2%, inside ±1%.",
        "Limits come from design choices: a 3 s timeout means nothing below 2.52 km/h can be shown, so say so."
    ],
    quiz: [
        {
            question: "Your display passes every ordinary test, but it shows a stale speed when the sensor is unplugged. Which kind of test would have caught it?",
            choices: ["A failure test", "A normal test", "A boundary test"],
            answer: 0,
            explanation: "Failure tests remove or corrupt inputs."
        },
        {
            question: "Your stated range is 5 to 40 km/h. Which pair of tests checks its boundaries?",
            choices: ["4 km/h and 41 km/h, or just outside the edges", "20 km/h and 25 km/h", "10 km/h and 30 km/h"],
            answer: 0,
            explanation: "Test at and just beyond each edge."
        },
        {
            question: "You find your display shows 0 below 2.52 km/h. What do you do?",
            choices: ["State it as a requirement", "Hide it", "Test only above 3 km/h"],
            answer: 0,
            explanation: "A limit that is known and stated is honest."
        },
        {
            question: "When do you write the expected result for a test?",
            choices: ["Before running it", "After seeing the output", "Never"],
            answer: 0,
            explanation: "Otherwise the test just agrees with whatever happened."
        }
    ]
};
