// Unit 8, step 3 of Intro Electronics: testing a project, collecting evidence and reporting honestly. The worked example
// is the made-up bicycle speed display; the learner's own test plan, evidence and report are for the unit project.
export const testingAndPresenting = {
    unit: 8,
    order: 3,
    slug: "testing-and-presenting",
    title: "Testing, evidence and presenting",
    summary: "Four kinds of tests, results tables that prove a criterion, and a report that states limits and a next step.",
    minutes: 50,
    sections: [
        {
            heading: "Four kinds of tests",
            blocks: [
                {
                    type: "choice", id: "pretest-testing", pretest: true,
                    question: "Before we explain it: your speed display reads correctly at five ordinary speeds. Is the project tested?",
                    choices: [
                        "Not yet: startup, the edges of the range and failures have not been tried",
                        "Yes, five passes is plenty for a simple display",
                        "Yes, because the display looks good at normal speeds"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Five ordinary cases all test the same easy path. Bugs usually sit elsewhere.",
                        "Looks are not evidence. A test compares a result with a stated expectation."
                    ],
                    explanation: "Ordinary cases are only one of four kinds. The others are where projects most often break."
                },
                "A good test plan covers four kinds of behaviour. Normal: typical use. Boundary: the edges of the stated range, and just beyond them. Startup and reset: power on, reset mid-run, no input yet. Failure: missing, noisy or impossible inputs. Each test has a stimulus, an expected result written before you run it, and a pass or fail verdict.",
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
                    hint: "Edges of the range are boundary. Power-on and reset are startup. Broken or missing inputs are failure.",
                    explanation: "Testing at 5 and 45 km/h, either side of the stated range, is boundary testing, and reset belongs with startup. Two tests each of boundary and startup, one each of normal and failure."
                },
                {
                    type: "fill", id: "boundary-count",
                    question: "In the table above, how many tests are boundary tests? (A number.)",
                    answers: ["2"],
                    hint: "Count the rows classified as boundary.",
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
                    hint: "The period rounds to a whole millisecond, then speed = 2.1 / period x 3.6.",
                    explanation: "At 37 km/h the period 204.32 ms rounds to 204 ms, which displays 37.06 km/h, 0.16% high. All four are far inside the ±1% criterion."
                },
                { type: "figure", diagram: "evidence-plot", caption: "Nine test runs plotted against the band the criterion allows. Every point sits near zero." },
                {
                    type: "choice", id: "why-table",
                    question: "Why is a table of true value, measured value and error better evidence than 'it worked'?",
                    choices: [
                        "Anyone can check the numbers against the criterion and repeat the tests",
                        "It is longer, so it looks like more work",
                        "It hides the failures in a table of averages"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Length is not evidence. What matters is that the numbers can be checked.",
                        "A good table shows failures too. That is what makes the rest believable."
                    ],
                    explanation: "Evidence is reproducible and tied to the criterion. A reader can verify it, or re-run it, themselves."
                }
            ]
        },
        {
            heading: "Boundaries and failures",
            blocks: [
                "The speed display has a timeout: if no pulse arrives within 3 seconds it shows 0. That sets the slowest speed it can show. A pulse every 3 s means a speed of 2.1 / 3 x 3.6 = 2.52 km/h. Below that it reads 0, even though the bike is still moving. Whether that is acceptable is a requirement to state, not a bug to hide.",
                {
                    type: "fill", id: "min-readable",
                    question: "What is the slowest speed, in km/h, that still gets a reading before the 3 s timeout? (A number, to two decimal places.)",
                    answers: ["2.52"],
                    hint: "2.1 m in 3 s is 0.7 m/s, then times 3.6.",
                    explanation: "0.7 m/s x 3.6 = 2.52 km/h."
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
                    explanation: "2.5 km/h has a 3024 ms period, just over the timeout, so it shows 0. 2.6 km/h has 2908 ms, just under it. Testing on both sides of a limit finds the exact behaviour."
                },
                {
                    type: "choice", id: "failure-result",
                    question: "In a failure test you unplug the sensor and the display freezes on the last speed. The requirement says it should show 0. What do you record?",
                    choices: [
                        "A failed test, with the cause, and a fix or a stated limitation",
                        "Nothing, since unplugging a sensor is an unusual case",
                        "A pass, because the display did not crash"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Failure tests exist to find exactly this. Skipping the result hides it.",
                        "A pass means the result matched the expectation. Here it did not."
                    ],
                    explanation: "Report it as failed, say why, and fix it or list it as a known limitation. Honest results are worth more than a clean-looking table."
                }
            ]
        },
        {
            heading: "Reporting and presenting",
            blocks: [
                "A short report answers five questions: what was built, what the criteria were, what the evidence shows, what does not work or was not tested, and what comes next. State clearly whether each result came from simulation or from a real measurement, and give enough detail for someone to repeat the tests. A good presentation shows the working demonstration first and the evidence second.",
                {
                    type: "choice", id: "report-claim",
                    question: "Eight of your nine tests pass and one failure test fails. Which summary is most honest and useful?",
                    choices: [
                        "8 of 9 tests pass. The sensor-unplugged test fails (display freezes); fix planned as the next step.",
                        "The project works and all the tests pass.",
                        "The project failed its testing overall."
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
                    hint: "8 / 9 x 100.",
                    explanation: "8 / 9 = 0.889, so 89%. Quote it as 8 of 9: the one failure matters more than the percentage."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Writing the expected result after seeing the output",
                    text: "Write expectations first. Otherwise the test just agrees with whatever happened."
                },
                {
                    type: "note", title: "Only testing the easy cases",
                    text: "Add boundary, startup and failure tests. They find the bugs the ordinary ones miss."
                },
                {
                    type: "note", title: "Hiding a failing test",
                    text: "Report it with its cause and a plan. A clean table with gaps is less credible."
                },
                {
                    type: "note", title: "Not separating simulation from measurement",
                    text: "Say which results came from where. Simulation passing does not prove the hardware works."
                }
            ]
        }
    ],
    recap: [
        "Test four kinds of behaviour: normal, boundary (both sides of each limit), startup and reset, and failure. Write the expected result before you run it.",
        "Prove criteria with a table of true value, measured value, error and verdict. With a 1 ms tick the example errors are about ±0.2%, inside ±1%.",
        "Limits come from design choices: a 3 s timeout means nothing below 2.52 km/h can be shown, so say so.",
        "Report honestly: the counts (8 of 9), the failure and its cause, simulation versus measurement, and a credible next step."
    ],
    quiz: [
        {
            question: "Which test is a boundary test?",
            choices: ["Running at exactly the lowest allowed speed", "Running at a typical speed in the middle of the range", "Switching the device on from cold"],
            answer: 0,
            explanation: "Edges of the stated range."
        },
        {
            question: "When should the expected result be written?",
            choices: ["Before running the test", "After seeing the output", "Never"],
            answer: 0,
            explanation: "Otherwise the test agrees with itself."
        },
        {
            question: "Which kind is 'press reset while at speed'?",
            choices: ["Startup and reset", "Normal", "Boundary"],
            answer: 0,
            explanation: "It tests recovery."
        },
        {
            question: "What does the display show for a true 37 km/h in the example?",
            choices: ["37.06 km/h", "37.00 km/h", "36.5 km/h"],
            answer: 0,
            explanation: "204.32 ms rounds to 204 ms."
        },
        {
            question: "What is the error there?",
            choices: ["About +0.16%", "About -1.6%", "About +1.6%"],
            answer: 0,
            explanation: "(37.06 - 37) / 37."
        },
        {
            question: "What is the slowest speed that avoids the 3 s timeout?",
            choices: ["2.52 km/h", "5 km/h", "1 km/h"],
            answer: 0,
            explanation: "2.1 m in 3 s."
        },
        {
            question: "What does the display show at 2.5 km/h?",
            choices: ["0", "2.5", "2.6"],
            answer: 0,
            explanation: "The period is over 3 s, so it times out."
        },
        {
            question: "A failure test fails. What should you do?",
            choices: ["Report it, with the cause and a plan", "Leave it out, since it was only a failure test", "Mark it as passed and move on to the next test"],
            answer: 0,
            explanation: "Honest evidence is the goal."
        },
        {
            question: "What should a report separate clearly?",
            choices: ["Simulation results and real measurements", "Long sentences and short sentences", "Tables and figures"],
            answer: 0,
            explanation: "They support different claims."
        }
    ]
};
