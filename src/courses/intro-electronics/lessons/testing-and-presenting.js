// Unit 8, step 3 of Intro Electronics: testing a project, collecting evidence and reporting honestly. The worked example
// is the made-up bicycle speed display; the learner's own test plan, evidence and report are for the unit project.
export const testingAndPresenting = {
    unit: 8,
    order: 3,
    slug: "testing-and-presenting",
    title: "Testing, evidence and presenting",
    summary: "Four kinds of tests, results tables that prove a criterion, and a report that states limits and a next step.",
    minutes: 60,
    sections: [
        {
            heading: "Four kinds of tests",
            blocks: [
                {
                    type: "choice", id: "pretest-testing", pretest: true,
                    question: "Before we explain it: your speed display reads correctly at five ordinary speeds. Is the project tested?",
                    choices: [
                        "Not yet: startup, the edges of the range and failures have not been tried",
                        "Yes, five passes across the range is plenty of evidence already",
                        "Yes, because the display looks good"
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
                        "It is longer, so it looks like a lot more work was done in total",
                        "It hides the failures"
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
                        "Nothing, since unplugging a sensor is an unusual thing to do",
                        "A pass, because it did not crash"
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
            heading: "One reading is not evidence",
            blocks: [
                "Real measurements wobble. A single reading might be a lucky one, so repeat it and report the spread. Take the mean (the sum divided by the number of readings), and the largest deviation from the true value, which is what a criterion such as within 1% really limits. Five readings of the display at a true speed of 20 km/h are 20.0, 20.1, 19.9, 20.0 and 20.1. Their mean is 20.02, the worst reading is 0.1 km/h off, and that is 0.5% of 20, inside the 1% criterion.",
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
                    hint: "The sum is 100.1. The worst reading is the one furthest from 20, which is 19.9 or 20.1.",
                    explanation: "100.1 / 5 = 20.02. The furthest readings are 20.1 and 19.9, each 0.1 away, and 0.1 / 20 = 0.5%. Reporting only the mean would hide the spread."
                },
                {
                    type: "choice", id: "one-reading",
                    question: "A test shows 20.0 km/h on the display for a true speed of 20 km/h, and you stop there. What is wrong with that as evidence?",
                    choices: [
                        "One reading cannot show the spread, so it could be a lucky one",
                        "A reading equal to the true value is suspicious and must be rechecked",
                        "Nothing is wrong, since the reading is within the criterion"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "An exact reading is fine. The trouble is that a single reading is all there is.",
                        "It passes, but with one sample you cannot tell how often it would."
                    ],
                    explanation: "A criterion limits every reading, so you need several, taken more than once and at different times, to see whether the worst one is still inside it."
                }
            ]
        },
        {
            heading: "Does every criterion have a test?",
            blocks: [
                "A test plan can be long and still leave a hole. A traceability table lists each criterion and the tests that check it, so you can see at a glance which criteria have none. Suppose the project has four: C1, speed within 1%. C2, battery life at least 20 days. C3, the display shows 0 after 3 s with no pulse. C4, the display starts at 0 within 1 s of power-on. The plan has four tests: T1, T2 and T3 measure speed at 5, 20 and 40 km/h, and T4 unplugs the sensor and waits 3 s.",
                {
                    type: "trace", id: "trace-matrix",
                    question: "Match each test to the criterion it checks, then count the criteria with no test.",
                    columns: ["Test", "Criterion it checks"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["T1: speed at 5 km/h", { answer: "C1" }],
                        ["T2: speed at 20 km/h", { answer: "C1" }],
                        ["T3: speed at 40 km/h", { answer: "C1" }],
                        ["T4: unplug the sensor and wait 3 s", { answer: "C3" }]
                    ],
                    hint: "T1 to T3 measure speed accuracy. T4 checks what the display does when pulses stop.",
                    explanation: "Three tests check C1 and one checks C3. C2 (battery life) and C4 (start-up) have no test at all."
                },
                {
                    type: "fill", id: "untested-criteria",
                    question: "In the table above, how many of the four criteria have no test? (A whole number.)",
                    answers: ["2"],
                    hint: "Only C1 and C3 appear in the table.",
                    explanation: "C2 and C4, so only 2 of 4 criteria (50%) are covered. The plan needs a battery-current measurement and a power-on test before anyone can say the project passes."
                },
                {
                    type: "choice", id: "extra-tests",
                    question: "Three tests check the same criterion and two criteria have none. What should you do first?",
                    choices: [
                        "Add tests for the uncovered criteria before adding more for C1",
                        "Add a fourth test for C1, since it is the most important",
                        "Remove the uncovered criteria so that the table looks complete"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "C1 already has three tests. More of the same does not close the gaps.",
                        "Dropping a criterion to hide a gap changes the project's promise. Test it or say it was not tested."
                    ],
                    explanation: "A criterion with no test is a claim with no evidence. Cover every criterion at least once before you deepen the ones that are covered."
                }
            ]
        },
        {
            heading: "Planning the talk",
            blocks: [
                "A presentation has a time limit, and the number of slides should follow from it. Reserve time for questions first, then allow about a minute and a half for each slide and a short demonstration. Each slide carries one message, with the claim as its title (the display is within 1% at 40 km/h) and the evidence underneath, not a list of topics. The order that works is the one the report uses: what it does, the demonstration, the evidence, what does not work, and what is next.",
                {
                    type: "fill", id: "slide-count",
                    question: "A 10-minute slot reserves 2 minutes for questions, and each slide takes about 1.5 minutes. How many slides fit, rounding down? (A whole number.)",
                    answers: ["5"],
                    hint: "Speaking time is 8 minutes. 8 / 1.5 = 5.3.",
                    explanation: "8 minutes of speaking at 1.5 minutes each is 5.3, so 5 slides. Going over time is worse than leaving a slide out."
                },
                {
                    type: "choice", id: "slide-title",
                    question: "Which is the best title for a slide showing the accuracy table?",
                    choices: [
                        "The display is within 1% of the true speed from 5 to 40 km/h",
                        "Results",
                        "Accuracy testing, a summary of the measurement tables"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A topic label tells the audience nothing. They have to work out the message for themselves.",
                        "It says what the slide is about, not what it shows."
                    ],
                    explanation: "A title that states the finding gives the audience the message even if they read nothing else. The table beneath is the evidence."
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
                        "8 of 9 pass. Sensor-unplugged fails (display freezes); fix planned.",
                        "The project works perfectly, with every requirement fully met.",
                        "The project failed its testing overall, so it cannot be used."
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
        "Report honestly: the counts (8 of 9), the failure and its cause, simulation versus measurement, and a credible next step.",
        "Repeat measurements and report the mean and the worst deviation. One reading cannot show spread.",
        "A traceability table maps tests to criteria. A criterion with no test is a claim with no evidence, so cover every one before adding more tests to a covered one.",
        "Plan the talk from its time: take out the question time, allow about 1.5 minutes a slide, and give each slide a title that states its finding."
    ],
    quiz: [
        {
            question: "Which test is a boundary test?",
            choices: ["Running at exactly the lowest allowed speed", "Running at a typical speed", "Switching the device on from cold"],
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
            choices: ["Report it, with the cause and a plan", "Leave it out, since it was only a failure test", "Mark it as passed"],
            answer: 0,
            explanation: "Honest evidence is the goal."
        },
        {
            question: "What should a report separate clearly?",
            choices: ["Simulation results and real measurements", "Long and short sentences, for easier reading", "Tables of numbers and figures of graphs"],
            answer: 0,
            explanation: "They support different claims."
        }
    ]
};
