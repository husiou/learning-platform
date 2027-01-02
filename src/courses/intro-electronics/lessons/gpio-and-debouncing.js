// Unit 7, step 1 of Intro Electronics: reading a button with a pull-up, contact bounce and debouncing, in the short task-first shape.
// Driving outputs, thresholds, port registers and interrupt handlers are in the next lesson.
export const gpioAndDebouncing = {
    unit: 7,
    order: 1,
    slug: "gpio-and-debouncing",
    format: "task",
    title: "GPIO and debouncing",
    summary: "Read a button reliably: pull-up resistors, contact bounce, software debouncing, and polling versus interrupts.",
    minutes: 13,
    lesson: "/lessons/debounce-lab.html",
    sections: [
        {
            heading: "Reading a button",
            blocks: [
                "A general-purpose input/output (GPIO) pin can be an input or an output. An input reads high or low by comparing its voltage to a threshold. To read a button reliably, add a pull-up resistor from the pin to the supply. Released, the resistor holds the pin high. Pressed, the button connects it to ground and it reads low, so the signal is active-low: pressed is 0.",
                {
                    type: "trace", id: "pullup-trace", finish: { step: 1, of: 1 },
                    question: "A pin has a pull-up to 3.3 V. The button, when pressed, connects the pin straight to ground. Fill in the pin reading and the current that flows through the pull-up (in µA for the 45 kΩ internal one, in mA for the 10 kΩ external one). The first row is done.",
                    columns: ["Button", "Pull-up (Ω)", "Pin reads", "Current through pull-up"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["released", "10000", "1", "0"],
                        ["pressed", "10000", "0", { answer: "0.33 mA" }],
                        ["pressed", "45000", "0", { answer: "73 µA" }]
                    ],
                    hint: "Current is 3.3 V divided by the pull-up.",
                    explanation: "3.3 / 10,000 = 0.33 mA and 3.3 / 45,000 = 73 µA. A bigger pull-up wastes less current while pressed, but holds the pin less firmly, so it picks up noise more easily."
                },
                {
                    type: "choice", id: "active-low",
                    question: "With a pull-up, the code reads 0 from the pin. What does that mean?",
                    choices: ["The button is pressed", "The button is released", "The pin is broken"],
                    answer: 0,
                    feedback: [
                        "",
                        "Released, the pull-up holds the pin high, so it reads 1.",
                        "0 is a valid reading for a pressed button."
                    ],
                    explanation: "Pressing connects the pin to ground, so pressed reads 0."
                }
            ]
        },
        {
            heading: "Contact bounce",
            blocks: [
                "A mechanical button does not make or break contact cleanly. The contacts bounce for a few milliseconds, so one press looks like several quick transitions, and a program that counts them sees many presses. The software fix is to accept a new state only after the signal has been the same for N samples in a row. N must be longer than the bounce but shorter than a real press.",
                { type: "figure", diagram: "button-bounce", caption: "One press produces several falling edges. The signal is only trustworthy once it has stayed constant for a while." },
                {
                    type: "fill", id: "edges",
                    question: "The sampled signal of one real press and release contains 6 falling edges (high to low). If your program counts falling edges, how many presses does it report? (A number.)",
                    answers: ["6"],
                    hint: "The program cannot tell a bounce from a press.",
                    explanation: "6, though the user pressed once. That is the bug debouncing fixes."
                },
                {
                    type: "trace", id: "debounce-trace",
                    question: "The same press is processed with different required stable times, sampled at 1 ms. The button was held for about 40 ms. How many presses does each setting report?",
                    columns: ["Samples that must agree (N)", "Presses counted"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", { answer: "6" }],
                        ["3", { answer: "1" }],
                        ["10", { answer: "1" }],
                        ["45", { answer: "0" }]
                    ],
                    hint: "N = 1 is no debounce. N longer than the press is never satisfied.",
                    explanation: "N = 1 counts every edge. N = 3 to 10 reports exactly one press. N = 45 is longer than the 40 ms hold, so the press is never accepted."
                },
                {
                    type: "choice", id: "debounce-pick",
                    question: "The bounce lasts about 7 ms, and fast presses last at least 40 ms. Which debounce time is the best choice?",
                    choices: ["10 to 20 ms", "1 ms", "100 ms"],
                    answer: 0,
                    feedback: [
                        "",
                        "That is shorter than the bounce, so bounces still get through.",
                        "That is longer than a quick press, so quick presses would be missed."
                    ],
                    explanation: "Longer than the bounce with margin, shorter than the shortest real press."
                }
            ]
        },
        {
            heading: "Polling and interrupts",
            blocks: [
                "There are two ways to notice an input. Polling checks the pin in a loop. It is simple, and a regular check provides the sampling a debounce counter needs, but the program must come around often enough. An interrupt makes the hardware stop the main code and run a handler when the pin changes. It reacts at once and frees the main code, but a bouncy edge fires it for every bounce, so it still needs debouncing, for example by starting a timer on the first edge and checking again later.",
                {
                    type: "fill", id: "poll-period",
                    question: "A button press lasts at least 40 ms. If you poll every 10 ms, what is the most polls that could miss it entirely? (A number.)",
                    answers: ["0"],
                    hint: "How many polls fall inside a 40 ms press?",
                    explanation: "A 40 ms press always contains at least 3 polls, so it can never be missed. Polling every 100 ms could miss it."
                },
                {
                    type: "choice", id: "poll-vs-int",
                    question: "A program must read a rarely pressed button but spends most of its time in a long calculation. Which approach reacts fastest without the main code checking?",
                    choices: ["An interrupt on the pin's edge", "Polling once a second", "Polling in a tight loop that does nothing else"],
                    answer: 0,
                    feedback: [
                        "",
                        "That could take up to a second to notice.",
                        "That would react quickly, but the calculation would never run."
                    ],
                    explanation: "The hardware interrupts the calculation only when the pin changes."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-debounce-lab", title: "Debounce lab",
                    goal: "Change the debounce time in the lab and see how many presses are counted for a bouncy button, and when a real press gets lost.",
                    page: "/lessons/debounce-lab.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-debounce", title: "Write a debounced button counter",
                    brief: "Write a program (on a board, or a simulated pin in any language) that counts button presses. First count raw falling edges and press the button ten times, noting the count. Then add a debounce that needs N stable samples, and find the range of N that gives exactly ten. Pick a value with margin, and explain in a sentence why it is neither too short nor too long.",
                    rules: [
                        "Count raw falling edges for ten presses and record the count",
                        "Add an N-sample debounce and try at least four values of N",
                        "Find the range of N that counts exactly ten, and pick a value with margin",
                        "Try a fast double press, and say whether your choice of N handles it"
                    ],
                    lookFor: ["Is the raw count clearly higher than ten?", "Does your chosen N sit well inside the working range?"],
                    push: "Switch from polling to an edge interrupt that starts a timer, and compare the counts.",
                    reflect: {
                        question: "What did the raw count tell you?",
                        options: [
                            { label: "Bounce is real and worse than expected", next: "Buttons differ a lot. Measure your own button and pick N from data, and don't copy a value from somebody else's." },
                            { label: "It was close to ten", next: "Some buttons are clean, but they age. Debounce anyway, because it costs almost nothing." },
                            { label: "It was different each time", next: "Bounce is random, which is why a single fixed delay is risky and a stable-for-N rule is safer." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A pull-up holds a pin high until a button pulls it low, so pressed reads 0 (active-low).",
        "A button bounces for a few milliseconds, so one press looks like several. Accept a state only after N stable samples: longer than the bounce, shorter than a real press.",
        "Polling is simple and samples regularly. An interrupt reacts at once but still needs debouncing."
    ],
    quiz: [
        {
            question: "Your program counts six presses when you pressed once. What is the likely cause?",
            choices: ["Contact bounce with no debouncing", "The pull-up is too large", "The button is active-high"],
            answer: 0,
            explanation: "Each bounce looks like a new press."
        },
        {
            question: "Your debounce needs 50 stable 1 ms samples, and quick taps are never counted. What is wrong?",
            choices: ["N is longer than a quick press", "N is shorter than the bounce", "The pull-up is missing"],
            answer: 0,
            explanation: "A 40 ms tap can never give 50 stable samples."
        },
        {
            question: "A button wired to ground has no pull-up and reads randomly. What fixes it?",
            choices: ["Turn on a pull-up", "Use a faster clock", "Use a longer wire"],
            answer: 0,
            explanation: "The pin needs a defined level when the button is open."
        },
        {
            question: "Your interrupt on a button edge fires several times per press. What do you add?",
            choices: ["Debouncing", "A bigger pull-up", "A second interrupt"],
            answer: 0,
            explanation: "Each bounce is an edge, so the handler needs a debounce."
        }
    ]
};
