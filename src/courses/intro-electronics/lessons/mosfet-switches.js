// Unit 6, step 5 of Intro Electronics: the MOSFET as a voltage-controlled switch, in the short task-first shape.
// Switching loss, heat and P-channel high-side switching are in the next lesson.
export const mosfetSwitches = {
    unit: 6,
    order: 5,
    slug: "mosfet-switches",
    format: "task",
    title: "MOSFET switches",
    summary: "A voltage-controlled switch with a tiny on-resistance: Rds(on), logic-level gate drive, gate timing and the pull-down.",
    minutes: 13,
    sections: [
        {
            heading: "Controlled by voltage",
            blocks: [
                "An N-channel enhancement MOSFET has a gate, a drain and a source. The gate is insulated from the channel, like a capacitor, so once it has charged it takes no steady current. When the gate-source voltage Vgs is below the threshold Vth the channel does not conduct and the switch is off. Well above Vth it turns on, and between drain and source it is a small resistor, Rds(on). As a low-side switch, the source is grounded, the load goes between the supply and the drain, and the control voltage drives the gate.",
                { type: "figure", diagram: "mosfet-switch", caption: "A 3.3 V signal switching a 12 V load. The gate takes no steady current; the pull-down keeps it off when the input is not driven." },
                {
                    type: "choice", id: "vgs-off",
                    question: "A MOSFET has Vth = 2 V. With Vgs = 0 V, what is the switch doing?",
                    choices: ["Off: Vgs is below the threshold", "On, like a small resistor", "Half on"],
                    answer: 0,
                    feedback: [
                        "",
                        "It turns on only when Vgs is above Vth by a good margin.",
                        "It is off below Vth. A little above Vth it is partly on, which a switch should avoid."
                    ],
                    explanation: "0 V is below 2 V, so there is no channel."
                }
            ]
        },
        {
            heading: "Rds(on) and conduction loss",
            blocks: [
                "A fully on MOSFET has a small drain-source resistance Rds(on), given for a stated gate voltage. The voltage across it is I × Rds(on), and the heat is P = I² × Rds(on). Unlike a BJT's fixed 0.2 V drop, a MOSFET wastes very little at low currents, and the lower the resistance, the cooler it runs.",
                {
                    type: "trace", id: "rds-trace", finish: { step: 1, of: 1 },
                    question: "A MOSFET carries 2 A. Find the voltage across it in volts and the power in watts for each Rds(on). The first row is done.",
                    columns: ["Rds(on) (Ω)", "Vds (V)", "Power (W)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["0.05", "0.1", "0.2"],
                        ["0.5", { answer: "1" }, { answer: "2" }],
                        ["0.02", { answer: "0.04" }, { answer: "0.08" }]
                    ],
                    hint: "Voltage is 2 × Rds(on). Power is 4 × Rds(on).",
                    explanation: "2 × 0.5 = 1 V and 2² × 0.5 = 2 W. 2 × 0.02 = 0.04 V and 4 × 0.02 = 0.08 W. Ten times the resistance means ten times the heat."
                },
                {
                    type: "fill", id: "loss-20m",
                    question: "A MOSFET with Rds(on) = 20 mΩ carries 5 A. How many watts does it dissipate? (A number.)",
                    answers: ["0.5", ".5"],
                    hint: "I² × R = 25 × 0.02.",
                    explanation: "25 × 0.02 = 0.5 W."
                },
                {
                    type: "choice", id: "rds-compare",
                    question: "Two MOSFETs both carry 3 A. One has Rds(on) 10 mΩ, the other 100 mΩ. Which runs hotter?",
                    choices: ["The 100 mΩ part, ten times hotter", "The 10 mΩ part", "They run the same"],
                    answer: 0,
                    feedback: [
                        "",
                        "Lower resistance means less heat at the same current.",
                        "Heat is I² × R, so the resistance matters."
                    ],
                    explanation: "9 × 0.1 = 0.9 W versus 9 × 0.01 = 0.09 W."
                }
            ]
        },
        {
            heading: "Gate drive and timing",
            blocks: [
                "The key trap is gate voltage. Rds(on) is guaranteed only at the Vgs the datasheet quotes. A standard MOSFET is specified at 10 V, which a 3.3 V pin cannot give: at 3.3 V it may be barely on, with a resistance many times higher. A logic-level MOSFET is specified at 4.5 V or even 2.5 V. For 3.3 V drive, pick one whose Rds(on) is stated at 3.3 V or lower.",
                {
                    type: "choice", id: "pick-part",
                    question: "A 3.3 V microcontroller pin must switch a 5 A load. Which MOSFET datasheet claim should you look for?",
                    choices: [
                        "Rds(on) specified at Vgs = 2.5 V or 3.3 V (logic level)",
                        "Rds(on) specified only at Vgs = 10 V",
                        "The highest possible threshold voltage"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "At 3.3 V that part may not be fully on, and the quoted resistance would not apply.",
                        "A high threshold makes it harder to turn on from 3.3 V."
                    ],
                    explanation: "Only a datasheet number given at your actual gate voltage tells you the real conduction loss."
                },
                "The gate is a capacitor, so charging it through a gate resistor Rg follows the RC curve: τ = Rg × Cg, settled after about 5τ. With Cg = 2 nF, Rg = 100 Ω gives τ = 200 ns and 1 µs to settle, a tenth of a 10 µs period at 100 kHz. With Rg = 1 kΩ the gate needs the whole period, so the switch never fully turns on or off.",
                {
                    type: "trace", id: "gate-trace",
                    question: "Cg = 2 nF. For each gate resistor find τ and the settle time (5τ), in nanoseconds, and compare with a 100 kHz period of 10,000 ns.",
                    columns: ["Rg (Ω)", "τ (ns)", "Settle time, 5τ (ns)", "Share of a 100 kHz period (%)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["100", { answer: "200" }, { answer: "1000" }, { answer: "10" }],
                        ["1000", { answer: "2000" }, { answer: "10000" }, { answer: "100" }],
                        ["10", { answer: "20" }, { answer: "100" }, { answer: "1" }]
                    ],
                    hint: "τ = Rg × 2 nF, and settle is 5τ.",
                    explanation: "100 × 2e-9 = 200 ns, so 1000 ns to settle, which is 10% of 10,000 ns. 1 kΩ gives a settle time equal to the whole period."
                },
                "A pull-down resistor from gate to ground, here 10 kΩ, keeps the gate off when nothing drives it, for example while the microcontroller resets. It costs 3.3 V / 10 kΩ = 0.33 mA when the pin is high.",
                {
                    type: "fill", id: "pulldown-i",
                    question: "How much current, in milliamps, flows through a 10 kΩ pull-down when the pin drives 3.3 V? (A number, to two decimal places.)",
                    answers: ["0.33"],
                    hint: "3.3 / 10,000.",
                    explanation: "0.00033 A is 0.33 mA, a tiny cost for a gate that stays off."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-mosfet", title: "Pick a MOSFET for a 3.3 V pin",
                    brief: "Choose a load of 2 to 5 A at 12 V, and find two MOSFETs that could switch it: one logic-level part and one specified only at 10 V. For each, read Rds(on) at 3.3 V from the datasheet graphs or tables (or note that there is none). Work out the conduction loss for each, choose a gate resistor and a pull-down, and show that the gate settles well within a period at your switching frequency.",
                    rules: [
                        "Note each part's threshold and Rds(on) at the gate voltage you really have",
                        "Work out the voltage across it and the power at your load current",
                        "Choose a gate resistor, work out τ and the settle time, and compare with your period",
                        "Choose a pull-down and say what it protects against"
                    ],
                    lookFor: ["Is your chosen part's Rds(on) quoted at or below 3.3 V?", "Does the gate settle in a small share of the period?"],
                    push: "Find the part's Rds(on) at the hot junction temperature and redo the power.",
                    reflect: {
                        question: "What tripped you up in the datasheet?",
                        options: [
                            { label: "Finding Rds(on) at my gate voltage", next: "Headline figures are at the best conditions. Look for the curves or table at your actual Vgs." },
                            { label: "Threshold versus fully on", next: "Vth is where it just starts to conduct. Full turn-on needs well above it." },
                            { label: "Gate capacitance", next: "Gate charge and capacitance decide how fast a weak pin can switch a big part. Read Qg and Ciss." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A MOSFET is controlled by gate voltage and takes no steady gate current. It is off below Vth and, well above it, is a small resistor Rds(on).",
        "Conduction loss is I² × Rds(on). Use the Rds(on) quoted at your own gate voltage: a 3.3 V pin needs a logic-level part.",
        "The gate is a capacitor: τ = Rg × Cg, settled after 5τ. A pull-down keeps the gate off when it is not driven."
    ],
    quiz: [
        {
            question: "Your MOSFET on a 3.3 V pin gets hot although the current is modest. What is the likely cause?",
            choices: ["It is not fully on at 3.3 V", "Its threshold is too low", "The pull-down is too large"],
            answer: 0,
            explanation: "A part specified at 10 V can have a high resistance at 3.3 V."
        },
        {
            question: "Your PWM switches a MOSFET at 100 kHz and the output looks sluggish. The gate resistor is 1 kΩ with 2 nF. What is wrong?",
            choices: ["The gate settles too slowly", "The gate resistor is too small", "The load is too light"],
            answer: 0,
            explanation: "The settle time equals the whole 10 µs period."
        },
        {
            question: "A load turns on briefly every time the microcontroller resets. What is the fix?",
            choices: ["A gate pull-down", "A bigger load", "A smaller gate resistor"],
            answer: 0,
            explanation: "A floating gate can turn the MOSFET on, and the pull-down holds it off."
        },
        {
            question: "A MOSFET carries 5 A with 20 mΩ. How much does it dissipate?",
            choices: ["0.5 W", "0.1 W", "5 W"],
            answer: 0,
            explanation: "25 × 0.02 = 0.5 W."
        }
    ]
};
