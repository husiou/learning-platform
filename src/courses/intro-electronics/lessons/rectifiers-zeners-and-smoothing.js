// Unit 6, step 2 of Intro Electronics: rectifiers, the exponential diode, Zener regulators and smoothing, in the short task-first shape.
export const rectifiersZenersAndSmoothing = {
    unit: 6,
    order: 2,
    slug: "rectifiers-zeners-and-smoothing",
    format: "task",
    title: "Rectifiers, Zeners and smoothing",
    summary: "Turn AC into DC with diodes, smooth it with a capacitor, and hold a voltage steady with a Zener.",
    minutes: 13,
    sections: [
        {
            heading: "Rectifiers",
            blocks: [
                "A rectifier turns AC into a pulsing DC. A half-wave rectifier uses one diode and passes only one half of each cycle. A bridge of four diodes passes both halves, but current goes through two diodes each time, so it loses two drops. A 12 V RMS sine has a peak of 12 × 1.414 = 17 V, so the half-wave output peaks at 16.3 V and the bridge at 15.6 V.",
                {
                    type: "choice", id: "bridge-drops",
                    question: "Why does a bridge rectifier lose 1.4 V while a half-wave rectifier loses only 0.7 V?",
                    choices: [
                        "The current passes through two diodes in a bridge, and each drops 0.7 V",
                        "A bridge uses much bigger diodes that drop more voltage each",
                        "The bridge runs at a higher frequency, which adds a drop"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Size does not change the drop much. It is about 0.7 V for a silicon diode.",
                        "The frequency is not what costs the extra voltage."
                    ],
                    explanation: "In a bridge, current goes in through one diode and out through another, so it pays two drops. It uses both half-cycles in return."
                }
            ]
        },
        {
            heading: "Smoothing",
            blocks: [
                "A capacitor after the rectifier holds the voltage up between pulses. The ripple left is about I / (f × C), where f is the ripple frequency (120 Hz for a bridge on 60 Hz mains). For a 100 mA load, 470 µF gives 0.1 / (120 × 0.00047) = 1.77 V, 1000 µF gives 0.83 V, and 4700 µF gives 0.18 V. Ripple falls in proportion as the capacitor grows.",
                {
                    type: "fill", id: "ripple-fill",
                    question: "A 100 mA load on a bridge rectifier on 60 Hz mains (f = 120 Hz) has a 1000 µF capacitor. What is the ripple, in volts, to two decimal places? (A number.)",
                    answers: ["0.83"],
                    hint: "ripple = I / (f × C) = 0.1 / (120 × 0.001).",
                    explanation: "0.1 / 0.12 = 0.83 V."
                },
                {
                    type: "choice", id: "ripple-frequency",
                    question: "You replace a half-wave rectifier with a bridge on the same mains and the same capacitor. What happens to the ripple?",
                    choices: [
                        "It halves, because the ripple frequency doubles",
                        "It doubles, because the bridge loses more voltage",
                        "It stays the same, since the capacitor is the same"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The bridge's extra drop lowers the output, but it does not make the ripple bigger.",
                        "The capacitor is the same, but it is topped up twice as often."
                    ],
                    explanation: "Ripple is I / (f × C). The bridge doubles f, so the ripple halves for the same capacitor."
                }
            ]
        },
        {
            heading: "The exponential diode and the Zener",
            blocks: [
                "The 0.7 V model is a simplification. A diode's current grows exponentially with voltage, about ten times for every 60 mV, so a small voltage change makes a huge current change. That is why something else must always limit the current. A Zener diode uses the reverse breakdown, and holds a nearly fixed voltage, such as 5.1 V, so it makes a simple regulator: a series resistor feeds the Zener and the load. Choose the resistor for the load current plus the Zener's minimum current.",
                {
                    type: "fill", id: "diode-exponential",
                    question: "A diode carries 1 mA at 0.60 V. The voltage is raised by 120 mV. About how many times larger is the current? (A whole number: use 60 mV per factor of 10.)",
                    answers: ["100"],
                    hint: "120 mV is two factors of 60 mV.",
                    explanation: "Two factors of 10 is 100, so about 100 mA."
                },
                {
                    type: "fill", id: "zener-resistor",
                    question: "A 5.1 V Zener regulates a 9 V supply for a load that draws 10 mA. The Zener needs at least 5 mA to regulate. What series resistor, in ohms, do you need? (A whole number.)",
                    answers: ["260"],
                    hint: "The resistor drops 9 − 5.1 = 3.9 V at 10 + 5 mA.",
                    explanation: "3.9 V across 15 mA is 260 Ω. If the load is unplugged, all 15 mA flows through the Zener, so it must be rated for 5.1 V × 15 mA = 76.5 mW."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-rectifier", title: "Build a small power supply",
                    brief: "Design a supply that turns 12 V RMS AC into a steady 5 V for a 20 mA load: a bridge rectifier, a smoothing capacitor, and a 5.1 V Zener with its resistor. Work out the peak after the bridge, the ripple for your capacitor, the Zener resistor, and the power in the resistor and in the Zener with the load unplugged. Build it, or simulate it, and compare the output with your prediction.",
                    rules: [
                        "Work out the peak after the bridge from 12 V RMS, allowing two diode drops",
                        "Choose a capacitor and work out the ripple at 120 Hz for your load",
                        "Choose the Zener resistor for the load plus the Zener's minimum current, and work out the power in both parts",
                        "Measure or simulate the output, with and without the load, and note any difference"
                    ],
                    lookFor: ["Is the output close to 5.1 V with the load connected?", "Is the Zener power within its rating when the load is unplugged?"],
                    push: "Halve the capacitor and predict the ripple before you measure it.",
                    reflect: {
                        question: "What did you find most revealing?",
                        options: [
                            { label: "The ripple", next: "Ripple depends on the load current and the capacitor. A bigger capacitor or a lighter load quiets it, and a regulator hides what is left." },
                            { label: "The Zener with no load", next: "A Zener has to survive the worst case, which is no load. Always check the power at the extremes of the load." },
                            { label: "The lost voltage", next: "Each diode, and the resistor, costs voltage. Start from the supply you need and work backwards." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A half-wave rectifier loses one diode drop and a bridge loses two, but a bridge uses both half-cycles. Peak is RMS × 1.414 less the drops.",
        "A smoothing capacitor leaves ripple of about I / (f × C). A bridge doubles f, so it halves the ripple.",
        "A diode's current grows exponentially with voltage. A Zener holds a fixed voltage, with its resistor sized for the load plus the Zener minimum, and it must survive with no load."
    ],
    quiz: [
        {
            question: "Your supply has too much ripple. What is the simplest fix?",
            choices: ["A bigger smoothing capacitor", "A smaller capacitor", "A higher-voltage diode"],
            answer: 0,
            explanation: "Ripple is I / (f × C), so a bigger C lowers it."
        },
        {
            question: "You unplug the load from a Zener regulator. What flows through the Zener?",
            choices: ["All the current the resistor supplies", "No current", "Half the current"],
            answer: 0,
            explanation: "The resistor current has nowhere else to go, so design the Zener for that."
        },
        {
            question: "A 12 V RMS sine feeds a bridge rectifier. What is the output peak, roughly?",
            choices: ["15.6 V", "12 V", "17 V"],
            answer: 0,
            explanation: "Peak is 17 V, minus two diode drops of 0.7 V."
        },
        {
            question: "You raise a diode's voltage by 120 mV and the current jumps a hundredfold. What does that tell you?",
            choices: ["Its current grows exponentially with voltage", "The diode is faulty", "The resistor is too small"],
            answer: 0,
            explanation: "About ten times per 60 mV, so small voltage changes matter a lot."
        }
    ]
};
