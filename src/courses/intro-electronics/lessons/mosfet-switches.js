// Unit 6, step 3 of Intro Electronics: the MOSFET as a switch. Worked numbers on a 12 V, 6 ohm load driven from a 3.3 V pin;
// the learner's own device choice, calculation and simulation are for the unit project.
export const mosfetSwitches = {
    unit: 6,
    order: 3,
    slug: "mosfet-switches",
    title: "MOSFET switches",
    summary: "A voltage-controlled switch: threshold voltage, Rds(on), conduction loss, logic-level parts and gate timing.",
    minutes: 60,
    sections: [
        {
            heading: "Controlled by voltage",
            blocks: [
                {
                    type: "choice", id: "pretest-mosfet", pretest: true,
                    question: "Before we explain it: a BJT switch needs a steady base current of about a tenth of the load current. What do you expect a MOSFET switch to need at its gate, once it has settled on?",
                    choices: [
                        "Almost no steady current, only a voltage",
                        "The same base-style current",
                        "More current than a BJT"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The gate is insulated from the channel, so no steady current flows in.",
                        "It needs less, not more, in steady state."
                    ],
                    explanation: "The gate of a MOSFET is separated from the channel by an insulating layer, like a capacitor. A voltage on it controls the channel, and once the gate has charged, no current flows."
                },
                "An N-channel enhancement MOSFET has a gate, a drain and a source. When the gate-source voltage Vgs is below the threshold voltage Vth, the channel does not conduct and the switch is off. As Vgs rises well above Vth, the channel turns on, and between drain and source it behaves like a small resistor, Rds(on). Wired as a low-side switch, the source is grounded, the load goes between the supply and the drain, and the control voltage drives the gate.",
                { type: "figure", diagram: "mosfet-switch", caption: "A 3.3 V signal switching a 12 V load. The gate takes no steady current; the pull-down keeps it off when the input is not driven." },
                {
                    type: "choice", id: "vgs-off",
                    question: "A MOSFET has Vth = 2 V. With Vgs = 0 V, what is the switch doing?",
                    choices: ["Off: Vgs is below the threshold", "On, like a small resistor", "Half on"],
                    answer: 0,
                    feedback: [
                        "",
                        "It turns on only when Vgs is above Vth by a good margin.",
                        "It is off below Vth. Between a little above Vth and well above, it is partly on, which a switch should avoid."
                    ],
                    explanation: "0 V is below 2 V, so there is no channel."
                }
            ]
        },
        {
            heading: "Rds(on) and conduction loss",
            blocks: [
                "A fully on MOSFET has a small drain-source resistance Rds(on), given in the datasheet for a stated gate voltage. The voltage across it is I x Rds(on), and the heat it makes is P = I² x Rds(on). Compare that with a BJT's fixed 0.2 V drop: a MOSFET has no fixed drop, so at low currents it wastes very little, and the lower the resistance, the cooler it runs.",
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
                    hint: "Vds = I x Rds(on) and power = I² x Rds(on).",
                    explanation: "2 x 0.5 = 1 V and 2² x 0.5 = 2 W. 2 x 0.02 = 0.04 V and 4 x 0.02 = 0.08 W. Ten times the resistance means ten times the heat."
                },
                {
                    type: "fill", id: "loss-20m",
                    question: "A MOSFET with Rds(on) = 20 mΩ carries 5 A. How many watts does it dissipate? (A number.)",
                    answers: ["0.5", ".5"],
                    hint: "I² x R = 25 x 0.02.",
                    explanation: "25 x 0.02 = 0.5 W."
                },
                {
                    type: "choice", id: "rds-compare",
                    question: "Two MOSFETs both carry 3 A. One has Rds(on) 10 mΩ, the other 100 mΩ. Which runs hotter?",
                    choices: ["The 100 mΩ part, ten times hotter", "The 10 mΩ part, because it is the smaller one", "They run the same"],
                    answer: 0,
                    feedback: [
                        "",
                        "Lower resistance means less heat at the same current.",
                        "Heat is I² x R, so the resistance matters."
                    ],
                    explanation: "9 x 0.1 = 0.9 W versus 9 x 0.01 = 0.09 W."
                }
            ]
        },
        {
            heading: "Logic-level gate drive",
            blocks: [
                "The key trap is gate voltage. Rds(on) in the datasheet is guaranteed only at the Vgs it quotes. A standard MOSFET is specified at 10 V, which a 3.3 V logic pin cannot give: at 3.3 V it may be barely on, with a resistance many times higher, or still off. A logic-level MOSFET is specified at 4.5 V or even 2.5 V. For 3.3 V drive, pick one whose Rds(on) is stated at 3.3 V or lower. Check also that the switch is in its ohmic region, where it behaves like a resistor: Vds must stay below Vgs - Vth.",
                {
                    type: "fill", id: "overdrive",
                    question: "With a 3.3 V gate drive and Vth = 2 V (worst case), how many volts of overdrive (Vgs - Vth) are there? (A number.)",
                    answers: ["1.3"],
                    hint: "3.3 - 2.",
                    explanation: "3.3 - 2 = 1.3 V. A part with a threshold that close to the drive has a poor Rds(on) there."
                },
                {
                    type: "choice", id: "pick-part",
                    question: "A 3.3 V microcontroller pin must switch a 5 A load. Which MOSFET datasheet claim should you look for?",
                    choices: [
                        "Rds(on) specified at Vgs = 2.5 V or 3.3 V (logic level)",
                        "Rds(on) specified only at Vgs = 10 V",
                        "The highest possible threshold voltage, for safety margin"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "At 3.3 V that part may not be fully on, and the quoted resistance would not apply.",
                        "A high threshold makes it harder to turn on from 3.3 V."
                    ],
                    explanation: "Only a datasheet number given at your actual gate voltage tells you the real conduction loss."
                }
            ]
        },
        {
            heading: "Gate timing and the pull-down",
            blocks: [
                "A gate is a capacitor, so charging it through a gate resistor Rg follows the RC curve from the earlier lesson. The time constant is τ = Rg x Cg, and the gate is settled after about 5τ. With Cg = 2 nF, Rg = 100 Ω gives τ = 200 ns and 1 µs to settle. At 100 kHz PWM the period is 10 µs, so that is a tenth of each cycle. With Rg = 1 kΩ, τ = 2 µs and the gate needs 10 µs, the whole period, so the switch never gets fully on or off.",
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
                    hint: "τ = Rg x 2 nF, then x 5. Divide by 10,000 ns for the share.",
                    explanation: "100 x 2e-9 = 200 ns, so 1000 ns to settle, which is 10% of 10,000 ns. 1 kΩ gives a settle time equal to the whole period."
                },
                "A pull-down resistor from gate to ground, here 10 kΩ, keeps the gate at 0 V when nothing drives it, for example while the microcontroller is resetting. Otherwise the gate could float, pick up noise and turn the load on. It does waste a little current when the pin is high: 3.3 V / 10 kΩ = 0.33 mA.",
                {
                    type: "fill", id: "pulldown-i",
                    question: "How much current, in milliamps, flows through a 10 kΩ pull-down when the pin drives 3.3 V? (A number, to two decimal places.)",
                    answers: ["0.33"],
                    hint: "3.3 / 10000.",
                    explanation: "0.00033 A is 0.33 mA, a tiny cost for a gate that stays off."
                }
            ]
        },
        {
            heading: "Switching loss",
            blocks: [
                "Conduction loss is only half of the heat. Each time the switch changes state, the voltage across it and the current through it are both partly nonzero for a short time, the rise and fall times, and the product is power. A simple estimate is P(switching) = 1/2 x V x I x (tr + tf) x f, where tr and tf are the rise and fall times and f is the switching frequency. Doubling the frequency doubles the loss, which is why switching converters trade size against efficiency.",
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
                    hint: "Conduction is 5 x 5 x 0.02 = 0.5 W at every frequency. Switching is 0.5 x 12 x 5 x 100 ns x f.",
                    explanation: "Switching loss is 0.03 W, 0.3 W and 3.0 W at 10 kHz, 100 kHz and 1 MHz, growing with frequency while conduction stays at 0.5 W. Above about 100 kHz the switching loss dominates."
                },
                "The gate also costs energy: each cycle must charge the gate capacitance. This is quoted as the total gate charge Qg, and the gate-drive power is Qg x Vgs x f. A gate charge of 20 nC at 10 V and 100 kHz costs 20 nC x 10 V x 100 kHz = 20 mW, small beside the other losses here, but it is what limits how fast a weak microcontroller pin can switch a big MOSFET.",
                {
                    type: "fill", id: "gate-drive-power",
                    question: "A MOSFET has Qg = 20 nC and is driven with 10 V at 100 kHz. What is the gate-drive power, in milliwatts? (A whole number.)",
                    answers: ["20"],
                    hint: "Power = Qg x Vgs x f = 0.00000002 x 10 x 100,000 watts.",
                    explanation: "20 nC x 10 V x 100,000 per second = 0.02 W, which is 20 mW."
                }
            ]
        },
        {
            heading: "Heat and temperature",
            blocks: [
                "All of that power becomes heat, and the junction temperature is Tj = Ta + P x thetaJA, where thetaJA is the thermal resistance from junction to the air: about 62 °C per watt for a bare TO-220 package. And unlike the BJT, Rds(on) rises with temperature, often by half or more when hot, so the loss rises as the part warms. The result is stable, since a hot spot carries less current, which is also why MOSFETs can be put in parallel.",
                {
                    type: "fill", id: "mosfet-tj",
                    question: "A TO-220 MOSFET dissipates 0.8 W in a 25 °C room, with thetaJA = 62 °C per watt. What is the junction temperature, in °C, rounded to the nearest degree? (A whole number.)",
                    answers: ["75"],
                    hint: "Rise = 0.8 x 62. Add 25.",
                    explanation: "0.8 x 62 = 49.6 °C of rise, so the junction is at 74.6, which is 75 °C. Well below the usual 150 °C maximum."
                },
                {
                    type: "fill", id: "hot-conduction",
                    question: "When hot, Rds(on) rises from 20 mΩ to 30 mΩ. What is the conduction loss at 5 A, in watts? (To two decimal places.)",
                    answers: ["0.75"],
                    hint: "P = I squared x R = 25 x 0.03.",
                    explanation: "25 x 0.03 = 0.75 W, up from 0.5 W when cool. Datasheet figures at 25 °C understate the heat of a part that is already hot."
                }
            ]
        },
        {
            heading: "High-side switching and the body diode",
            blocks: [
                "Every power MOSFET contains a body diode between source and drain, a side effect of its construction. It is reverse-biased in normal use, but it conducts if the drain falls below the source by about 0.7 V. This is what carries the coil current in a half-bridge when the MOSFET is off. It also matters for polarity protection.",
                "A P-channel MOSFET is the mirror image of an N-channel one, and makes a simple high-side switch: the source goes to the supply, and the device turns on when the gate is pulled below the source by more than the threshold. With the source at 12 V, a gate at 12 V gives Vgs = 0 V and the switch is off, while a gate at 0 V gives Vgs = -12 V, fully on. Put in series with a battery, the P-channel switch protects against reversed connection, dropping only I x Rds(on) instead of the 0.7 V of a series diode.",
                {
                    type: "trace", id: "polarity-trace",
                    question: "A circuit draws 2 A. Compare a series diode (0.7 V drop) with a P-channel MOSFET (Rds(on) = 30 mΩ) for reverse-polarity protection.",
                    columns: ["Protection", "Voltage drop (V)", "Power lost (W)"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["Series diode", "0.7", { answer: "1.4" }],
                        ["P-channel MOSFET", { answer: "0.06" }, { answer: "0.12" }]
                    ],
                    hint: "Diode power is 0.7 x 2. MOSFET drop is I x Rds(on) = 2 x 0.03, and its power is I squared x R.",
                    explanation: "The diode wastes 1.4 W and the MOSFET only 0.12 W, since the drop is 0.06 V. The MOSFET is more than ten times as efficient."
                },
                {
                    type: "choice", id: "pch-off",
                    question: "A P-channel MOSFET has its source at 12 V. What gate voltage turns it off?",
                    choices: [
                        "About 12 V, so that the gate-source voltage is zero",
                        "0 V, so that the gate-source voltage is -12 V",
                        "Any voltage, since the gate takes no current"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That turns it fully on. A P-channel conducts when the gate is below the source.",
                        "The gate takes no steady current, but its voltage relative to the source decides the state."
                    ],
                    explanation: "A P-channel is off when Vgs is near zero, so the gate is held at the source voltage. Pulling the gate low switches it on."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Trusting Rds(on) at the wrong gate voltage",
                    text: "The number is only true at the Vgs it is quoted for. Find the figure for your own drive voltage."
                },
                {
                    type: "note", title: "Leaving the gate floating",
                    text: "A gate with no connection can sit at any voltage. Always give it a pull-down (or pull-up for a P-channel)."
                },
                {
                    type: "note", title: "Confusing threshold with fully on",
                    text: "Vth is where the channel just starts to conduct. Full turn-on needs a gate voltage well above it."
                },
                {
                    type: "note", title: "Ignoring the gate's capacitance at high speed",
                    text: "At high switching frequencies, the gate RC time is a real share of each cycle."
                }
            ]
        }
    ],
    recap: [
        "A MOSFET switch is controlled by gate voltage and takes no steady gate current. It is off below the threshold Vth and, well above it, acts like a small resistor Rds(on).",
        "Conduction loss is I² x Rds(on), and the voltage across the switch is I x Rds(on). Lower Rds(on) means less heat.",
        "Use the Rds(on) quoted at your own gate voltage: a 3.3 V pin needs a logic-level part, not one specified at 10 V.",
        "The gate is a capacitor: τ = Rg x Cg, settled after 5τ. A pull-down resistor keeps the gate off when it is not driven.",
        "Switching loss is about 1/2 x V x I x (tr + tf) x f, so it grows with frequency, while conduction loss stays I squared x Rds(on). Gate drive costs Qg x Vgs x f.",
        "Tj = Ta + P x thetaJA, and Rds(on) rises as the part heats, so check the hot figure rather than the 25 °C one.",
        "A P-channel MOSFET switches the high side (off at Vgs = 0, on when the gate is below the source). In series with a battery it gives polarity protection with a far smaller drop than a diode."
    ],
    quiz: [
        {
            question: "What controls a MOSFET switch?",
            choices: ["The gate-source voltage", "A steady base current", "The drain voltage only"],
            answer: 0,
            explanation: "It is voltage controlled."
        },
        {
            question: "Vth is 2 V and Vgs is 0 V. What is the state?",
            choices: ["Off", "On", "Half on"],
            answer: 0,
            explanation: "Below threshold, there is no channel."
        },
        {
            question: "How much power does a 0.05 Ω MOSFET dissipate carrying 2 A?",
            choices: ["0.2 W", "0.1 W", "2 W"],
            answer: 0,
            explanation: "4 x 0.05 = 0.2 W."
        },
        {
            question: "What is the voltage across a 0.5 Ω MOSFET carrying 2 A?",
            choices: ["1 V", "0.25 V", "4 V"],
            answer: 0,
            explanation: "2 x 0.5 = 1."
        },
        {
            question: "What does a 20 mΩ MOSFET dissipate at 5 A?",
            choices: ["0.5 W", "0.1 W", "5 W"],
            answer: 0,
            explanation: "25 x 0.02 = 0.5 W."
        },
        {
            question: "Why is a 'logic-level' MOSFET needed for a 3.3 V pin?",
            choices: ["Its Rds(on) is specified at a low gate voltage", "It has no gate, so the pin drives it directly", "It needs no threshold voltage at all to turn on"],
            answer: 0,
            explanation: "Ordinary parts are specified at 10 V."
        },
        {
            question: "Cg = 2 nF, Rg = 100 Ω. What is the gate time constant?",
            choices: ["200 ns", "20 ns", "2 µs"],
            answer: 0,
            explanation: "100 x 2e-9 = 200 ns."
        },
        {
            question: "How long does that gate take to settle?",
            choices: ["About 1 µs", "About 200 ns", "About 10 µs"],
            answer: 0,
            explanation: "5 x 200 ns = 1000 ns."
        },
        {
            question: "What is a pull-down resistor for?",
            choices: ["To keep the gate off when it is not driven", "To raise the gate voltage when the pin is high", "To limit the load current"],
            answer: 0,
            explanation: "It holds the gate at 0 V."
        }
    ]
};
