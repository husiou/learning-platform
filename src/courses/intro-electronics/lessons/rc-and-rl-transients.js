// Unit 5, step 3 of Intro Electronics: first-order transients. Concepts and worked numbers only; the learner's
// own RC/RL calculations and simulations are for the unit project.
export const rcAndRlTransients = {
    unit: 5,
    order: 3,
    slug: "rc-and-rl-transients",
    title: "RC and RL transients",
    summary: "How capacitors and inductors respond over time: the time constant, the charging curve, and initial and final values.",
    minutes: 60,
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
                        "It has fallen to 0 V",
                        "It has fallen to 2.5 V"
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
            heading: "Reading a curve on the bench",
            blocks: [
                "On an oscilloscope you rarely see the formula, you see a curve, and you read the time constant from it. One time constant after a step, the voltage has covered 63.2% of the way to its final value (1 - e^-1). So find the time at which the capacitor reaches 63.2% of the swing, and that time is tau. A second common reading is the rise time, the time to go from 10% to 90%. It is about 2.2 x tau, since ln(9) is 2.2.",
                {
                    type: "fill", id: "tau-from-scope",
                    question: "A capacitor charges through a 10 kΩ resistor. On the scope it reaches 63.2% of its final voltage after 4.7 ms. What is the capacitance, in microfarads? (A number.)",
                    answers: ["0.47"],
                    hint: "tau = 4.7 ms, and tau = R x C, so C = tau / R. Work in ohms and seconds, then convert to µF.",
                    explanation: "C = 0.0047 s / 10,000 Ω = 0.00000047 F, which is 0.47 µF."
                },
                {
                    type: "fill", id: "rise-time",
                    question: "R = 4.7 kΩ and C = 100 nF. What is the 10% to 90% rise time, in milliseconds? Use 2.2 x tau. (To one decimal place.)",
                    answers: ["1.0", "1"],
                    hint: "First tau = R x C = 4700 x 0.0000001 s. Then multiply by 2.2.",
                    explanation: "tau = 0.47 ms, and 2.2 x 0.47 = 1.03 ms, which is 1.0 ms to one decimal place."
                }
            ]
        },
        {
            heading: "Current, energy and the first instant",
            blocks: [
                "The curve is the voltage, but the current is where the physics is clearer. A capacitor obeys i = C x dv/dt: current flows only while its voltage is changing, and a steady voltage means no current at all. At the moment a switch closes, an uncharged capacitor has 0 V across it, so it behaves like a wire and the whole supply voltage lands on the resistor: the first current is V / R, the largest it will ever be. As the capacitor charges, the current decays along the same exponential, and when fully charged it is zero.",
                {
                    type: "trace", id: "charge-current-trace",
                    question: "A 5 V supply charges a capacitor through 1 kΩ. Find the current at each moment, in milliamps, to two decimal places.",
                    columns: ["Time", "Capacitor voltage (V)", "Current (mA)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["Just after closing", "0", { answer: "5.00" }],
                        ["After 1 tau", "3.16", { answer: "1.84" }],
                        ["After 5 tau", "4.97", { answer: "0.03" }]
                    ],
                    hint: "Current = (5 - capacitor voltage) / 1000. The resistor carries whatever voltage the capacitor does not.",
                    explanation: "5 / 1000 = 5 mA. (5 - 3.16) / 1000 = 1.84 mA, which is also 5 x e^-1. (5 - 4.97) / 1000 = 0.03 mA. The current falls as the capacitor fills."
                },
                "The energy stored in a capacitor is E = 1/2 x C x V², and in an inductor E = 1/2 x L x I². Notice that charging through a resistor is not efficient: while the capacitor is charging, the supply gives out C x V² of energy, and half of that is lost as heat in the resistor, whatever the value of R.",
                {
                    type: "fill", id: "cap-energy",
                    question: "How much energy does a 100 µF capacitor store at 5 V, in millijoules? (A number.)",
                    answers: ["1.25"],
                    hint: "E = 0.5 x 0.0001 x 25, in joules. One millijoule is 0.001 J.",
                    explanation: "0.5 x 0.0001 x 25 = 0.00125 J, which is 1.25 mJ. Charging it from a 5 V supply takes 2.5 mJ, and the other 1.25 mJ heats the resistor."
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
                    explanation: "A capacitor's voltage cannot change instantly, so it starts at 0 V and looks like a wire. Only at the end, when the current stops, does it look like an open circuit."
                }
            ]
        },
        {
            heading: "The inductor's kick",
            blocks: [
                "The inductor's law is v = L x di/dt: the voltage across it is proportional to how fast its current changes. A steady current gives no voltage, and a fast change gives a large one. That is why switching an inductor off is dramatic. With the current forced to fall quickly, the voltage can be enormous, since the inductor insists that the current keep flowing. This is the spike that the flyback diode in the transistor lesson absorbs.",
                {
                    type: "fill", id: "inductor-kick",
                    question: "A 10 mH coil carries 0.12 A, and a switch cuts the current to zero in 1 µs. What voltage appears across the coil, in volts? (A whole number.)",
                    answers: ["1200"],
                    hint: "v = L x (change in current) / (time). 0.01 x 0.12 / 0.000001.",
                    explanation: "0.01 x 0.12 / 0.000001 = 1200 V. That is far beyond what a small transistor can survive, which is why a path for the current (the flyback diode) is essential."
                },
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
                        "A larger inductance makes v = L x di/dt bigger, not smaller."
                    ],
                    explanation: "The spike is L x di/dt. Making the fall slower reduces di/dt, and a diode does it by letting the current circulate instead of stopping at once."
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
        "At the first instant an empty capacitor is a wire and an empty inductor a break. After a long time, a capacitor is a break and an inductor a wire.",
        "On a scope, tau is the time to reach 63.2% of the swing, and the 10% to 90% rise time is about 2.2 x tau.",
        "A capacitor obeys i = C dv/dt: it starts like a wire (current V / R) and ends like an open circuit. Charging through a resistor wastes half the supplied energy as heat, whatever R is.",
        "An inductor obeys v = L di/dt, so cutting its current quickly gives a huge spike. Give the current a path, such as a flyback diode, to slow the change."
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
