// Unit 5, step 7 of Intro Electronics: decibels and roll-off, high-pass filters, quality factor and AC power.
export const rollOffQAndAcPower = {
    unit: 5,
    order: 7,
    slug: "roll-off-q-and-ac-power",
    format: "task",
    title: "Roll-off, Q and AC power",
    summary: "Decibels and roll-off, choosing a filter for a job, how sharp a resonance is, and real against apparent power.",
    minutes: 12,
    sections: [
        {
            heading: "Decibels and roll-off",
            blocks: [
                "A decibel writes a voltage ratio on a log scale: dB = 20 × log₁₀(Vout / Vin). A factor of 10 is 20 dB, and the 0.707 at the cutoff is about −3 dB. Far from the cutoff, a first-order filter falls 20 dB per decade: a 1 kHz low-pass is −20 dB at 10 kHz and −40 dB at 100 kHz. Swap the resistor and capacitor and you get a high-pass filter, which blocks low frequencies and passes high ones, with the same cutoff.",
                {
                    type: "fill", id: "rolloff-db",
                    question: "A low-pass filter has fc = 1 kHz. What is its gain at 10 kHz, in decibels? (A whole number.)",
                    answers: ["-20"],
                    hint: "One decade above the cutoff falls 20 dB.",
                    explanation: "The gain is about 0.1, which is −20 dB."
                },
                {
                    type: "choice", id: "highpass-use",
                    question: "A microphone signal has an unwanted 50 Hz hum, and the voice is above 300 Hz. Which filter removes the hum?",
                    choices: [
                        "A high-pass filter with its cutoff between them, such as 150 Hz",
                        "A low-pass filter with its cutoff between them, such as 150 Hz",
                        "A low-pass filter with its cutoff well above the voice, such as 5 kHz"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A low-pass keeps the low frequencies, so it would keep the hum and remove the voice.",
                        "That would pass the hum as well, since 50 Hz is far below 5 kHz."
                    ],
                    explanation: "The wanted signal is higher than the unwanted one, so pass the high frequencies and block the low ones."
                }
            ]
        },
        {
            heading: "Q and bandwidth",
            blocks: [
                "The quality factor of a series RLC circuit is Q = X0 / R, where X0 is the reactance of L or C at resonance. High Q means a sharp, narrow peak. The bandwidth is f0 / Q. At resonance the voltage across the capacitor is Q times the supply. Take L = 10 mH, C = 1 µF and 10 Ω: f0 = 1592 Hz, each reactance is 100 Ω, Q = 10, the bandwidth is 159 Hz, and a 1 V supply puts about 10 V across the capacitor.",
                {
                    type: "fill", id: "q-factor",
                    question: "A series RLC circuit has a reactance of 100 Ω at resonance and a resistance of 5 Ω. What is Q? (A whole number.)",
                    answers: ["20"],
                    hint: "Q = X0 / R.",
                    explanation: "100 / 5 = 20. Halving the resistance doubles Q and halves the bandwidth."
                },
                {
                    type: "choice", id: "q-voltage",
                    question: "A series RLC circuit with Q = 10 is driven at resonance by 1 V. Roughly what voltage is across the capacitor?",
                    choices: [
                        "About 10 V, which is larger than the supply",
                        "About 1 V, because it cannot exceed the supply",
                        "About 0.1 V, since the resistance takes most of it"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "In a resonant circuit the reactive parts can exceed the supply, since their voltages are opposite and cancel across the pair.",
                        "The resistance takes all of the 1 V. The capacitor and inductor are in the 10x range."
                    ],
                    explanation: "At resonance the 1 V is all across the 10 Ω, so the current is 0.1 A, and the capacitor sees 0.1 A × 100 Ω = 10 V."
                }
            ]
        },
        {
            heading: "Power in AC circuits",
            blocks: [
                "With reactance present, voltage and current are out of step. Real power, the part that turns into heat, is P = I² × R in watts. Apparent power is S = Vrms × Irms in volt-amperes, what the source must supply. Their ratio is the power factor. Take 10 V RMS across R = 30 Ω in series with Xc = 40 Ω: |Z| = 50 Ω, I = 0.2 A, P = 1.2 W, S = 2 VA.",
                {
                    type: "fill", id: "power-factor",
                    question: "For that circuit, what is the power factor? (To one decimal place.)",
                    answers: ["0.6"],
                    hint: "Real power divided by apparent power.",
                    explanation: "1.2 W / 2 VA = 0.6, which is also R / |Z| = 30 / 50."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-q", title: "Tune a circuit and count the power",
                    brief: "Choose L, C and R for a series circuit that resonates near 1.6 kHz with a Q of about 10. Predict f0, Q, the bandwidth and the capacitor voltage for a 1 V source. Then choose a filter to clean up a signal of your choice, such as removing hum from audio, and work out the real power, apparent power and power factor of an R plus capacitor load at your chosen frequency. Compare with a simulator or bench if you can.",
                    rules: [
                        "Choose L, C and R, and work out f0, Q, the bandwidth and the capacitor voltage",
                        "Choose a filter type and a cutoff for a real signal, and say why that type fits",
                        "Work out P, S and the power factor for an R plus capacitor load",
                        "Check against a simulator or the bench and note any differences"
                    ],
                    lookFor: ["Does the capacitor voltage come out near Q times the supply?", "Is your filter type right for the wanted and unwanted frequencies?"],
                    push: "Double R in your LC circuit and predict what happens to Q and the bandwidth, then check.",
                    reflect: {
                        question: "What stuck with you most?",
                        options: [
                            { label: "A voltage bigger than the supply", next: "Resonance stores energy back and forth, so reactive voltages can exceed the supply. Watch component voltage ratings in tuned circuits." },
                            { label: "Choosing the filter type", next: "Ask which side the wanted signal is on. High-pass for hum, low-pass for hiss, and a resonant one for a single band." },
                            { label: "Real against apparent power", next: "A source must supply more than the load turns into heat when reactance is present. That is why power factor matters for large loads." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Decibels are 20 × log₁₀ of a voltage ratio. The cutoff is −3 dB, and a first-order filter falls 20 dB per decade past it.",
        "Pick the filter by where the wanted signal is: high-pass to remove low hum, low-pass to remove high hiss.",
        "Q = X0 / R sets how sharp a resonance is. Bandwidth is f0 / Q, and the capacitor voltage at resonance is Q times the supply.",
        "Real power is I² × R, apparent power is V × I, and their ratio is the power factor."
    ],
    quiz: [
        {
            question: "Audio has a 50 Hz hum and the voice is above 300 Hz. Which filter do you use?",
            choices: ["A high-pass at about 150 Hz", "A low-pass at about 150 Hz", "A low-pass at about 5 kHz"],
            answer: 0,
            explanation: "Block the low hum and pass the higher voice."
        },
        {
            question: "You want a radio tuner to pick out one station from close neighbours. What do you want?",
            choices: ["A high Q", "A low Q", "A large resistance"],
            answer: 0,
            explanation: "A high Q gives a narrow bandwidth."
        },
        {
            question: "A series resonant circuit has Q = 10, and you drive it at resonance with 1 V. What is across the capacitor?",
            choices: ["About 10 V", "About 1 V", "About 0.1 V"],
            answer: 0,
            explanation: "The capacitor voltage is Q times the supply."
        },
        {
            question: "What is the gain of a 1 kHz low-pass filter at 10 kHz?",
            choices: ["About −20 dB", "About −3 dB", "About 0 dB"],
            answer: 0,
            explanation: "It falls 20 dB per decade past the cutoff."
        }
    ]
};
