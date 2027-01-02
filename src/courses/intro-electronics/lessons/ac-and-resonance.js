// Unit 5, step 6 of Intro Electronics: AC steady state, in the short task-first shape. Roll-off, Q and AC power moved to the next lesson.
export const acAndResonance = {
    unit: 5,
    order: 6,
    slug: "ac-and-resonance",
    format: "task",
    title: "AC, impedance and resonance",
    summary: "RMS values, reactance, impedance, a low-pass filter and resonance: how circuits behave when the source is a sine wave.",
    minutes: 13,
    sections: [
        {
            heading: "Sine waves and RMS",
            blocks: [
                "An AC source varies as a sine wave, and it repeats f times per second (f in hertz), so the period is T = 1 / f. Because it swings both ways its average is zero, so we describe it by its RMS value, the DC voltage that would heat a resistor equally. For a sine wave, RMS = peak / √2, about 0.707 × peak. Mains '120 V' is RMS: it peaks near 170 V, and at 60 Hz it repeats every 16.7 ms.",
                {
                    type: "fill", id: "peak-of-rms",
                    question: "A signal is 12 V RMS. What is its peak voltage, to the nearest volt? (A number.)",
                    answers: ["17"],
                    hint: "Peak = RMS × 1.414.",
                    explanation: "12 × 1.414 = 16.97, which is 17 V."
                }
            ]
        },
        {
            heading: "Reactance and impedance",
            blocks: [
                "A resistor opposes current equally at every frequency. Capacitors and inductors oppose it by an amount that depends on frequency, called reactance, in ohms. A capacitor has Xc = 1 / (2πfC): it blocks low frequencies and passes high ones. An inductor has XL = 2πfL: the opposite. Resistance and reactance together make impedance, Z. They are 90 degrees apart, so they combine like the sides of a right triangle: |Z| = √(R² + X²).",
                {
                    type: "choice", id: "cap-freq",
                    question: "What happens to a capacitor's reactance as the frequency goes up?",
                    choices: ["It falls, so the capacitor passes high frequencies more easily", "It rises, so it blocks high frequencies", "It does not change"],
                    answer: 0,
                    feedback: [
                        "",
                        "That describes an inductor. A capacitor does the opposite.",
                        "Reactance depends on frequency. Only a resistor is the same at every frequency."
                    ],
                    explanation: "Xc = 1 / (2πfC), so a bigger f gives a smaller Xc."
                },
                {
                    type: "fill", id: "z-rc",
                    question: "A 1 kΩ resistor is in series with a capacitor whose reactance is 1 kΩ at the chosen frequency. What is |Z|, to the nearest ohm? (A number.)",
                    answers: ["1414"],
                    hint: "|Z| = √(R² + X²).",
                    explanation: "√2,000,000 = 1414 Ω. It is not 2000 Ω, because the two do not simply add."
                },
                {
                    type: "choice", id: "z-vs-sum",
                    question: "A 300 Ω resistor is in series with a reactance of 400 Ω. What is |Z|?",
                    choices: ["500 Ω", "700 Ω", "100 Ω"],
                    answer: 0,
                    feedback: [
                        "",
                        "That adds them directly. They are 90 degrees out of step, so they combine as a right triangle.",
                        "Reactance does not subtract from resistance."
                    ],
                    explanation: "√(300² + 400²) = √250,000 = 500 Ω, the classic 3-4-5 triangle."
                }
            ]
        },
        {
            heading: "Filters and resonance",
            blocks: [
                "A resistor and a capacitor in series, with the output across the capacitor, make a low-pass filter. Low frequencies pass, because the capacitor's reactance is large. High ones fall, because it is small. The cutoff frequency fc = 1 / (2πRC) is where the output has dropped to 0.707 of the input. An inductor and capacitor in series have reactances that cancel at the resonant frequency f0 = 1 / (2π√(LC)). There only the resistance is left, so the impedance is smallest and the current largest.",
                { type: "figure", diagram: "lowpass-gain", caption: "The gain is near 1 below the cutoff, 0.707 at it, and keeps falling above it." },
                {
                    type: "fill", id: "cutoff",
                    question: "What is the cutoff frequency, in hertz, of R = 1 kΩ and C = 100 nF, to the nearest hertz? (A number.)",
                    answers: ["1592"],
                    hint: "fc = 1 / (2π × 1000 × 0.0000001).",
                    explanation: "1 / (6.283 × 0.0001) = 1591.5, about 1592 Hz."
                },
                {
                    type: "choice", id: "resonance-z",
                    question: "At the resonant frequency of a series RLC circuit, what is true of the impedance?",
                    choices: [
                        "It is at its smallest, equal to R",
                        "It is at its largest",
                        "It is zero whatever R is"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is parallel resonance. In series, current peaks at resonance.",
                        "The resistance remains, so the impedance equals R, not zero."
                    ],
                    explanation: "XL and Xc cancel, leaving just R."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-ac", title: "Design and predict a filter",
                    brief: "Design a low-pass filter with a cutoff near 1 kHz from standard parts, and a series LC circuit that resonates near 1.6 kHz. Predict the cutoff and the resonant frequency, and the gain of your filter at ten times the cutoff. If you have a signal generator and a scope, or a simulator, sweep the frequency and find where the gain is 0.707 and where the LC peaks.",
                    rules: [
                        "Choose standard R and C for about 1 kHz, and work out fc",
                        "Work out the gain at fc and at ten times fc",
                        "Choose L and C for about 1.6 kHz, and work out f0 and each reactance there",
                        "Measure or simulate the sweep and note how far each prediction is off, and why"
                    ],
                    lookFor: ["Is the measured cutoff close to your prediction, within the tolerance of your parts?", "Does the LC circuit peak near the f0 you calculated?"],
                    push: "Swap the resistor and the capacitor, and describe what kind of filter you now have.",
                    reflect: {
                        question: "What did you learn?",
                        options: [
                            { label: "Part tolerance moves the cutoff", next: "A 10% capacitor moves the cutoff about 10%. If the cutoff matters, use tighter parts or measure them." },
                            { label: "Resonance is sharp", next: "Small changes in L or C move f0 noticeably. That sharpness is what the quality factor, covered next, describes." },
                            { label: "My prediction held", next: "Good. Simple AC formulas are reliable, so you can design on paper and check once on the bench." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "RMS = peak / √2 for a sine wave, and the period is 1 / f. Mains voltage is quoted as RMS.",
        "Reactance depends on frequency: Xc = 1 / (2πfC) falls with frequency and XL = 2πfL rises. With R it gives impedance |Z| = √(R² + X²), not a plain sum.",
        "A series RC low-pass has cutoff fc = 1 / (2πRC), where the gain is 0.707. A series LC resonates at f0 = 1 / (2π√(LC)), where the impedance is smallest."
    ],
    quiz: [
        {
            question: "A 1 µF capacitor and a 1 kΩ resistor form a low-pass filter. What is the cutoff?",
            choices: ["About 159 Hz", "About 1 kHz", "About 16 kHz"],
            answer: 0,
            explanation: "fc = 1 / (2π × 1000 × 0.000001) = 159 Hz."
        },
        {
            question: "You connect a 300 Ω resistor in series with a 400 Ω reactance. What is the impedance?",
            choices: ["500 Ω", "700 Ω", "100 Ω"],
            answer: 0,
            explanation: "They combine as a right triangle, not by addition."
        },
        {
            question: "A series LC circuit is driven at its resonant frequency. What happens to the current?",
            choices: ["It is at its largest", "It is zero", "It is at its smallest"],
            answer: 0,
            explanation: "The reactances cancel, so the impedance is smallest."
        },
        {
            question: "A multimeter reads 12 V on an AC source. What is the peak?",
            choices: ["About 17 V", "About 8.5 V", "12 V"],
            answer: 0,
            explanation: "Meters read RMS, and the peak is RMS × 1.414."
        }
    ]
};
