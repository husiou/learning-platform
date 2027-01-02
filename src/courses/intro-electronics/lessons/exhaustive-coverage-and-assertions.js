// Unit 7, step 10 of Intro Electronics: why you cannot test everything, coverage and assertions, in the short task-first shape.
export const exhaustiveCoverageAndAssertions = {
    unit: 7,
    order: 10,
    slug: "exhaustive-coverage-and-assertions",
    format: "task",
    title: "Coverage and assertions",
    summary: "Why exhaustive testing runs out, what coverage does and does not prove, and how an assertion catches a bug on the cycle it happens.",
    minutes: 12,
    sections: [
        {
            heading: "Why you cannot test everything",
            blocks: [
                "The cleanest test is exhaustive: try every input and check every output. An 8-bit adder has 2^16 = 65,536 combinations, which a simulator finishes in an instant. But the count doubles with every input bit. A 32-bit adder has 2^64, about 1.8 × 10^19 combinations, which is about 585 years at a billion tests a second. So real verification mixes directed tests (boundaries and corners chosen from the requirement) with random tests (many inputs picked by chance, checked against a reference model).",
                {
                    type: "fill", id: "exhaustive-adder",
                    question: "How many input combinations does an exhaustive test of a 4-bit adder need, with two 4-bit inputs and no carry in? (A whole number.)",
                    answers: ["256"],
                    hint: "Eight input bits in all.",
                    explanation: "2^8 = 256. Small enough to test exhaustively. Each added input bit doubles the work."
                },
                {
                    type: "choice", id: "random-vs-directed",
                    question: "Why are random tests not enough on their own?",
                    choices: [
                        "Chance rarely lands on a specific boundary, so corners need directed tests",
                        "Random tests can never be repeated, even with the same seed",
                        "A simulator is not able to produce random numbers at all"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A seed makes them repeatable. The trouble is what they miss.",
                        "Simulators generate random numbers easily."
                    ],
                    explanation: "Use directed tests for the corners you know matter, and random tests for the interactions you did not think of."
                }
            ]
        },
        {
            heading: "Coverage",
            blocks: [
                "Coverage measures what the tests exercised. Code coverage asks whether every line and branch ran. Functional coverage asks whether every situation in the requirement was seen. A passing run with low coverage tells you little, since the untouched parts could be broken. But high coverage does not prove the design correct either: visiting all 16 values of the saturating counter does not mean a move past 15 was ever tried.",
                {
                    type: "trace", id: "coverage-trace",
                    question: "Consider the 4-bit saturating counter and the buggy copy that wraps to 0 after 15. A test starts with a reset and then applies enabled clock edges. How much of the 16 values does each test visit, and is the bug detected by the final value?",
                    columns: ["Test", "Values visited (of 16)", "Value coverage (%)", "Bug detected by the final value?"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["Reset, then 5 edges", { answer: "6" }, { answer: "37.5" }, { answer: "no" }],
                        ["Reset, then 15 edges", { answer: "16" }, { answer: "100" }, { answer: "no" }],
                        ["Reset, then 16 edges", { answer: "16" }, { answer: "100" }, { answer: "yes" }]
                    ],
                    hint: "Reset counts as visiting 0. The bug shows only once the counter tries to pass 15.",
                    explanation: "5 edges visit 6 values (37.5%) and 15 edges visit all 16 (100%), yet the buggy copy still ends on 15 in both, so it passes. Only the 16th edge shows the difference."
                },
                {
                    type: "choice", id: "coverage-lesson",
                    question: "All 16 values of the counter were visited and the tests passed. What can you conclude?",
                    choices: [
                        "Every value was seen, but not every move between values was tried",
                        "The design is now fully verified and ready to ship",
                        "The design has no bugs, because all the tests passed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Coverage of values is not coverage of transitions, so that overstates it.",
                        "High coverage does not rule out bugs, as the wrapping counter shows."
                    ],
                    explanation: "Coverage of states is not coverage of transitions. Add tests for the moves that matter, and re-run the whole set after every change (a regression)."
                }
            ]
        },
        {
            heading: "Assertions",
            blocks: [
                "A directed test usually checks the final value. An assertion checks a rule on every clock edge, so a bug is caught on the cycle where it happens. For the saturating counter the rule is: when reset is low, the count never goes down. In a testbench it is a comparison of the new count with the previous one after each edge.",
                {
                    type: "fill", id: "assertion-edge",
                    question: "Reset, then enabled edges 1, 2, 3 and onward. On which enabled edge does the rule \"the count never goes down\" first fail for the buggy counter that wraps to 0 after 15? (A whole number.)",
                    answers: ["16"],
                    hint: "The counts after edges 1 to 15 are 1 to 15.",
                    explanation: "Edge 16 sends the counter from 15 to 0, a drop, so the rule fails on edge 16, exactly where the bug is."
                },
                {
                    type: "choice", id: "assert-vs-final",
                    question: "What is the main advantage of an assertion over a check of the final value?",
                    choices: [
                        "It names the cycle where the rule first broke, and saves a search",
                        "It makes the whole simulation run a good deal faster",
                        "It removes the need to write any testbench at all"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Extra checks do not speed a simulation up.",
                        "Assertions live inside a testbench, they do not replace it."
                    ],
                    explanation: "A final-value check says something went wrong at some point. An assertion names the cycle."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-assert", title: "Add assertions and a coverage report",
                    brief: "Take the testbench you wrote for your own design and add two assertions that check a rule on every clock edge, such as a counter that never skips, or an output that is never high while reset is on. Add a simple coverage count (a table of which counter values or states were seen, and which transitions). Plant a bug that only shows on one transition, and show that full value coverage misses it while an assertion catches it on the exact edge.",
                    rules: [
                        "Write two rules in plain words, then as assertions that run every clock edge",
                        "Keep a count of which values and which transitions your tests reached",
                        "Plant a bug that shows on only one transition",
                        "Show that the assertion names the edge where the bug first appears, and that value coverage alone did not"
                    ],
                    lookFor: ["Does the assertion fire on the exact edge where the bug happens?", "Is there a transition your tests never tried?"],
                    push: "Add random inputs checked against a simple reference model, and see if they find the bug.",
                    reflect: {
                        question: "Which tool would you trust most for the next design?",
                        options: [
                            { label: "Assertions", next: "They catch a bug where it happens. Write them while you write the design, when the rules are fresh in your mind." },
                            { label: "Coverage", next: "It tells you what you have not tried. Use it to find gaps, and never as proof of correctness." },
                            { label: "Random tests", next: "They find what you did not think of. Pair them with a reference model so they can tell right from wrong." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Exhaustive testing doubles with every input bit: 256 cases for a 4-bit adder, 2^64 for a 32-bit one. Mix directed tests for corners with random tests against a reference model.",
        "Coverage shows what your tests touched, not that the design is correct. Visiting every value is not the same as trying every transition.",
        "An assertion checks a rule on every clock edge, so it names the cycle where a bug first appears."
    ],
    quiz: [
        {
            question: "Your tests visit every state of a counter and pass, yet a bug ships. What did the tests miss?",
            choices: ["A transition, such as a move past the top", "A state that the counter can reach", "The clock that drives the whole design"],
            answer: 0,
            explanation: "Coverage of values is not coverage of transitions."
        },
        {
            question: "You need to test a 32-bit adder. What approach is realistic?",
            choices: ["Directed corner cases plus random tests", "Every possible input, one after another", "One single test with every input at zero"],
            answer: 0,
            explanation: "2^64 inputs is far too many for an exhaustive test."
        },
        {
            question: "Your design fails somewhere in a long simulation and you cannot find where. What would have helped?",
            choices: ["An assertion on every edge", "A longer clock period", "A bigger counter"],
            answer: 0,
            explanation: "An assertion reports the first cycle where the rule breaks."
        },
        {
            question: "How many combinations does an exhaustive test of a 4-bit adder with two 4-bit inputs need?",
            choices: ["256", "16", "65,536"],
            answer: 0,
            explanation: "2^8 = 256."
        }
    ]
};
