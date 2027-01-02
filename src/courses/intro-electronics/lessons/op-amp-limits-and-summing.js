// Unit 6, step 8 of Intro Electronics: why the virtual short works, comparators, summing, offset and slew rate, in the short task-first shape.
export const opAmpLimitsAndSumming = {
    unit: 6,
    order: 8,
    slug: "op-amp-limits-and-summing",
    format: "task",
    title: "Op-amp limits and summing",
    summary: "Why the virtual short is a good approximation, the comparator, summing several signals, and the offset and slew-rate limits.",
    minutes: 12,
    sections: [
        {
            heading: "Why the virtual short works",
            blocks: [
                "The two rules follow from the op-amp's enormous open-loop gain A, typically 100,000 or more: the output is A times the difference between the inputs. With negative feedback the output settles where a tiny difference produces exactly the output needed. Without feedback the same gain is no help: a difference of a fraction of a millivolt drives the output to a rail. That is a comparator, which tells you which input is higher and only ever sits at one rail or the other.",
                {
                    type: "fill", id: "virtual-short-size",
                    question: "An op-amp with an open-loop gain of 100,000 produces a 5 V output. How big is the voltage difference between its two inputs, in microvolts? (A whole number.)",
                    answers: ["50"],
                    hint: "5 / 100,000 volts.",
                    explanation: "5 / 100,000 = 0.00005 V, which is 50 µV, so treating the two inputs as equal is an excellent approximation."
                },
                {
                    type: "choice", id: "open-loop",
                    question: "An op-amp has no feedback, its + input is at 1.001 V and its − input at 1.000 V. Its open-loop gain is 100,000. What is the output?",
                    choices: [
                        "The positive rail, because the gain asks for 100 V",
                        "1 mV, since the difference is 1 mV",
                        "0 V, since the inputs are almost equal"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The difference is 1 mV, but it is multiplied by the gain, not passed through.",
                        "Being almost equal is not enough. Even a tiny difference is multiplied enormously."
                    ],
                    explanation: "The ideal result would be 100 V, which is impossible, so the output saturates at the positive rail. This is how a comparator works."
                }
            ]
        },
        {
            heading: "Summing signals",
            blocks: [
                "The virtual ground in the inverting amplifier lets you add signals. Each input goes through its own resistor to the − input, which sits at 0 V, so each contributes Vk / Rk, and the currents add and flow through Rf: Vout = −Rf × (V1 / R1 + V2 / R2 + …). With equal resistors it is the negative of the sum. This is the basis of audio mixers and digital-to-analogue converters.",
                {
                    type: "trace", id: "sum-trace",
                    question: "A summing amplifier has Rf = 10 kΩ. Find the output for each case, in volts.",
                    columns: ["R1", "R2", "V1", "V2", "Vout (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["10 kΩ", "10 kΩ", "1", "2", { answer: "-3" }],
                        ["10 kΩ", "20 kΩ", "1", "2", { answer: "-2" }],
                        ["5 kΩ", "10 kΩ", "0.5", "-1", { answer: "0" }]
                    ],
                    hint: "Each input's weight is Rf / Rk.",
                    explanation: "Row 1: −(1 + 2) = −3 V. Row 2: −(1 + 2 / 2) = −2 V. Row 3: −(1 − 1) = 0 V. A smaller resistor means a louder input."
                }
            ]
        },
        {
            heading: "Offset and slew rate",
            blocks: [
                "A real op-amp has a small input offset voltage, typically 1 mV or less, as if a tiny battery sat at one input. The amplifier multiplies it by the same gain as the signal, so offset matters most at high gain. It also has a slew rate, the fastest the output can change. A sine of amplitude Vp at frequency f has a steepest slope of 2π f Vp, so a large, fast signal can ask for more than the amplifier can deliver, and the sine turns into a triangle.",
                {
                    type: "fill", id: "offset-error",
                    question: "An op-amp with a 1 mV input offset is used in a non-inverting amplifier of gain 101. How big is the resulting error at the output, in millivolts? (A whole number.)",
                    answers: ["101"],
                    hint: "Offset × gain.",
                    explanation: "1 mV × 101 = 101 mV, about a tenth of a volt of error with no signal at all."
                },
                {
                    type: "fill", id: "slew-limit",
                    question: "An op-amp has a slew rate of 0.5 V/µs. What is the highest frequency, in kHz, at which it can output a 10 V amplitude sine wave? Use f = slew rate / (2π × Vp). (To one decimal place.)",
                    answers: ["8.0", "7.96", "8"],
                    hint: "500,000 V/s divided by 2π × 10.",
                    explanation: "500,000 / (2π × 10) = 7958 Hz, about 8.0 kHz. Above that the sine turns into a triangle, even though the small-signal bandwidth may be much higher."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-mixer", title: "Design a two-channel mixer",
                    brief: "Design a summing amplifier that mixes a microphone (about 20 mV peak) and a line signal (about 1 V peak) into one output that peaks near 2 V. Choose Rf and each input resistor so each channel has the weight you want, and check the output stays within your rails. Then find the slew-rate-limited frequency for a 2 V peak signal on your op-amp, and the offset error at your gain. Simulate it and compare the output with your prediction.",
                    rules: [
                        "Choose Rf and the two input resistors, and work out each channel's gain",
                        "Predict the output for both inputs at once, and check it against the rails",
                        "Work out the offset error at the output and the highest frequency at which a 2 V peak signal is not slew-limited",
                        "Simulate it and compare, explaining any difference"
                    ],
                    lookFor: ["Does each channel's gain match what you intended?", "Is the slew-limited frequency above the top of the audio range, 20 kHz?"],
                    push: "Add a third input with a gain of −0.5 and predict the new output before you simulate it.",
                    reflect: {
                        question: "What would you change if the output distorted?",
                        options: [
                            { label: "Reduce the gain", next: "Clipping and slewing both ease with a smaller output swing. Lowering the gain is the first thing to try." },
                            { label: "A faster op-amp", next: "If the signal is near the slew limit, a faster part helps. Read the slew rate and the GBW in the datasheet." },
                            { label: "Check the rails", next: "A supply too close to the output swing clips it. Check the biggest sum you expect against the rails." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "The virtual short follows from the huge open-loop gain: with 5 V out and a gain of 100,000, the input difference is only 50 µV. Without feedback the same gain makes a comparator.",
        "A summing amplifier gives Vout = −Rf × (V1 / R1 + V2 / R2 + …). Smaller input resistors weigh louder.",
        "Input offset is multiplied by the gain, and the slew rate caps the frequency of large signals at slew rate / (2π × Vp)."
    ],
    quiz: [
        {
            question: "You want a circuit that tells you whether a sensor voltage is above a threshold. Which do you use?",
            choices: ["An op-amp with no feedback, as a comparator", "An op-amp with negative feedback", "A buffer"],
            answer: 0,
            explanation: "Open loop, the output goes to one rail or the other."
        },
        {
            question: "Your high-gain amplifier shows 100 mV at the output with no input signal. What is the likely cause?",
            choices: ["Input offset multiplied by the gain", "Slew rate", "Too little bandwidth"],
            answer: 0,
            explanation: "A 1 mV offset at a gain of 100 gives 100 mV."
        },
        {
            question: "You mix two signals with equal input resistors and Rf. What is the output?",
            choices: ["The negative of the sum", "The sum", "The average"],
            answer: 0,
            explanation: "The inverting summer gives −(V1 + V2)."
        },
        {
            question: "Your loud 20 kHz sine comes out as a triangle. What is the cause?",
            choices: ["The slew rate is too low", "The gain is too low", "The supply is too high"],
            answer: 0,
            explanation: "The output cannot change fast enough for a large, fast signal."
        }
    ]
};
