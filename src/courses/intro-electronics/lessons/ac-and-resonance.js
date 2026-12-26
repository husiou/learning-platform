// Unit 5, step 4 of Intro Electronics: AC steady state. Worked numbers only; the learner's own multi-frequency
// analysis and SPICE comparison are for the unit project.
export const acAndResonance = {
    unit: 5,
    order: 4,
    slug: "ac-and-resonance",
    title: "AC, impedance and resonance",
    summary: "RMS values, reactance, filters and resonance: how circuits behave when the source is a sine wave.",
    minutes: 65,
    sections: [
        {
            heading: "Sine waves and RMS",
            blocks: [
                {
                    type: "choice", id: "pretest-rms", pretest: true,
                    question: "Before we explain it: mains outlets are described as '120 V', but the voltage swings up to about 170 V. Which single number do you think '120 V' describes?",
                    choices: [
                        "The DC voltage that would heat a resistor equally",
                        "The average of the wave over a cycle",
                        "The lowest the wave ever goes"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The average of a sine wave over a full cycle is zero, so that cannot be it.",
                        "The wave goes down to about -170 V."
                    ],
                    explanation: "The RMS value is the equivalent heating voltage: a 120 V RMS sine heats a resistor as much as 120 V DC does."
                },
                "An AC source varies with time as a sine wave, v(t) = Vpeak x sin(2πft). It repeats f times per second (f in hertz), so the period is T = 1 / f. Because it swings both ways, its average is zero, so we describe it by its RMS value instead. For a sine wave, RMS = peak / √2, about 0.707 x peak.",
                {
                    type: "trace", id: "rms-trace", finish: { step: 1, of: 1 },
                    question: "Convert between peak and RMS, and find the period. Give one decimal place. The first row is done.",
                    columns: ["Peak (V)", "RMS (V)", "Frequency (Hz)", "Period (ms)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["170", "120.2", "60", "16.7"],
                        ["10", { answer: "7.1" }, "1000", { answer: "1" }],
                        ["5", { answer: "3.5" }, "50", { answer: "20" }]
                    ],
                    hint: "RMS = peak / 1.414. Period = 1000 / f milliseconds.",
                    explanation: "10 / 1.414 = 7.07 V. 1 / 1000 Hz = 1 ms. 5 / 1.414 = 3.54 V. 1 / 50 Hz = 20 ms."
                },
                {
                    type: "fill", id: "peak-of-rms",
                    question: "A signal is 12 V RMS. What is its peak voltage, to the nearest volt? (A number.)",
                    answers: ["17"],
                    hint: "Peak = RMS x 1.414.",
                    explanation: "12 x 1.414 = 16.97, which is 17 V."
                }
            ]
        },
        {
            heading: "Reactance",
            blocks: [
                "A resistor opposes current the same way at every frequency. Capacitors and inductors oppose it by an amount that depends on frequency, called reactance, measured in ohms. For a capacitor Xc = 1 / (2πfC): it blocks low frequencies and passes high ones. For an inductor XL = 2πfL: it passes low frequencies and blocks high ones.",
                {
                    type: "trace", id: "reactance-trace",
                    question: "Find each reactance in ohms, to one decimal place.",
                    columns: ["Component", "Frequency (Hz)", "Reactance (Ω)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1 µF capacitor", "1000", { answer: "159.2" }],
                        ["1 µF capacitor", "100", { answer: "1591.5" }],
                        ["10 mH inductor", "1000", { answer: "62.8" }],
                        ["10 mH inductor", "10000", { answer: "628.3" }]
                    ],
                    hint: "Xc = 1 / (6.283 x f x C). XL = 6.283 x f x L.",
                    explanation: "1 / (6.283 x 1000 x 0.000001) = 159.2. At a tenth of the frequency a capacitor's reactance is ten times bigger. 6.283 x 1000 x 0.01 = 62.8, and ten times the frequency gives ten times the reactance."
                },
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
                }
            ]
        },
        {
            heading: "Impedance",
            blocks: [
                "Resistance and reactance together are called impedance, Z. They are 90 degrees apart, so they combine like the sides of a right triangle, not by plain addition. For a resistor in series with a capacitor, |Z| = √(R² + Xc²), and the voltage lags the current by an angle whose size is arctan(Xc / R).",
                {
                    type: "fill", id: "z-rc",
                    question: "A 1 kΩ resistor is in series with a capacitor whose reactance is 1 kΩ at the chosen frequency. What is |Z|, to the nearest ohm? (A number.)",
                    answers: ["1414"],
                    hint: "√(1000² + 1000²).",
                    explanation: "√2,000,000 = 1414 Ω. It is not 2000 Ω, because the two do not simply add."
                },
                {
                    type: "fill", id: "phase-rc",
                    question: "For that same circuit, what is the phase angle size in degrees? (A number.)",
                    answers: ["45"],
                    hint: "arctan(1000 / 1000).",
                    explanation: "arctan(1) = 45 degrees. Equal R and X always give 45 degrees."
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
            heading: "Filters",
            blocks: [
                "A resistor and capacitor in series, with the output taken across the capacitor, make a low-pass filter. At low frequency the capacitor's reactance is large, so most of the input appears at the output. At high frequency it is small, so the output falls. The cutoff frequency, fc = 1 / (2πRC), is where the output has dropped to 0.707 of the input (a drop of 3 dB).",
                "A decibel (dB) is a way of writing a voltage ratio on a logarithmic scale: dB = 20 x log10(Vout / Vin). Every factor of 10 in voltage is 20 dB, so a gain of 10 is +20 dB, a gain of 0.1 is -20 dB, and a gain of 1 is 0 dB. The 0.707 at the cutoff works out to about -3 dB. Decibels are useful because a filter's gain can span many factors of ten, and on this scale each one is a step of equal size.",
                { type: "figure", diagram: "lowpass-gain", caption: "The gain is near 1 below the cutoff, 0.707 at it, and keeps falling above it." },
                {
                    type: "trace", id: "filter-trace",
                    question: "For R = 1 kΩ and C = 100 nF, the cutoff is 1591.5 Hz. Find the gain at each frequency, to three decimal places (drop trailing zeros).",
                    columns: ["Frequency (Hz)", "Gain"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["159.2", { answer: "0.995" }],
                        ["1591.5", { answer: "0.707" }],
                        ["5000", { answer: "0.303" }],
                        ["15915", { answer: "0.1" }]
                    ],
                    hint: "gain = 1 / √(1 + (f / fc)²).",
                    explanation: "At f = fc the gain is 1 / √2 = 0.707. At ten times the cutoff it is about 0.1, so well above the cutoff, every tenfold rise in frequency cuts the output about tenfold. Near and below the cutoff the drop is much gentler."
                },
                {
                    type: "fill", id: "cutoff",
                    question: "What is the cutoff frequency, in hertz, of R = 1 kΩ and C = 100 nF, to the nearest hertz? (A number.)",
                    answers: ["1592"],
                    hint: "1 / (6.283 x 1000 x 0.0000001).",
                    explanation: "1 / (6.283 x 0.0001) = 1591.5, about 1592 Hz."
                }
            ]
        },
        {
            heading: "Resonance",
            blocks: [
                "An inductor and a capacitor in series have reactances that cancel at one frequency, where XL = Xc. That frequency is f0 = 1 / (2π√(LC)). At resonance only the resistance is left, so the impedance is at its smallest and the current at its largest. With L = 10 mH and C = 1 µF, both reactances are 100 Ω at f0.",
                {
                    type: "fill", id: "f0",
                    question: "What is the resonant frequency, in hertz, of L = 10 mH and C = 1 µF, to the nearest hertz? (A number.)",
                    answers: ["1592"],
                    hint: "1 / (6.283 x √(0.01 x 0.000001)).",
                    explanation: "√(1e-8) = 0.0001, so f0 = 1 / (6.283 x 0.0001) = 1591.5 Hz."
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
            heading: "High-pass filters and roll-off",
            blocks: [
                "Swap the two parts of the low-pass filter and you get the opposite. With the output taken across the resistor instead of the capacitor, a series RC is a high-pass filter: a capacitor blocks low frequencies, so little reaches the output, while high frequencies pass. It has the same cutoff frequency, fc = 1 / (2 x pi x R x C), where the gain is 0.707 (-3 dB).",
                "Far from the cutoff, a first-order filter changes by a fixed amount for each tenfold change in frequency: 20 dB per decade. So a low-pass with fc = 1 kHz has a gain of -20 dB at 10 kHz, -40 dB at 100 kHz, and so on. Close to the cutoff the curve is rounder. The gain of a low-pass filter is 1 / sqrt(1 + (f / fc)^2).",
                {
                    type: "trace", id: "rolloff-trace",
                    question: "A low-pass filter has fc = 1 kHz. Find its gain in decibels at each frequency, to one decimal place.",
                    columns: ["Frequency", "Gain (ratio)", "Gain (dB)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["500 Hz", "0.894", { answer: "-1.0" }],
                        ["2 kHz", "0.447", { answer: "-7.0" }],
                        ["10 kHz", "0.0995", { answer: "-20.0" }]
                    ],
                    hint: "dB = 20 x log10(gain). 20 x log10(0.894) is about -1.0.",
                    explanation: "The gain is 1 / sqrt(1 + (f / 1000)^2), which is 0.894, 0.447 and 0.0995. In decibels that is -0.97, -6.99 and -20.04. Past the cutoff the curve falls 20 dB per decade, a factor of 10 in voltage for each factor of 10 in frequency."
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
                    explanation: "The wanted signal is higher than the unwanted one, so pass the high frequencies and block the low ones: a high-pass filter with a cutoff in the gap."
                }
            ]
        },
        {
            heading: "Quality factor and bandwidth",
            blocks: [
                "How sharp a resonance is depends on the resistance. The quality factor of a series RLC circuit is Q = X0 / R, where X0 is the reactance of L (or of C) at resonance. A high Q means a sharp, narrow peak. The width of the peak, the bandwidth between the two -3 dB points, is f0 / Q. At resonance the voltage across the capacitor (and the inductor) is Q times the supply voltage, which can be far larger than the supply itself.",
                "Take L = 10 mH and C = 1 µF with a total series resistance of 10 Ω. The resonant frequency is f0 = 1 / (2 x pi x sqrt(LC)) = 1592 Hz, where each reactance is 100 Ω. So Q = 100 / 10 = 10, the bandwidth is 1592 / 10 = 159 Hz, and with 1 V applied the capacitor sees about 10 V.",
                {
                    type: "fill", id: "q-factor",
                    question: "A series RLC circuit has a reactance of 100 Ω at resonance and a resistance of 5 Ω. What is Q? (A whole number.)",
                    answers: ["20"],
                    hint: "Q = X0 / R.",
                    explanation: "100 / 5 = 20. Halving the resistance doubles the Q, and halves the bandwidth."
                },
                {
                    type: "fill", id: "bandwidth",
                    question: "A circuit resonates at 1592 Hz with Q = 10. What is its bandwidth, in hertz, to the nearest whole number? (A number.)",
                    answers: ["159"],
                    hint: "Bandwidth = f0 / Q.",
                    explanation: "1592 / 10 = 159.2, so about 159 Hz. A radio tuner uses a high Q to pick one station out of the many close to it."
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
                    explanation: "At resonance the 1 V is all across the 10 Ω, so the current is 0.1 A, and the capacitor sees 0.1 A x 100 Ω = 10 V. The inductor has 10 V as well, in the opposite direction."
                }
            ]
        },
        {
            heading: "Power in AC circuits",
            blocks: [
                "With reactance present, the current and voltage are out of step, and the power is no longer simply V times I. The real power, the part that does work and turns into heat, is P = I² x R in watts. The apparent power is S = Vrms x Irms in volt-amperes (VA), what the source must supply. Their ratio, P / S, is the power factor, which also equals cos of the phase angle, or R / |Z|. A power factor of 1 means all of the apparent power does work.",
                {
                    type: "trace", id: "power-trace",
                    question: "A 10 V RMS source drives R = 30 Ω in series with a capacitor of Xc = 40 Ω. Find each quantity, to two decimal places where needed.",
                    columns: ["Quantity", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Impedance |Z| (Ω)", "50"],
                        ["Current I (A)", { answer: "0.2" }],
                        ["Real power P (W)", { answer: "1.2" }],
                        ["Apparent power S (VA)", { answer: "2" }]
                    ],
                    hint: "I = Vrms / |Z|. Real power = I squared x R. Apparent power = Vrms x I.",
                    explanation: "I = 10 / 50 = 0.2 A. P = 0.04 x 30 = 1.2 W. S = 10 x 0.2 = 2 VA. The power factor is 1.2 / 2 = 0.6, which is R / |Z| = 30 / 50. The capacitor stores and returns the remainder, 1.6 var."
                },
                {
                    type: "fill", id: "power-factor",
                    question: "For the circuit above, what is the power factor? (To one decimal place.)",
                    answers: ["0.6"],
                    hint: "Power factor = real power / apparent power = R / |Z|.",
                    explanation: "30 / 50 = 0.6, the same as 1.2 W / 2 VA. The phase angle is arctan(40 / 30) = 53.1 degrees, and cos 53.1 is 0.6."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Adding resistance and reactance directly",
                    text: "They are 90 degrees apart. Use the right-triangle rule: |Z| = √(R² + X²)."
                },
                {
                    type: "note", title: "Mixing up peak and RMS",
                    text: "Meters and mains ratings use RMS. If a formula needs the peak, multiply by 1.414."
                },
                {
                    type: "note", title: "Using hertz where radians per second are needed",
                    text: "The formulas for reactance use 2πf. Using f alone is off by a factor of 6.28."
                },
                {
                    type: "note", title: "Assuming one frequency tells the whole story",
                    text: "A filter or resonant circuit behaves differently at every frequency. Check at least a low one, the cutoff and a high one."
                }
            ]
        }
    ],
    recap: [
        "A sine wave has a peak, an RMS value (peak / √2) and a period of 1 / f. RMS is the equivalent heating DC value.",
        "Reactance depends on frequency: Xc = 1 / (2πfC) falls with frequency, XL = 2πfL rises. Resistance and reactance combine as √(R² + X²).",
        "An RC low-pass has cutoff fc = 1 / (2πRC), where the gain is 0.707, and falls tenfold for each tenfold above it.",
        "A series LC circuit resonates at f0 = 1 / (2π√(LC)), where the reactances cancel and the impedance is just R.",
        "A first-order filter rolls off at 20 dB per decade beyond fc. Taking the output across R instead of C makes a high-pass filter with the same cutoff.",
        "Q = X0 / R at resonance. Bandwidth = f0 / Q, and the capacitor and inductor voltages are Q times the supply, which can exceed it.",
        "Real power P = I squared x R, apparent power S = Vrms x Irms, and the power factor is P / S = R / |Z| = cos of the phase angle."
    ],
    quiz: [
        {
            question: "What is the RMS value of a 170 V peak sine wave, to the nearest volt?",
            choices: ["120 V", "85 V", "240 V"],
            answer: 0,
            explanation: "170 / 1.414 = 120."
        },
        {
            question: "What is the period of a 50 Hz wave?",
            choices: ["20 ms", "50 ms", "2 ms"],
            answer: 0,
            explanation: "1 / 50 = 0.02 s."
        },
        {
            question: "What is the reactance of a 1 µF capacitor at 1 kHz?",
            choices: ["About 159 Ω", "About 1 Ω", "About 6283 Ω"],
            answer: 0,
            explanation: "1 / (2π x 1000 x 1e-6) = 159.2."
        },
        {
            question: "What is the reactance of a 10 mH inductor at 1 kHz?",
            choices: ["About 63 Ω", "About 1.6 Ω", "About 628 Ω"],
            answer: 0,
            explanation: "2π x 1000 x 0.01 = 62.8."
        },
        {
            question: "What is |Z| for 300 Ω in series with 400 Ω of reactance?",
            choices: ["500 Ω", "700 Ω", "100 Ω"],
            answer: 0,
            explanation: "√(300² + 400²) = 500."
        },
        {
            question: "What is the gain of an RC low-pass at its cutoff frequency?",
            choices: ["0.707", "0.5", "1"],
            answer: 0,
            explanation: "1 / √2 = 0.707."
        },
        {
            question: "What is the cutoff of a 1 kΩ and 100 nF low-pass?",
            choices: ["About 1592 Hz", "About 159 Hz", "About 10 kHz"],
            answer: 0,
            explanation: "1 / (2π x 1000 x 1e-7) = 1591.5 Hz."
        },
        {
            question: "What is the resonant frequency of 10 mH and 1 µF?",
            choices: ["About 1592 Hz", "About 159 Hz", "About 15.9 kHz"],
            answer: 0,
            explanation: "1 / (2π√(1e-8)) = 1591.5 Hz."
        },
        {
            question: "At series resonance, how large is the impedance compared with the resistor?",
            choices: ["Equal to R", "Much bigger than R", "Zero"],
            answer: 0,
            explanation: "The reactances cancel, leaving R."
        }
    ]
};
