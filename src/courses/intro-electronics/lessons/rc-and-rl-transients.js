// Unit 5, step 3 of Intro Electronics: first-order transients. Concepts and worked numbers only; the learner's
// own RC/RL calculations and simulations are for the unit project.
export const rcAndRlTransients = {
    unit: 5,
    order: 3,
    slug: "rc-and-rl-transients",
    title: "RC and RL transients",
    summary: "How capacitors and inductors respond over time: the time constant, the charging curve, and initial and final values.",
    minutes: 45,
    lesson: "/lessons/rc-lab.html",
    sections: [
        {
            heading: "Components that remember",
            blocks: [
                {
                    type: "choice", id: "pretest-cap", pretest: true,
                    question: "Before we explain it: an empty (uncharged) capacitor is connected through a resistor to a battery. At the very first instant, the capacitor's voltage is 0 V. How much current flows?",
                    choices: [
                        "A lot: the capacitor acts like a plain wire at first",
                        "None, because the capacitor blocks it",
                        "The same as at the end"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A capacitor blocks steady current only once it is full. At the start it is empty.",
                        "The current starts at its largest and falls as the capacitor fills."
                    ],
                    explanation: "With 0 V across the capacitor, the full battery voltage is across the resistor, so the current is at its biggest. As the capacitor charges, its voltage rises and the current falls."
                },
                "Resistors respond instantly. Capacitors and inductors do not, because they store energy. A capacitor stores charge, and its voltage cannot jump: it has to change smoothly. An inductor stores energy in a magnetic field, and its current cannot jump. So when a switch closes, there is a transient period where the circuit settles from the old state to the new one.",
                {
                    type: "list",
                    items: [
                        "A capacitor with no voltage on it, at the first instant, acts like a wire. After a long time with steady DC, it is full, no current flows, and it acts like a break.",
                        "An inductor with no current in it, at the first instant, acts like a break. After a long time with steady DC, it acts like a wire."
                    ]
                },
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
                "How fast the settling happens depends on one number, the time constant, written tau (τ). For an RC circuit, τ = R x C, with R in ohms and C in farads, giving seconds. The voltage follows v(t) = final + (start - final) x e^(-t/τ). A capacitor charging from 0 V toward 5 V:",
                {
                    type: "code",
                    text: "v(t) = 5 x (1 - e^(-t / tau))\n\nR = 1 kilohm, C = 10 microfarads\ntau = 1000 x 0.00001 = 0.01 s = 10 ms"
                },
                { type: "figure", diagram: "rc-curve", caption: "The voltage climbs fast at first, then more slowly. After one time constant it is about 63% of the way, and after five it is nearly there." },
                {
                    type: "trace", id: "charge-trace", finish: { step: 1, of: 1 },
                    question: "With τ = 10 ms and a 5 V supply, the capacitor starts at 0 V. Fill in the voltage at each time, to two decimal places. The first rows are done.",
                    columns: ["Time (ms)", "In time constants", "Voltage (V)"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["0", "0", "0"],
                        ["10", "1", "3.16"],
                        ["20", "2", { answer: "4.32" }],
                        ["30", "3", { answer: "4.75" }],
                        ["50", "5", { answer: "4.97" }]
                    ],
                    hint: "v = 5 x (1 - e^(-k)), where k is the number of time constants.",
                    explanation: "After 1 τ the capacitor reaches 63.2% of 5 V, which is 3.16 V. After 2 τ it is 86.5% (4.32 V), after 3 τ 95% (4.75 V), and after 5 τ 99.3% (4.97 V)."
                },
                {
                    type: "fill", id: "tau-calc",
                    question: "What is the time constant, in milliseconds, of R = 2 kΩ and C = 5 µF? (A number.)",
                    answers: ["10"],
                    hint: "2000 x 0.000005 = 0.01 seconds.",
                    explanation: "τ = 2000 x 5 x 10^-6 = 0.01 s = 10 ms."
                },
                {
                    type: "choice", id: "tau-bigger",
                    question: "If you double the resistor in an RC circuit, what happens to the time it takes to charge?",
                    choices: ["It doubles", "It halves", "It stays the same"],
                    answer: 0,
                    feedback: [
                        "",
                        "A bigger resistor limits the current more, so charging is slower, not faster.",
                        "τ = R x C, so changing R changes the time."
                    ],
                    explanation: "τ is proportional to R. A bigger resistor means a smaller current to fill the capacitor, so it takes twice as long."
                }
            ]
        },
        {
            heading: "How long until it is done?",
            blocks: [
                "In theory the capacitor never reaches the supply voltage exactly, because the curve only approaches it. In practice we call it settled after about five time constants, when it is within 1%. To find the time to reach any fraction f of the way: t = -τ x ln(1 - f). To get to 90%, t = 2.3 x τ.",
                {
                    type: "fill", id: "time-90",
                    question: "With τ = 10 ms, how many milliseconds does the capacitor take to reach 90% of its final value, to the nearest millisecond? (A number.)",
                    answers: ["23"],
                    hint: "t = 2.303 x τ for 90%.",
                    explanation: "2.303 x 10 ms = 23 ms."
                },
                {
                    type: "fill", id: "settle-time",
                    question: "About how long, in milliseconds, is a 10 ms time constant circuit considered settled (five time constants)? (A number.)",
                    answers: ["50"],
                    hint: "5 x 10.",
                    explanation: "5 x 10 ms = 50 ms."
                },
                "Discharging is the same shape in reverse. A capacitor charged to 5 V and discharged through the same resistor falls as v = 5 x e^(-t/τ): 1.84 V after one time constant, 0.68 V after two, and 0.03 V after five.",
                {
                    type: "choice", id: "discharge-1tau",
                    question: "A capacitor charged to 5 V discharges through a resistor. After one time constant, what has happened?",
                    choices: [
                        "It has fallen to about 37% of 5 V, which is 1.84 V",
                        "It has fallen all the way to 0 V",
                        "It has fallen to half, which is 2.5 V"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It only reaches nearly 0 after about five time constants.",
                        "2.5 V would be exactly half, which happens after about 0.69 time constants."
                    ],
                    explanation: "After one time constant, 63.2% of the change is done, so 36.8% is left: 5 x 0.368 = 1.84 V."
                }
            ]
        },
        {
            heading: "RL circuits",
            blocks: [
                "An inductor is the mirror image. Its current cannot jump, and the circuit settles with time constant τ = L / R, with L in henries and R in ohms. A 10 mH inductor in series with 100 Ω has τ = 0.01 / 100 = 100 µs. When connected to 12 V, the current starts at 0 and rises toward 12 / 100 = 0.12 A, following the same curve.",
                {
                    type: "fill", id: "rl-tau",
                    question: "What is the time constant, in microseconds, of a 10 mH inductor with a 100 Ω resistor? (A number.)",
                    answers: ["100"],
                    hint: "τ = L / R = 0.01 / 100 seconds.",
                    explanation: "0.01 / 100 = 0.0001 s = 100 µs."
                },
                {
                    type: "fill", id: "rl-final",
                    question: "The 10 mH inductor and 100 Ω resistor are connected to 12 V. What current, in milliamps, flows after a long time? (A number.)",
                    answers: ["120"],
                    hint: "After a long time the inductor acts like a wire, so only the resistor limits the current.",
                    explanation: "12 V / 100 Ω = 0.12 A = 120 mA."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking 5τ is the same for every circuit",
                    text: "5τ is five time constants, and τ depends on R and C (or L and R). A big τ means a slow circuit."
                },
                {
                    type: "note", title: "Forgetting the starting condition",
                    text: "The formula needs the start and final values. A capacitor that already holds 2 V does not start from 0."
                },
                {
                    type: "note", title: "Mixing up units",
                    text: "Microfarads are millionths of a farad, and millihenries are thousandths of a henry. Convert before multiplying, or τ is off by a power of ten."
                },
                {
                    type: "note", title: "Expecting the current and voltage to behave the same",
                    text: "In charging, the capacitor voltage rises while the current falls. For an inductor it is the other way round: the current rises."
                }
            ]
        }
    ],
    recap: [
        "A capacitor's voltage and an inductor's current cannot jump. The circuit settles smoothly from the old state to the new one.",
        "τ = R x C for RC and L / R for RL. The response is final + (start - final) x e^(-t/τ).",
        "After 1, 2, 3 and 5 time constants, a charging capacitor is 63.2%, 86.5%, 95% and 99.3% of the way. Call it settled after 5τ.",
        "At the first instant an empty capacitor is a wire and an empty inductor a break. After a long time, a capacitor is a break and an inductor a wire."
    ],
    quiz: [
        {
            question: "What does a capacitor's voltage do when the supply changes suddenly?",
            choices: ["It changes smoothly, not instantly", "It jumps at once", "It stays at zero forever"],
            answer: 0,
            explanation: "Stored charge cannot move instantly."
        },
        {
            question: "What is the time constant of an RC circuit?",
            choices: ["R x C", "R / C", "R + C"],
            answer: 0,
            explanation: "tau equals R times C."
        },
        {
            question: "What is τ for 1 kΩ and 10 µF?",
            choices: ["10 ms", "10 s", "1 ms"],
            answer: 0,
            explanation: "1000 x 0.00001 = 0.01 s."
        },
        {
            question: "After one time constant of charging toward 5 V from 0 V, what is the voltage?",
            choices: ["About 3.16 V", "About 5 V", "About 2.5 V"],
            answer: 0,
            explanation: "63.2% of 5 V is 3.16 V."
        },
        {
            question: "After about how many time constants is a circuit considered settled?",
            choices: ["Five", "One", "Two"],
            answer: 0,
            explanation: "After 5 tau it is within 1%."
        },
        {
            question: "What happens to the charging time if you double the capacitor?",
            choices: ["It doubles", "It halves", "It stays the same"],
            answer: 0,
            explanation: "tau is proportional to C."
        },
        {
            question: "How does an uncharged capacitor behave at the first instant?",
            choices: ["Like a wire", "Like a break", "Like a battery"],
            answer: 0,
            explanation: "There is no voltage across it yet."
        },
        {
            question: "What is the time constant of a 10 mH inductor with 100 Ω?",
            choices: ["100 µs", "1 ms", "1 µs"],
            answer: 0,
            explanation: "L / R = 0.01 / 100 = 0.0001 s."
        },
        {
            question: "How does an inductor behave after a long time with steady DC?",
            choices: ["Like a wire", "Like a break", "Like a capacitor"],
            answer: 0,
            explanation: "Once the current is steady, there is no voltage across it."
        }
    ]
};
