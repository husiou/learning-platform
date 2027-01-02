// Unit 8, step 4 of Intro Electronics: an error budget and commits as checkpoints, in the short task-first shape.
export const errorBudgetAndCheckpoints = {
    unit: 8,
    order: 4,
    slug: "error-budget-and-checkpoints",
    format: "task",
    title: "Error budget and checkpoints",
    summary: "Share a 1% accuracy requirement among its error sources, combine them honestly, and use commits to return to the last good step.",
    minutes: 12,
    sections: [
        {
            heading: "An error budget",
            blocks: [
                "A requirement such as speed within 1% has to be shared among the things that cause error. List each source, work out its size as a percentage, and combine them. At 40 km/h (a 189 ms period): the 1 ms timer tick can misplace the period by one tick, 1 / 189 = 0.53%. The rider enters the wheel circumference to the nearest 10 mm out of 2100 mm, 0.48%. A 50 ppm crystal is 0.005%. Adding them assumes every error is worst in the same direction at once: 0.53 + 0.48 + 0.005 = 1.01%, just over the limit. Independent errors rarely line up, so engineers also use the root of the sum of squares (RSS): 0.71%. For a safety limit, use the sum. For a typical-performance claim, RSS is fair if you say so.",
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
                    hint: "50 ppm is 0.005%, which rounds to 0.01. Sum them, then square, add and root.",
                    explanation: "0.529 + 0.476 + 0.005 = 1.010%, so the worst case just misses 1%. The RSS is sqrt(0.280 + 0.227 + 0.000025) = 0.71%, which meets it."
                },
                {
                    type: "fill", id: "finer-tick",
                    question: "To bring the worst case well under 1%, the timer tick is made 0.5 ms. What is the tick error at the 189 ms period, in percent, to two decimal places? (A number.)",
                    answers: ["0.26"],
                    hint: "0.5 / 189.",
                    explanation: "0.5 / 189 = 0.265%. The new worst case is 0.265 + 0.476 + 0.005 = 0.75%, so a design change that costs almost nothing fixes the budget."
                },
                {
                    type: "choice", id: "biggest-error",
                    question: "Which error source should you reduce first to improve the budget?",
                    choices: [
                        "The largest ones: the timer tick at 0.53% or the circumference at 0.48%",
                        "The crystal clock, since it is the most precise part of all",
                        "All of the sources equally, so nobody is left out"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The crystal is already tiny, so improving it changes nothing.",
                        "Effort spent on the small sources is wasted."
                    ],
                    explanation: "The budget shows where the money is. Halving the 0.005% crystal error changes nothing, while halving the 0.53% tick error changes everything."
                }
            ]
        },
        {
            heading: "Commits as checkpoints",
            blocks: [
                "Building in increments only works if you can return to the last good step, and version control gives you that. Make a commit each time an increment passes its test, with a message that says what was added, such as Add speed arithmetic and test it at 5, 20 and 40 km/h. If a new step breaks something, you can compare against the last commit and see exactly what changed. If it is a mess, you can go back and try again. And the history is the story of the project that a reader, or you in a month, can follow.",
                {
                    type: "choice", id: "when-to-commit",
                    question: "When is the best time to make a commit in an incremental build?",
                    choices: [
                        "When an increment passes its test, so it is a state you trust",
                        "Only once, at the very end of the whole project",
                        "Whenever you have typed a lot, even if it is broken"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Then there is nothing to go back to when step 5 breaks.",
                        "A broken commit is a checkpoint you cannot trust."
                    ],
                    explanation: "Each commit should be a state you trust. Then when step 5 breaks, step 4 is one command away."
                },
                {
                    type: "choice", id: "broke-last-step",
                    question: "After adding the debouncing step, the speed readings are wrong at every speed. What is the most useful first move?",
                    choices: [
                        "Compare against the last commit and review what changed",
                        "Rewrite the whole program from a blank page",
                        "Change the timer tick to a much finer value"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That throws away everything that worked.",
                        "The timer passed its test earlier, so it is not the first suspect."
                    ],
                    explanation: "The last increment is the first suspect, since everything before it passed. Reviewing the difference narrows the search to a few lines (and if they look fine, suspect that the new step exposed an older bug)."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-error-budget", title: "Build an error budget and a commit log",
                    brief: "For the most demanding criterion of your project, list every source of error (at least three), work out each as a percentage at the worst case, and combine them both by the sum and by RSS. Say which combination you would use for your claim and why, and what single change would help most. Then, as you build the first increments, make a commit each time one passes its test, with a message that says what was added, and keep the log.",
                    rules: [
                        "List three or more error sources with size and percentage at the worst case",
                        "Combine them by the sum and by RSS, and say which you would quote",
                        "Name the single change that would cut the budget most",
                        "Keep a commit log with one commit per tested increment and clear messages"
                    ],
                    lookFor: ["Does the largest source match where you would spend effort first?", "Could a stranger follow what you built from the commit messages alone?"],
                    push: "Break a later increment on purpose and use the commit history to find the change that did it.",
                    reflect: {
                        question: "What did the budget change about your plan?",
                        options: [
                            { label: "A finer measurement", next: "Where one source dominates, a better measurement there buys the most." },
                            { label: "A relaxed criterion", next: "If the budget cannot meet it, renegotiating the criterion early, with evidence, is better than failing it late." },
                            { label: "Nothing, the margin was fine", next: "Good. Record the margin so you notice if a later change uses it up." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "An error budget shares a requirement among its sources. Adding is pessimistic and safe, RSS is more typical, and you should say which you use.",
        "Work on the largest source first, because shrinking a tiny one changes nothing.",
        "Commit each time an increment passes its test, so the last good step is always one command away."
    ],
    quiz: [
        {
            question: "Your worst-case error sum is 1.01% against a 1% limit, and RSS gives 0.71%. It is a safety limit. What do you quote?",
            choices: ["The sum, and fix the design", "RSS only, because it is smaller", "Neither, because limits are guesses"],
            answer: 0,
            explanation: "For a safety limit, use the pessimistic sum."
        },
        {
            question: "One error source is 0.53% and another is 0.005%. Which do you improve first?",
            choices: ["The 0.53% one", "The 0.005% one", "Either"],
            answer: 0,
            explanation: "The largest source dominates the budget."
        },
        {
            question: "Your last step broke the program. What is the first thing to do?",
            choices: ["Compare with the last commit", "Rewrite everything", "Delete the history"],
            answer: 0,
            explanation: "The last increment is the first suspect."
        },
        {
            question: "You have typed a lot, but the code fails its test. Should you commit?",
            choices: ["No, wait until it passes", "Yes, so you have a backup", "Only on Fridays"],
            answer: 0,
            explanation: "Commits should be states you trust."
        }
    ]
};
