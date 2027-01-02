// Unit 6, step 6 of Intro Electronics: switching loss, heat and P-channel high-side switching, in the short task-first shape.
export const mosfetLossHeatAndPChannel = {
    unit: 6,
    order: 6,
    slug: "mosfet-loss-heat-and-p-channel",
    format: "task",
    title: "MOSFET loss, heat and P-channel",
    summary: "Switching loss that grows with frequency, junction temperature, the body diode, and P-channel switches for the high side.",
    minutes: 12,
    sections: [
        {
            heading: "Switching loss",
            blocks: [
                "Conduction loss is only half of the heat. During each rise and fall the voltage across the switch and the current through it are both partly nonzero, and their product is power. A simple estimate is P(switching) = ½ × V × I × (tr + tf) × f. Doubling the frequency doubles the loss. The gate costs energy too: the gate-drive power is Qg × Vgs × f, so 20 nC at 10 V and 100 kHz is 20 mW.",
                {
                    type: "trace", id: "loss-trace",
                    question: "A MOSFET switches 12 V and 5 A with tr + tf = 100 ns and Rds(on) = 20 mΩ. Find the losses at each frequency, in watts, to one decimal place.",
                    columns: ["Frequency", "Conduction (W)", "Switching (W)", "Total (W)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["10 kHz", "0.5", { answer: "0.0" }, { answer: "0.5" }],
                        ["100 kHz", "0.5", { answer: "0.3" }, { answer: "0.8" }],
                        ["1 MHz", "0.5", { answer: "3.0" }, { answer: "3.5" }]
                    ],
                    hint: "Switching is 0.5 × 12 × 5 × 100 ns × f.",
                    explanation: "Switching loss is 0.03 W, 0.3 W and 3.0 W, growing with frequency while conduction stays at 0.5 W. Above about 100 kHz switching loss dominates."
                },
                {
                    type: "fill", id: "gate-drive-power",
                    question: "A MOSFET has Qg = 20 nC and is driven with 10 V at 100 kHz. What is the gate-drive power, in milliwatts? (A whole number.)",
                    answers: ["20"],
                    hint: "Qg × Vgs × f.",
                    explanation: "20 nC × 10 V × 100,000 per second = 0.02 W, which is 20 mW."
                }
            ]
        },
        {
            heading: "Heat",
            blocks: [
                "All of that power becomes heat, and Tj = Ta + P × θJA, with θJA about 62 °C per watt for a bare TO-220. Rds(on) rises with temperature, often by half or more when hot, so the loss grows as the part warms. It is stable, because a hot spot carries less current, which is also why MOSFETs can be paralleled.",
                {
                    type: "fill", id: "mosfet-tj",
                    question: "A TO-220 MOSFET dissipates 0.8 W in a 25 °C room, with θJA = 62 °C per watt. What is the junction temperature, in °C, rounded to the nearest degree? (A whole number.)",
                    answers: ["75"],
                    hint: "25 + 0.8 × 62.",
                    explanation: "0.8 × 62 = 49.6 °C of rise, so the junction is at about 75 °C, well below the usual 150 °C maximum."
                },
                {
                    type: "fill", id: "hot-conduction",
                    question: "When hot, Rds(on) rises from 20 mΩ to 30 mΩ. What is the conduction loss at 5 A, in watts? (To two decimal places.)",
                    answers: ["0.75"],
                    hint: "25 × 0.03.",
                    explanation: "25 × 0.03 = 0.75 W, up from 0.5 W when cool. Figures at 25 °C understate the heat of a hot part."
                }
            ]
        },
        {
            heading: "The body diode and P-channel",
            blocks: [
                "Every power MOSFET contains a body diode from source to drain. It is reverse-biased in normal use, but conducts if the drain falls below the source by about 0.7 V, as it does when a coil's current flows after the switch turns off. A P-channel MOSFET is the mirror image of an N-channel one, and makes a simple high-side switch: the source goes to the supply, and it turns on when the gate is pulled below the source by more than the threshold. With the source at 12 V, a gate at 12 V is off, and a gate at 0 V gives Vgs = −12 V, fully on.",
                "In series with a battery, a P-channel MOSFET protects against a reversed connection and drops only I × Rds(on), instead of the 0.7 V of a series diode.",
                {
                    type: "trace", id: "polarity-trace",
                    question: "A circuit draws 2 A. Compare a series diode (0.7 V drop) with a P-channel MOSFET (Rds(on) = 30 mΩ) for reverse-polarity protection.",
                    columns: ["Protection", "Voltage drop (V)", "Power lost (W)"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["Series diode", "0.7", { answer: "1.4" }],
                        ["P-channel MOSFET", { answer: "0.06" }, { answer: "0.12" }]
                    ],
                    hint: "The MOSFET drop is 2 A × 0.03 Ω.",
                    explanation: "The diode wastes 1.4 W and the MOSFET only 0.12 W, since the drop is 0.06 V. The MOSFET is more than ten times as efficient."
                },
                {
                    type: "choice", id: "pch-off",
                    question: "A P-channel MOSFET has its source at 12 V. What gate voltage turns it off?",
                    choices: [
                        "About 12 V, so that the gate-source voltage is zero",
                        "0 V, so that the gate-source voltage is −12 V",
                        "Any voltage, since the gate takes no current"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That turns it fully on. A P-channel conducts when the gate is below the source.",
                        "The gate takes no steady current, but its voltage relative to the source decides the state."
                    ],
                    explanation: "A P-channel is off when Vgs is near zero, so the gate is held at the source voltage."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-mosfet-loss", title: "Find the best switching frequency",
                    brief: "For a MOSFET you chose earlier, build a small table of total loss (conduction, switching and gate drive) at five frequencies from 1 kHz to 1 MHz, using its datasheet Rds(on), rise and fall times and gate charge. Find the frequency where switching loss equals conduction loss, estimate the junction temperature at three frequencies, and say which frequency you would choose for a motor and why. A spreadsheet or a short script is fine.",
                    rules: [
                        "Take Rds(on), tr, tf and Qg from the datasheet, and say where each came from",
                        "Tabulate conduction, switching and gate-drive loss at five frequencies",
                        "Find where switching loss passes conduction loss, and estimate junction temperatures",
                        "Pick a frequency for a motor and justify it in one or two sentences"
                    ],
                    lookFor: ["Does your table show switching loss rising in step with frequency?", "Is your chosen frequency's junction temperature well below the maximum?"],
                    push: "Add a reverse-polarity P-channel to the same design and compare its loss with a diode.",
                    reflect: {
                        question: "What would you change first to cut the loss?",
                        options: [
                            { label: "Lower the frequency", next: "Switching loss is proportional to frequency, so this is the cheapest lever. The limit is what the load can tolerate." },
                            { label: "A part with lower Rds(on)", next: "This cuts conduction loss, but such parts often have more gate charge, so check both." },
                            { label: "Faster edges", next: "Shorter rise and fall times cut switching loss, but can cause ringing and noise, so they are a trade." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Switching loss is about ½ × V × I × (tr + tf) × f, so it grows with frequency, while conduction stays I² × Rds(on). Gate drive costs Qg × Vgs × f.",
        "Tj = Ta + P × θJA, and Rds(on) rises as the part heats, so check the hot figure and not the 25 °C one.",
        "A P-channel MOSFET switches the high side, off at Vgs = 0 and on when the gate is below the source. In series with a battery it protects against reversal with a far smaller drop than a diode."
    ],
    quiz: [
        {
            question: "Your MOSFET runs cool at 10 kHz but hot at 1 MHz with the same current. Why?",
            choices: ["Switching loss grows with frequency", "Conduction loss grows with frequency", "Rds(on) doubles"],
            answer: 0,
            explanation: "Each edge costs energy, so more edges per second means more heat."
        },
        {
            question: "You need reverse-polarity protection for a 2 A battery circuit and want little lost voltage. What do you use?",
            choices: ["A P-channel MOSFET", "A series diode", "A bigger resistor"],
            answer: 0,
            explanation: "It drops about 0.06 V against the diode's 0.7 V."
        },
        {
            question: "A P-channel MOSFET's source is at 12 V. How do you turn it on?",
            choices: ["Pull the gate to 0 V", "Raise the gate to 12 V", "Leave the gate open"],
            answer: 0,
            explanation: "It conducts when the gate is below the source by more than the threshold."
        },
        {
            question: "A part's Rds(on) rises as it warms. What does that do to the heat?",
            choices: ["It increases", "It decreases", "Nothing"],
            answer: 0,
            explanation: "Conduction loss is I² × R, so higher R means more heat."
        }
    ]
};
