// Unit 6, step 4 of Intro Electronics: op-amps with negative feedback. Worked numbers only; the learner's own
// signal stage, operating-point check and bandwidth analysis are for the unit project.
export const opAmpCircuits = {
    unit: 6,
    order: 4,
    slug: "op-amp-circuits",
    title: "Op-amp circuits",
    summary: "Negative feedback sets the gain: inverting and non-inverting amplifiers, rail limits and the gain-bandwidth trade-off.",
    minutes: 50,
    lesson: "/lessons/opamp-lab.html",
    sections: [
        {
            heading: "The ideal op-amp with feedback",
            blocks: [
                {
                    type: "choice", id: "pretest-opamp", pretest: true,
                    question: "Before we explain it: an op-amp has enormous gain, often a million, on the difference between its two inputs. If you simply connected it with no feedback and gave it a 1 mV input difference, what would the output do?",
                    choices: [
                        "Slam against one of the supply rails",
                        "Settle at exactly 1000 V",
                        "Stay at 0 V"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It cannot exceed the supply voltages it is powered from.",
                        "A 1 mV difference times a gain of a million would be 1000 V of output wanted, so it cannot stay at zero."
                    ],
                    explanation: "The wanted output is far past the supply, so the output saturates at a rail. That is why op-amps are almost always used with negative feedback."
                },
                "An op-amp has two inputs, the inverting (−) and non-inverting (+), and one output. With negative feedback (part of the output fed back to the − input), the output adjusts until the two inputs are almost at the same voltage. Two simple rules then describe an ideal op-amp: no current flows into either input, and the − input sits at the same voltage as the + input (a virtual short). With those two rules, the gain follows from the resistors alone.",
                {
                    type: "choice", id: "virtual-short",
                    question: "In an op-amp circuit with negative feedback, the + input is at 0.5 V. Where is the − input, to a good approximation?",
                    choices: ["At 0.5 V, because feedback forces the inputs equal", "At 0 V", "At the output voltage"],
                    answer: 0,
                    feedback: [
                        "",
                        "The inputs are driven to the same voltage, not to ground.",
                        "The output may be far from either input. Feedback only makes the inputs match."
                    ],
                    explanation: "The very high gain means a tiny input difference gives the whole output, so feedback drives the difference to nearly zero."
                }
            ]
        },
        {
            heading: "Non-inverting amplifier",
            blocks: [
                { type: "figure", diagram: "opamp-amplifier", caption: "The signal goes to the + input. Rf and Rg form a divider from the output to the − input, which feedback holds equal to Vin." },
                "The divider Rf, Rg is connected from the output to ground, with the − input at its middle. For the − input to equal Vin, the output must be Vin x (Rf + Rg) / Rg. So the gain is 1 + Rf / Rg. With Rf = 10 kΩ and Rg = 1 kΩ, the gain is 11. The output is in phase with the input.",
                {
                    type: "fill", id: "gain-ni",
                    question: "Rf = 10 kΩ and Rg = 1 kΩ in a non-inverting amplifier. What is the gain? (A number.)",
                    answers: ["11"],
                    hint: "1 + 10/1.",
                    explanation: "1 + 10,000 / 1,000 = 11."
                },
                {
                    type: "choice", id: "buffer",
                    question: "If Rf is a plain wire (0 Ω) and Rg is removed, what is the gain?",
                    choices: ["1, a buffer", "0", "Infinite"],
                    answer: 0,
                    feedback: [
                        "",
                        "The output follows the input, so the gain is not zero.",
                        "Feedback fixes the gain at exactly 1 with a short."
                    ],
                    explanation: "1 + 0 / infinity = 1. The output equals the input, but it can drive a heavier load than the source could. That is a buffer."
                }
            ]
        },
        {
            heading: "Inverting amplifier",
            blocks: [
                "In the inverting amplifier the + input goes to ground, and the signal arrives at the − input through Rin, with Rf from the output to the − input. The − input sits at 0 V (virtual ground), so the input current is Vin / Rin. None flows into the op-amp, so all of it goes through Rf, where it drops Rf x Vin / Rin. The output is the negative of that: gain = −Rf / Rin.",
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
                    hint: "Current = Vin / 10k. Vout = −4.7 x Vin.",
                    explanation: "1 V / 10 kΩ = 100 µA and 100 µA x 47 kΩ = 4.7 V, flipped to −4.7 V. For −0.2 V the output is +0.94 V."
                },
                {
                    type: "choice", id: "inverting-sign",
                    question: "An inverting amplifier has Rf = 20 kΩ and Rin = 10 kΩ. A positive 1 V input arrives. What is the output?",
                    choices: ["−2 V", "+2 V", "−0.5 V"],
                    answer: 0,
                    feedback: [
                        "",
                        "The inverting amplifier flips the sign.",
                        "That would be Rin / Rf. The gain is Rf / Rin."
                    ],
                    explanation: "Gain = −20k / 10k = −2, so 1 V in gives −2 V."
                }
            ]
        },
        {
            heading: "Rails and bandwidth",
            blocks: [
                "No amplifier can output more than its supply allows. With ±12 V supplies, a typical op-amp output swings to within a volt or two of each rail, say ±10.5 V. Beyond that the output clips. The second limit is speed. An op-amp has a roughly fixed gain-bandwidth product (GBW), so the more gain you ask of it, the less bandwidth you get: bandwidth = GBW / gain, for a non-inverting amplifier. (For an inverting one, divide by 1 + Rf / Rin instead, because the feedback network attenuates the same way. An inverting gain of -10 has the same bandwidth as a non-inverting gain of 11.) For a 1 MHz GBW part, gain 1 gives 1 MHz, gain 11 gives 90.9 kHz, and gain 100 gives 10 kHz.",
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
                    hint: "Ideal = 11 x Vin. The real output cannot pass ±10.5 V.",
                    explanation: "1.5 V x 11 = 16.5 V, but it clips at 10.5 V. The largest undistorted input is 10.5 / 11 = 0.95 V."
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
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Mixing up the two gain formulas",
                    text: "Non-inverting is 1 + Rf / Rg and never below 1. Inverting is −Rf / Rin and can be smaller than 1."
                },
                {
                    type: "note", title: "Forgetting the rails",
                    text: "The output cannot go beyond the supply. Check the biggest input you expect against the rail limit."
                },
                {
                    type: "note", title: "Using too much gain in one stage",
                    text: "Bandwidth falls as gain rises. Two stages of gain 10 beat one stage of gain 100."
                },
                {
                    type: "note", title: "Positive feedback by mistake",
                    text: "If the feedback goes to the + input, the output runs to a rail. Negative feedback goes to the − input."
                }
            ]
        }
    ],
    recap: [
        "With negative feedback, an ideal op-amp draws no input current and holds its − input equal to its + input. The resistors then set the gain.",
        "Non-inverting gain is 1 + Rf / Rg (11 for 10 kΩ and 1 kΩ). Inverting gain is −Rf / Rin (−4.7 for 47 kΩ and 10 kΩ).",
        "The output clips near the supply rails, so the biggest undistorted input is the swing divided by the gain.",
        "Bandwidth is about GBW / gain: more gain means less bandwidth."
    ],
    quiz: [
        {
            question: "What does negative feedback do to the op-amp's input voltage difference?",
            choices: ["Drives it close to zero", "Makes it as large as possible", "Doubles it"],
            answer: 0,
            explanation: "Feedback makes the inputs nearly equal."
        },
        {
            question: "What is the non-inverting gain with Rf = 10 kΩ and Rg = 1 kΩ?",
            choices: ["11", "10", "9"],
            answer: 0,
            explanation: "1 + 10 = 11."
        },
        {
            question: "What is the inverting gain with Rf = 47 kΩ and Rin = 10 kΩ?",
            choices: ["−4.7", "4.7", "−0.21"],
            answer: 0,
            explanation: "−47 / 10 = −4.7."
        },
        {
            question: "An inverting amplifier of gain −4.7 gets 1 V. What is the output?",
            choices: ["−4.7 V", "4.7 V", "−1 V"],
            answer: 0,
            explanation: "1 x −4.7."
        },
        {
            question: "What input current flows for 0.5 V into 10 kΩ?",
            choices: ["50 µA", "5 mA", "500 µA"],
            answer: 0,
            explanation: "0.5 / 10,000 = 50 µA."
        },
        {
            question: "Gain 11, ±10.5 V swing, input 1.5 V. What is the output?",
            choices: ["10.5 V", "16.5 V", "12 V"],
            answer: 0,
            explanation: "It clips at the swing limit."
        },
        {
            question: "What is the largest unclipped input for a gain of 11 and a ±10.5 V swing?",
            choices: ["About 0.95 V", "About 1.5 V", "About 10.5 V"],
            answer: 0,
            explanation: "10.5 / 11 = 0.95."
        },
        {
            question: "A 1 MHz GBW op-amp is set to a gain of 100. What is its bandwidth?",
            choices: ["10 kHz", "100 kHz", "1 MHz"],
            answer: 0,
            explanation: "1 MHz / 100 = 10 kHz."
        },
        {
            question: "What is the gain of a voltage follower (buffer)?",
            choices: ["1", "0", "10"],
            answer: 0,
            explanation: "The output equals the input."
        }
    ]
};
