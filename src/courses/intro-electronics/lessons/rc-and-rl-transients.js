// Unit 5, step 4 of Intro Electronics: first-order transients, in the short task-first shape. Reading curves on a bench,
// energy and the inductor's kick moved to the next lesson.
export const rcAndRlTransients = {
    unit: 5,
    order: 4,
    slug: "rc-and-rl-transients",
    format: "task",
    title: "RC and RL transients",
    summary: "How capacitors and inductors respond over time: what they look like at the start and the end, the time constant, and the charging curve.",
    minutes: 13,
    lesson: "/lessons/rc-lab.html",
    sections: [
        {
            heading: "Components that remember",
            blocks: [
                "Resistors respond instantly. Capacitors and inductors do not, because they store energy. A capacitor's voltage cannot jump, and an inductor's current cannot jump. So when a switch closes there is a transient period before things settle. Two pictures get you most of the way. An empty capacitor acts like a wire at the first instant, and a full one acts like a break. An inductor with no current acts like a break at first, and like a wire after a long time on steady DC.",
                {
                    type: "choice", id: "cap-final",
                    question: "A capacitor has been charging from a DC supply through a resistor for a very long time. How does it behave now?",
                    choices: ["Like a break: no current flows", "Like a wire", "Like a resistor of 1 ohm"],
                    answer: 0,
                    feedback: [
                        "",
                        "That is how it behaves at the first instant, when it is empty.",
                        "It does not become a resistor. Once full, current stops."
                    ],
                    explanation: "A full capacitor has the supply's voltage across it, so nothing pushes more charge on and the current is zero. It acts like a break."
                }
            ]
        },
        {
            heading: "The time constant",
            blocks: [
                "How fast the settling happens depends on the time constant, tau (τ). For an RC circuit, τ = R × C, with R in ohms and C in farads, giving seconds. A capacitor charging from 0 V toward 5 V follows v = 5 × (1 − e^(−t/τ)). With 1 kΩ and 10 µF, τ = 10 ms. After one τ it is about 63% of the way, after two 86%, and after five it is nearly there, so we call it settled after about 5τ.",
                { type: "figure", diagram: "rc-curve", caption: "The voltage climbs fast at first, then more slowly. After one time constant it is about 63% of the way, and after five it is nearly there." },
                {
                    type: "fill", id: "tau-calc",
                    question: "What is the time constant, in milliseconds, of R = 2 kΩ and C = 5 µF? (A number.)",
                    answers: ["10"],
                    hint: "2000 × 0.000005 = 0.01 seconds.",
                    explanation: "τ = 2000 × 5 × 10⁻⁶ = 0.01 s = 10 ms."
                },
                {
                    type: "choice", id: "tau-bigger",
                    question: "You double the resistor in an RC circuit. What happens to the time it takes to charge?",
                    choices: ["It doubles", "It halves", "It stays the same"],
                    answer: 0,
                    feedback: [
                        "",
                        "A bigger resistor limits the current more, so charging is slower, not faster.",
                        "τ = R × C, so changing R changes the time."
                    ],
                    explanation: "τ is proportional to R. A bigger resistor means a smaller current to fill the capacitor, so it takes twice as long."
                },
                "Discharging is the same shape in reverse: a capacitor charged to 5 V falls to about 37% (1.84 V) after one τ, and is nearly empty after five.",
                {
                    type: "fill", id: "settle-time",
                    question: "About how long, in milliseconds, is a circuit with a 10 ms time constant considered settled (five time constants)? (A number.)",
                    answers: ["50"],
                    hint: "5 × 10.",
                    explanation: "5 × 10 ms = 50 ms."
                }
            ]
        },
        {
            heading: "RL circuits",
            blocks: [
                "An inductor is the mirror image. Its current cannot jump, and the circuit settles with τ = L / R, with L in henries. A 10 mH inductor with 100 Ω has τ = 0.01 / 100 = 100 µs. Connected to 12 V, its current rises toward 12 / 100 = 120 mA, where the inductor acts like a wire.",
                {
                    type: "fill", id: "rl-tau",
                    question: "What is the time constant, in microseconds, of a 10 mH inductor with a 100 Ω resistor? (A number.)",
                    answers: ["100"],
                    hint: "τ = L / R = 0.01 / 100 seconds.",
                    explanation: "0.01 / 100 = 0.0001 s = 100 µs."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-rc-lab", title: "RC lab",
                    goal: "Change the resistor and the capacitor, and watch the charging curve stretch or shrink, so you feel how the time constant works.",
                    page: "/lessons/rc-lab.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-rc", title: "Design a delay",
                    brief: "Design an RC circuit that takes about 50 ms to settle, using standard resistor and capacitor values. Work out τ and the time to reach 90% (about 2.3τ). Then see it for real: on a breadboard with a meter or scope if you have one, or in a simulator, and compare the measured time with your prediction.",
                    rules: [
                        "Choose standard values, and work out τ and the time to settle (5τ)",
                        "Work out the time to reach 90% of the final voltage",
                        "Build or simulate it and measure the time to 63% and to 90%",
                        "Note how far the measurement is from your prediction, and why (tolerance, meter, wiring)"
                    ],
                    lookFor: ["Is the measured settling time close to your 5τ prediction?", "Did you see that doubling the resistor doubles the time?"],
                    push: "Repeat it for an RL circuit and compare how τ depends on L and R.",
                    reflect: {
                        question: "What did you learn about real parts?",
                        options: [
                            { label: "Capacitors are rarely exact", next: "Electrolytic capacitors are often 20% off their label. Measure the time instead of trusting the printed value when timing matters." },
                            { label: "My prediction was close", next: "Good. The model works for simple circuits, so you can design a delay on paper and trust it, then check it once." },
                            { label: "The meter or scope changed it", next: "Instruments load circuits too. Use a high-impedance probe or a smaller resistor, and note the effect." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Capacitor voltage and inductor current cannot jump. An empty capacitor acts like a wire at first and a break at the end. An inductor is the reverse.",
        "The time constant is τ = R × C for RC and τ = L / R for RL. After one τ the change is 63% done, and after about 5τ it is settled.",
        "Doubling R doubles the RC time. Discharging falls to about 37% after one τ."
    ],
    quiz: [
        {
            question: "You need an RC circuit to settle in about 50 ms. What time constant do you aim for?",
            choices: ["About 10 ms", "About 50 ms", "About 250 ms"],
            answer: 0,
            explanation: "Settling takes about 5τ, so τ is about 10 ms."
        },
        {
            question: "You double the resistor in an RC circuit. What happens to the charging time?",
            choices: ["It doubles", "It halves", "It stays the same"],
            answer: 0,
            explanation: "τ = R × C, so it is proportional to R."
        },
        {
            question: "A capacitor is connected to a DC supply, and a long time has passed. What does it look like?",
            choices: ["A break", "A wire", "A 1 Ω resistor"],
            answer: 0,
            explanation: "Once full, no current flows."
        },
        {
            question: "What is the time constant of a 2 kΩ resistor with a 5 µF capacitor?",
            choices: ["10 ms", "10 s", "0.4 ms"],
            answer: 0,
            explanation: "2000 × 0.000005 = 0.01 s."
        }
    ]
};
