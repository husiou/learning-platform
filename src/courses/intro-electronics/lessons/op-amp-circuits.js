// Unit 6, step 7 of Intro Electronics: op-amps with negative feedback, in the short task-first shape.
// Why the virtual short works, summing, offset and slew rate are in the next lesson.
export const opAmpCircuits = {
    unit: 6,
    order: 7,
    slug: "op-amp-circuits",
    format: "task",
    title: "Op-amp circuits",
    summary: "Negative feedback sets the gain: non-inverting and inverting amplifiers, rail limits and the gain-bandwidth trade-off.",
    minutes: 13,
    lesson: "/lessons/opamp-lab.html",
    sections: [
        {
            heading: "The ideal op-amp with feedback",
            blocks: [
                "An op-amp has two inputs, the inverting (−) and non-inverting (+), and one output. With negative feedback (part of the output fed back to the − input), the output adjusts until the two inputs are almost at the same voltage. Two rules describe an ideal op-amp: no current flows into either input, and the − input sits at the same voltage as the + input (a virtual short). With those rules, the gain follows from the resistors alone.",
                {
                    type: "choice", id: "virtual-short",
                    question: "In an op-amp circuit with negative feedback, the + input is at 0.5 V. Where is the − input, to a good approximation?",
                    choices: ["At 0.5 V, because feedback forces the inputs equal", "At 0 V", "At the output voltage"],
                    answer: 0,
                    feedback: [
                        "",
                        "Nothing holds it at 0 V here. Feedback makes it follow the + input.",
                        "The − input is at the output only in a follower with no divider, and even then it is because the + input is there too."
                    ],
                    explanation: "The very high gain means a tiny input difference gives the whole output, so feedback drives the difference to nearly zero."
                }
            ]
        },
        {
            heading: "Non-inverting and inverting",
            blocks: [
                "In the non-inverting amplifier the signal goes to the + input, and Rf and Rg form a divider from the output to ground with the − input at its middle. For the − input to equal Vin, the output must be Vin × (Rf + Rg) / Rg, so the gain is 1 + Rf / Rg: 11 for 10 kΩ and 1 kΩ, in phase with the input. With Rf = 0 the gain is 1, a buffer that lets a weak source drive a heavy load.",
                { type: "figure", diagram: "opamp-amplifier", caption: "The signal goes to the + input. Rf and Rg form a divider from the output to the − input, which feedback holds equal to Vin." },
                {
                    type: "fill", id: "gain-ni",
                    question: "Rf = 10 kΩ and Rg = 1 kΩ in a non-inverting amplifier. What is the gain? (A number.)",
                    answers: ["11"],
                    hint: "1 + Rf / Rg.",
                    explanation: "1 + 10,000 / 1,000 = 11."
                },
                "In the inverting amplifier the + input is grounded and the signal reaches the − input through Rin, with Rf from the output to the − input. The − input sits at 0 V (virtual ground), so the input current is Vin / Rin. None flows into the op-amp, so all of it goes through Rf, and the output is −Rf × Vin / Rin. The gain is −Rf / Rin.",
                {
                    type: "trace", id: "inv-trace", finish: { step: 1, of: 1 },
                    question: "Inverting amplifier with Rin = 10 kΩ and Rf = 47 kΩ (gain −4.7). Find the input current in µA and the output in volts. The first row is done.",
                    columns: ["Vin (V)", "Input current (µA)", "Vout (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["0.5", "50", "-2.35"],
                        ["1", { answer: "100" }, { answer: "-4.7" }],
                        ["-0.2", { answer: "-20" }, { answer: "0.94" }]
                    ],
                    hint: "Current is Vin / 10 kΩ. The output is −4.7 × Vin.",
                    explanation: "1 V / 10 kΩ = 100 µA and 100 µA × 47 kΩ = 4.7 V, flipped to −4.7 V. For −0.2 V the output is +0.94 V."
                },
                {
                    type: "choice", id: "inverting-sign",
                    question: "An inverting amplifier has Rf = 20 kΩ and Rin = 10 kΩ. A positive 1 V input arrives. What is the output?",
                    choices: ["−2 V", "+2 V", "−0.5 V"],
                    answer: 0,
                    feedback: [
                        "",
                        "An inverting amplifier flips the sign.",
                        "The gain is Rf / Rin, not the other way round."
                    ],
                    explanation: "Gain = −20k / 10k = −2, so 1 V in gives −2 V."
                }
            ]
        },
        {
            heading: "Rails and bandwidth",
            blocks: [
                "No amplifier can output more than its supply allows. With ±12 V supplies a typical op-amp swings to within a volt or two of each rail, say ±10.5 V, and beyond that it clips. The other limit is speed: an op-amp has a roughly fixed gain-bandwidth product (GBW), so bandwidth ≈ GBW / gain. For a 1 MHz part, gain 11 gives 90.9 kHz and gain 100 gives 10 kHz.",
                {
                    type: "trace", id: "clip-trace",
                    question: "Non-inverting amplifier of gain 11 with ±12 V supplies and an output swing of ±10.5 V. Give the output in volts for each input.",
                    columns: ["Vin (V)", "Ideal output (V)", "Actual output (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["0.5", { answer: "5.5" }, { answer: "5.5" }],
                        ["1.5", { answer: "16.5" }, { answer: "10.5" }],
                        ["-2", { answer: "-22" }, { answer: "-10.5" }]
                    ],
                    hint: "Multiply by 11, then limit to ±10.5.",
                    explanation: "1.5 V × 11 = 16.5 V, but it clips at 10.5 V. The largest undistorted input is 10.5 / 11 = 0.95 V."
                },
                {
                    type: "trace", id: "bw-trace",
                    question: "The op-amp has a gain-bandwidth product of 1 MHz. Find the bandwidth in kHz of a non-inverting amplifier for each gain, to one decimal place.",
                    columns: ["Gain", "Bandwidth (kHz)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["11", { answer: "90.9" }],
                        ["100", { answer: "10" }],
                        ["2", { answer: "500" }]
                    ],
                    hint: "1000 kHz divided by the gain.",
                    explanation: "1000 / 11 = 90.9 kHz. 1000 / 100 = 10 kHz. 1000 / 2 = 500 kHz."
                },
                {
                    type: "fill", id: "max-input",
                    question: "With a gain of 11 and a ±10.5 V swing, what is the largest input amplitude, in volts, that is not clipped, to two decimal places? (A number.)",
                    answers: ["0.95"],
                    hint: "10.5 / 11.",
                    explanation: "10.5 / 11 = 0.9545, so 0.95 V."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-opamp-lab", title: "Op-amp lab",
                    goal: "Choose the resistors and signal in the op-amp lab and watch the gain, the clipping at the rails and the fall in bandwidth.",
                    page: "/lessons/opamp-lab.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-opamp", title: "Design a sensor amplifier",
                    brief: "A sensor gives 0 to 40 mV, and your ADC reads 0 to 3.3 V. Design an op-amp stage that makes the best use of the range. Choose a topology and resistors, work out the gain and the biggest output, check the output stays inside the rails of your supply, and check the bandwidth is enough for a signal that changes at 10 kHz using your part's gain-bandwidth product. Build or simulate it and compare.",
                    rules: [
                        "Choose inverting or non-inverting, and say why",
                        "Work out the gain and the largest output, and check it against the rails",
                        "Check GBW / gain against the signal's frequency",
                        "Simulate or build it, and explain any difference from your numbers"
                    ],
                    lookFor: ["Does the largest output sit just under the ADC's maximum?", "Is the bandwidth comfortably above the signal frequency?"],
                    push: "Split the gain over two stages and compare the bandwidth with a single stage.",
                    reflect: {
                        question: "Which limit bit first?",
                        options: [
                            { label: "The supply rails", next: "Check the biggest input you expect against the rails first, because clipping ruins everything after it." },
                            { label: "Bandwidth", next: "Gain and bandwidth trade off. If you need both, split the gain over two stages." },
                            { label: "Neither", next: "Good. Margin on both is the aim. Check it again with the worst-case sensor reading." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "With negative feedback, an ideal op-amp draws no input current and holds its − input equal to its + input. The resistors then set the gain.",
        "Non-inverting gain is 1 + Rf / Rg. Inverting gain is −Rf / Rin. The output clips near the rails, so the biggest undistorted input is the swing divided by the gain.",
        "Bandwidth is about GBW / gain: more gain means less bandwidth."
    ],
    quiz: [
        {
            question: "You need a gain of 11 that does not flip the signal. Which circuit do you build?",
            choices: ["Non-inverting with Rf = 10 kΩ and Rg = 1 kΩ", "Inverting with Rf = 11 kΩ", "A buffer"],
            answer: 0,
            explanation: "1 + 10k / 1k = 11, in phase."
        },
        {
            question: "Your amplifier's output looks flat-topped on loud inputs. What is the cause?",
            choices: ["Clipping at the rails", "Too much bandwidth", "A wrong sign"],
            answer: 0,
            explanation: "The output cannot go beyond the supply."
        },
        {
            question: "You need a gain of 100 over 50 kHz with a 1 MHz GBW part. What do you do?",
            choices: ["Use two stages of about 10", "Use one stage of 100", "Use a smaller resistor"],
            answer: 0,
            explanation: "One stage of 100 gives only 10 kHz, and two stages of 10 give 100 kHz each."
        },
        {
            question: "An inverting amplifier has Rf = 47 kΩ and Rin = 10 kΩ. What is the output for 1 V in?",
            choices: ["−4.7 V", "4.7 V", "−0.21 V"],
            answer: 0,
            explanation: "The gain is −47k / 10k = −4.7."
        }
    ]
};
