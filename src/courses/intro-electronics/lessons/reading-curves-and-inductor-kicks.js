// Unit 5, step 5 of Intro Electronics: reading a curve on the bench, charging current and energy, and the inductor's kick.
export const readingCurvesAndInductorKicks = {
    unit: 5,
    order: 5,
    slug: "reading-curves-and-inductor-kicks",
    format: "task",
    title: "Reading curves, energy and inductor kicks",
    summary: "Read a time constant off a scope trace, see where the energy goes when a capacitor charges, and learn why switching off an inductor gives a spike.",
    minutes: 12,
    sections: [
        {
            heading: "Reading a curve on the bench",
            blocks: [
                "On a scope you see a curve, not a formula. One time constant after a step, the voltage has covered 63.2% of the way to its final value, so the time at which it reaches 63.2% of the swing is τ. Another common reading is the 10% to 90% rise time, which is about 2.2τ.",
                {
                    type: "fill", id: "tau-from-scope",
                    question: "A capacitor charges through a 10 kΩ resistor. On the scope it reaches 63.2% of its final voltage after 4.7 ms. What is the capacitance, in microfarads? (A number.)",
                    answers: ["0.47"],
                    hint: "τ = 4.7 ms, and τ = R × C, so C = τ / R. Work in ohms and seconds, then convert to µF.",
                    explanation: "C = 0.0047 s / 10,000 Ω = 0.00000047 F, which is 0.47 µF."
                },
                {
                    type: "fill", id: "rise-time",
                    question: "R = 4.7 kΩ and C = 100 nF. What is the 10% to 90% rise time, in milliseconds? Use 2.2 × τ. (To one decimal place.)",
                    answers: ["1.0", "1"],
                    hint: "First τ = R × C = 4700 × 0.0000001 s. Then multiply by 2.2.",
                    explanation: "τ = 0.47 ms, and 2.2 × 0.47 = 1.03 ms, which is 1.0 ms to one decimal place."
                }
            ]
        },
        {
            heading: "Current and energy",
            blocks: [
                "Current flows into a capacitor only while its voltage is changing. At the first instant the empty capacitor is a wire, so the current is as large as the resistor allows: 5 V through 1 kΩ is 5 mA. It falls as the capacitor fills, to 1.84 mA after one τ and about 0.03 mA after five. The energy stored in a capacitor is ½ × C × V². Charging through a resistor wastes half of what the supply gives, as heat in the resistor, whatever the value of R.",
                {
                    type: "fill", id: "cap-energy",
                    question: "How much energy does a 100 µF capacitor store at 5 V, in millijoules? (A number.)",
                    answers: ["1.25"],
                    hint: "E = 0.5 × 0.0001 × 25, in joules. One millijoule is 0.001 J.",
                    explanation: "0.5 × 0.0001 × 25 = 0.00125 J, which is 1.25 mJ. Charging it from 5 V takes 2.5 mJ, and the other 1.25 mJ heats the resistor."
                },
                {
                    type: "choice", id: "cap-first-instant",
                    question: "A discharged capacitor is connected to a supply through a resistor. In the first instant, what does the capacitor act like?",
                    choices: [
                        "A wire, because its voltage is still zero and cannot jump",
                        "An open circuit, because no charge has gone in yet",
                        "A resistor equal to R, because it matches the circuit"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That describes a fully charged capacitor, where the current has stopped.",
                        "A capacitor has no fixed resistance. It acts differently as it charges."
                    ],
                    explanation: "A capacitor's voltage cannot change instantly, so it starts at 0 V and looks like a wire."
                }
            ]
        },
        {
            heading: "The inductor's kick",
            blocks: [
                "An inductor's voltage is v = L × di/dt: proportional to how fast its current changes. A steady current gives no voltage, and a fast change gives a large one. Cut the current in a 10 mH coil carrying 0.12 A to zero in 1 µs, and the voltage across it is 0.01 × 0.12 / 0.000001 = 1200 V. That is why a coil needs a path for its current, such as a flyback diode.",
                {
                    type: "choice", id: "slow-the-switch",
                    question: "Which change would shrink the voltage spike when an inductor's current is switched off?",
                    choices: [
                        "Let the current fall over a longer time, such as through a diode",
                        "Switch off faster, to cut the time",
                        "Use a coil with a larger inductance"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A faster change makes di/dt bigger, and so the spike bigger.",
                        "A larger inductance makes v = L × di/dt bigger, not smaller."
                    ],
                    explanation: "The spike is L × di/dt. Making the fall slower reduces di/dt, and a diode does it by letting the current circulate instead of stopping at once."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-curves", title: "Measure a time constant and a kick",
                    brief: "Measure a real or simulated RC circuit: read τ from the 63.2% point of the curve, and the rise time from 10% to 90%, then work out the capacitance from τ and compare it with the label. Then predict the spike when you switch off a small coil, and see it, with or without a flyback diode, on a scope or in a simulator.",
                    rules: [
                        "Read τ and the 10% to 90% rise time from a curve, and find C from τ",
                        "Compare the calculated C with the label, and note the difference",
                        "Predict the spike from L × di/dt for your coil and switching time",
                        "Compare the spike with and without a flyback diode"
                    ],
                    lookFor: ["Is the rise time close to 2.2 times τ?", "Did the flyback diode remove most of the spike?"],
                    push: "Find out how much energy your capacitor stored at the end, and how much the resistor wasted.",
                    reflect: {
                        question: "What did you find surprising?",
                        options: [
                            { label: "The capacitance was off", next: "Labelled values have wide tolerances. Measure the part if the timing matters to your design." },
                            { label: "The size of the spike", next: "Big spikes surprise everyone at first. Always put a path for the current across any coil you switch." },
                            { label: "Half the energy was lost", next: "It is a result of charging through a resistor, regardless of size. Designs that care about efficiency avoid charging this way." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Read τ from the time the curve reaches 63.2% of the swing. The 10% to 90% rise time is about 2.2τ.",
        "Current flows into a capacitor only while its voltage changes. Charging through a resistor wastes half the supplied energy as heat.",
        "An inductor's voltage is L × di/dt, so switching it off quickly gives a large spike. Give the current a path, such as a flyback diode."
    ],
    quiz: [
        {
            question: "On a scope, a capacitor charging through 10 kΩ reaches 63.2% after 4.7 ms. What is the capacitance?",
            choices: ["0.47 µF", "47 µF", "4.7 nF"],
            answer: 0,
            explanation: "C = τ / R = 0.0047 / 10,000 = 0.47 µF."
        },
        {
            question: "You switch off a relay coil and your transistor dies. What is the likely cause?",
            choices: ["The voltage spike from the coil", "Too little current", "A resistor that was too large"],
            answer: 0,
            explanation: "The current stopped quickly, so L × di/dt made a large voltage."
        },
        {
            question: "You charge a capacitor from a supply through a resistor. What happens to the supplied energy?",
            choices: ["Half is stored and half is lost as heat", "All of it is stored", "All of it is lost"],
            answer: 0,
            explanation: "Half is lost in the resistor, whatever its value."
        },
        {
            question: "What is the 10% to 90% rise time of a circuit with τ = 1 ms?",
            choices: ["About 2.2 ms", "About 1 ms", "About 5 ms"],
            answer: 0,
            explanation: "The rise time is about 2.2τ."
        }
    ]
};
