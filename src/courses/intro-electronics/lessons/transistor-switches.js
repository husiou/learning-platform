// Unit 6, step 2 of Intro Electronics: the BJT as a switch. Worked numbers on a 12 V lamp driven from a 5 V signal;
// the learner's own switch design, calculation and simulation are for the unit project.
export const transistorSwitches = {
    unit: 6,
    order: 2,
    slug: "transistor-switches",
    title: "The transistor as a switch",
    summary: "How a small base current switches a much larger load current: saturation, forced beta, the base resistor and power.",
    minutes: 60,
    sections: [
        {
            heading: "A small current controls a big one",
            blocks: [
                {
                    type: "choice", id: "pretest-switch", pretest: true,
                    question: "Before we explain it: a logic pin can supply only a few milliamps, but a lamp needs 100 mA at 12 V. What do you think lets a tiny signal turn the lamp on and off?",
                    choices: [
                        "A transistor: a small current in one terminal controls a larger one",
                        "A bigger resistor placed between the pin and the lamp",
                        "A diode in series with the pin"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A resistor only limits current. It cannot make a small signal control a bigger one.",
                        "A diode passes current one way. It cannot amplify or switch a bigger current."
                    ],
                    explanation: "A transistor is a current-controlled valve: a small base current lets a much larger collector current flow."
                },
                "An NPN bipolar transistor (BJT) has three terminals: base, collector and emitter. Current into the base lets a larger current flow from the collector to the emitter. Used as a switch, the emitter goes to ground, the load sits between the supply and the collector, and the control signal reaches the base through a resistor.",
                { type: "figure", diagram: "bjt-switch", caption: "A 5 V logic signal switching a 12 V, 98 mA lamp. The load is on the collector side, the emitter is grounded." },
                {
                    type: "choice", id: "which-terminal",
                    question: "In a low-side NPN switch, where does the load go?",
                    choices: ["Between the supply and the collector", "Between the base and the signal", "Between the emitter and ground, always"],
                    answer: 0,
                    feedback: [
                        "",
                        "That is where the base resistor goes.",
                        "A low-side switch grounds the emitter directly, so the transistor is the load's connection to ground."
                    ],
                    explanation: "Current flows supply, load, collector, emitter, ground. The transistor completes or breaks the path."
                }
            ]
        },
        {
            heading: "Saturation and forced beta",
            blocks: [
                "In its amplifying region the collector current is the base current times the gain β (typically 100 or more). A switch should not live there. Instead it is driven into saturation: so much base current that the transistor is as fully on as it can be, dropping only about 0.2 V from collector to emitter (VCE(sat)). To guarantee that even for a weak transistor, design with a forced beta, usually 10: the base current is a tenth of the load current.",
                {
                    type: "fill", id: "ib-100",
                    question: "A load needs 100 mA. With a forced beta of 10, what base current, in milliamps, should you supply? (A number.)",
                    answers: ["10"],
                    hint: "IB = IC / 10.",
                    explanation: "100 mA / 10 = 10 mA."
                },
                {
                    type: "choice", id: "why-forced",
                    question: "The datasheet says the gain is at least 100 at 100 mA. Why design the switch with a forced beta of only 10?",
                    choices: [
                        "It leaves margin so weak, warm parts still saturate",
                        "A smaller base current wastes less power in the load",
                        "Beta cannot be more than 10"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The load current does not depend on the base current once saturated. The extra base current is a margin.",
                        "Gain can be far higher. A forced beta is a design choice, not a limit."
                    ],
                    explanation: "Gain varies between parts and with temperature. Driving a tenth of the load current as base current keeps it saturated whatever the actual gain."
                }
            ]
        },
        {
            heading: "Choosing the base resistor",
            blocks: [
                "The base-emitter junction behaves like a diode with about 0.7 V across it when on. The base resistor drops the rest of the control voltage: RB = (Vin - 0.7) / IB.",
                {
                    type: "trace", id: "rb-trace", finish: { step: 1, of: 1 },
                    question: "Design the base resistor with a forced beta of 10. Give the base current in mA and the resistor in ohms, for a 5 V control signal. The first row is done.",
                    columns: ["Load current (mA)", "Base current (mA)", "RB for 5 V in (Ω)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["100", "10", "430"],
                        ["50", { answer: "5" }, { answer: "860" }],
                        ["20", { answer: "2" }, { answer: "2150" }]
                    ],
                    hint: "IB = IC / 10, then RB = (5 - 0.7) / IB.",
                    explanation: "(5 - 0.7) / 0.005 = 860 Ω and (5 - 0.7) / 0.002 = 2150 Ω."
                },
                {
                    type: "fill", id: "rb-33",
                    question: "The control signal is only 3.3 V and the load is 100 mA (base current 10 mA). What base resistor, in ohms? (A number, to the nearest ohm.)",
                    answers: ["260"],
                    hint: "(3.3 - 0.7) / 0.01.",
                    explanation: "2.6 V / 10 mA = 260 Ω. A lower control voltage needs a smaller resistor."
                },
                {
                    type: "choice", id: "std-value",
                    question: "The calculation gives 430 Ω, but the nearest standard values are 390 Ω and 470 Ω. Which is the safer choice for a switch?",
                    choices: [
                        "390 Ω, which gives a little more base current than the minimum",
                        "470 Ω, which gives a little less base current than the minimum",
                        "Either, it makes no difference"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That gives about 9.1 mA, less than the 10 mA wanted, which cuts into the saturation margin.",
                        "A switch needs at least the designed base current, so the choice matters."
                    ],
                    explanation: "390 Ω gives (5 - 0.7) / 390 = 11 mA. Round the base current up, not down."
                }
            ]
        },
        {
            heading: "Power: on, off and in between",
            blocks: [
                "A good switch wastes almost no power. Fully on, the transistor drops about 0.2 V while carrying the load current. Fully off, it carries no current. The worst case is halfway, where it drops a lot of voltage and carries a lot of current at once. For the 120 Ω lamp on 12 V, the saturated switch carries (12 - 0.2) / 120 = 98.3 mA and dissipates about 20 mW. Held at VCE = 6 V, it would carry 50 mA and dissipate 300 mW, fifteen times more.",
                {
                    type: "trace", id: "switch-power",
                    question: "For the 120 Ω lamp on 12 V, find the transistor's current and power in each state, to one decimal place.",
                    columns: ["State", "VCE (V)", "Current (mA)", "Transistor power (mW)"],
                    rowLabels: ["On (saturated)", "Halfway", "Off"],
                    rows: [
                        ["On (saturated)", "0.2", { answer: "98.3" }, { answer: "19.7" }],
                        ["Halfway", "6", { answer: "50" }, { answer: "300" }],
                        ["Off", "12", "0", "0"]
                    ],
                    hint: "Current is (12 - VCE) / 120. Power is VCE x current.",
                    explanation: "On: 11.8 / 120 = 98.3 mA, 0.2 x 98.3 = 19.7 mW. Halfway: 6 / 120 = 50 mA, 6 x 50 = 300 mW."
                },
                {
                    type: "fill", id: "lamp-current",
                    question: "What current, in milliamps, does the saturated switch carry through the 120 Ω lamp on 12 V? (A number, to the nearest milliamp.)",
                    answers: ["98"],
                    hint: "(12 - 0.2) / 120.",
                    explanation: "11.8 / 120 = 0.0983 A, about 98 mA."
                },
                {
                    type: "choice", id: "why-saturate",
                    question: "Why is it important to drive a switching transistor fully on or fully off?",
                    choices: [
                        "In between, it drops voltage while carrying current and heats up",
                        "In between, it makes the load brighter and the circuit more efficient",
                        "In between, it uses no power"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Brightness would fall, since the load sees less voltage.",
                        "It uses the most power in between."
                    ],
                    explanation: "Power is VCE x IC. Both are large at once only in the middle."
                }
            ]
        },
        {
            heading: "Turning off cleanly",
            blocks: [
                "Turning a switch off should be as certain as turning it on. Two habits help. First, add a pull-down resistor of about 10 kΩ from the base to ground. When the control pin is floating, for example while the chip is resetting, it holds the base at 0 V so that leakage cannot turn the load on. It wastes almost nothing, because the base only sits at about 0.7 V when it is on.",
                "Second, know that a saturated transistor is slow to turn off. In saturation the base is flooded with stored charge, and that charge has to drain before the collector current starts to fall. This storage time is typically hundreds of nanoseconds, and it grows the harder you overdrive the base. A forced beta of 10 is a compromise: enough base current to stay saturated, not so much that switching becomes slow and the base circuit wastes power.",
                {
                    type: "fill", id: "pulldown-current",
                    question: "A 10 kΩ pull-down sits across the base-emitter junction. With the base at 0.7 V, how much current does it carry, in microamps? (A whole number.)",
                    answers: ["70"],
                    hint: "Current = 0.7 V / 10,000 Ω. One microamp is 0.000001 A.",
                    explanation: "0.7 / 10,000 = 0.00007 A, which is 70 µA. For a base current of several milliamps that is negligible, but it is enough to keep the transistor firmly off when nothing drives the base."
                },
                {
                    type: "choice", id: "storage-time",
                    question: "Why does driving the base much harder than needed make the transistor slower to turn off?",
                    choices: [
                        "Extra charge is stored in the base and must drain before the current falls",
                        "The base resistor gets hotter, so its value drifts as it heats up",
                        "A transistor can only switch a limited number of times in its life"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Resistor heating is not the cause. The delay is inside the transistor.",
                        "Switching a transistor does not wear it out in this way. The delay is from stored charge."
                    ],
                    explanation: "Deep saturation stores extra charge in the base. Turn-off cannot begin until it is removed, so heavier overdrive means a longer storage time."
                }
            ]
        },
        {
            heading: "PNP and switching the high side",
            blocks: [
                "An NPN switch sits between the load and ground, so it is called a low-side switch. A PNP transistor does the opposite job: the emitter goes to the supply, the load goes between the collector and ground, and it turns on when the base is pulled below the emitter by about 0.7 V, with current flowing out of the base. This is a high-side switch, useful when the load must stay connected to ground.",
                "There is a catch when the logic runs from a lower voltage than the load. Suppose a PNP's emitter is at 12 V and a 3.3 V microcontroller drives its base. Even with the pin high, the base is 12 - 3.3 = 8.7 V below the emitter, far above the 0.7 V needed, so the transistor never turns off. A level-shifting stage, such as a small NPN pulling the base down through a resistor, solves it.",
                {
                    type: "fill", id: "pnp-vbe",
                    question: "A PNP emitter is at 12 V and its base is held at 3.3 V (a logic high). How many volts is the emitter above the base? (A number.)",
                    answers: ["8.7"],
                    hint: "Emitter voltage minus base voltage.",
                    explanation: "12 - 3.3 = 8.7 V. The transistor needs only about 0.7 V to turn on, so it stays on. The base would have to rise to about 11.3 V to switch it off."
                },
                {
                    type: "choice", id: "high-low-side",
                    question: "A load must have one side permanently connected to ground. Which switch arrangement do you need?",
                    choices: [
                        "A high-side switch, such as a PNP, between the supply and the load",
                        "A low-side switch, such as an NPN transistor, between the load and ground",
                        "Either one, since only the direction of the current matters"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A low-side switch cuts the load off from ground, which is the connection that must stay.",
                        "The side matters: the switch is placed in the connection that you are allowed to break."
                    ],
                    explanation: "If the ground side must stay connected, the switch has to go on the supply side, and that is the high side."
                }
            ]
        },
        {
            heading: "How hot does it get?",
            blocks: [
                "Power turns into heat in the transistor, and the junction temperature rises above the surrounding air by the power times the thermal resistance: Tj = Ta + P x thetaJA. A small TO-92 package has a thetaJA of about 200 °C per watt. The junction must stay below its maximum, typically 150 °C, and a design should keep well away from it.",
                {
                    type: "trace", id: "temp-trace",
                    question: "Using thetaJA = 200 °C/W and an ambient of 25 °C, find the junction temperature for the lamp switch from earlier, saturated and held half-on. Round to the nearest degree.",
                    columns: ["Condition", "Power (W)", "Junction (°C)"],
                    rowLabels: ["saturated", "half on"],
                    rows: [
                        ["Saturated, 20 mW", "0.02", { answer: "29" }],
                        ["Held at VCE = 6 V, 300 mW", "0.3", { answer: "85" }]
                    ],
                    hint: "Temperature rise = power x 200. Add 25 °C.",
                    explanation: "0.02 x 200 = 4 °C of rise, so 29 °C. 0.3 x 200 = 60 °C of rise, so 85 °C. Switching hard on or off keeps the part cool; lingering in between nearly cooks it."
                }
            ]
        },
        {
            heading: "Inductive loads",
            blocks: [
                "A relay coil or motor is an inductor. When the transistor switches off, the inductor tries to keep its current flowing, so the voltage across it spikes, easily past the transistor's rating. The standard fix is a flyback diode across the coil, with the cathode towards the supply. While the coil is on, the diode is reverse-biased and does nothing. When the transistor turns off, the diode gives the coil's current a path to circulate, which clamps the spike to about 0.7 V above the supply.",
                {
                    type: "choice", id: "flyback",
                    question: "A flyback diode is placed across a relay coil, cathode to the supply side. While the relay is on, what does the diode do?",
                    choices: [
                        "Nothing: it is reverse-biased and carries no current",
                        "It carries the full coil current all the while the relay is on",
                        "It short-circuits the supply"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That only happens at turn-off, as the coil's current decays through it.",
                        "The coil's voltage is positive at the supply end, which reverse-biases the diode."
                    ],
                    explanation: "Reverse biased, the diode is an open circuit. It only conducts when the coil tries to reverse its voltage."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "No base resistor",
                    text: "The base-emitter junction is a diode. Connect a logic pin straight to it and it draws far too much current."
                },
                {
                    type: "note", title: "Using the datasheet gain as the design value",
                    text: "Gain varies a lot. Use a forced beta of about 10 to be sure of saturation."
                },
                {
                    type: "note", title: "Leaving the transistor half on",
                    text: "A slowly rising control signal can leave it in the linear region for a moment, where it dissipates the most power."
                },
                {
                    type: "note", title: "Forgetting the flyback diode",
                    text: "Any coil needs one. The spike can destroy the transistor without any warning."
                }
            ]
        }
    ],
    recap: [
        "A small base current switches a much larger collector current. In a low-side switch the emitter is grounded and the load is between the supply and the collector.",
        "Design for saturation with a forced beta of about 10: IB = IC / 10 and RB = (Vin - 0.7) / IB. Round the base current up.",
        "Saturated, the transistor drops about 0.2 V (about 20 mW at 98 mA). Half on, it can dissipate fifteen times as much, so drive it fully on or fully off.",
        "An inductive load needs a flyback diode across it to clamp the spike at turn-off.",
        "Add a base pull-down (about 10 kΩ) so the load stays off when the control pin floats. Saturation stores charge, so heavy overdrive means a slower turn-off.",
        "A PNP gives a high-side switch, but with a lower-voltage logic signal it never turns off: check the emitter-to-base voltage, and level-shift.",
        "Junction temperature is Ta + P x thetaJA. Fully on or fully off keeps P tiny, and half-on is the dangerous case."
    ],
    quiz: [
        {
            question: "Which terminal does the control signal go to in an NPN switch?",
            choices: ["The base, through a resistor", "The collector", "The emitter"],
            answer: 0,
            explanation: "The base controls the larger current."
        },
        {
            question: "About how much does a saturated transistor drop from collector to emitter?",
            choices: ["About 0.2 V", "About 5 V", "About 0.7 V across the load"],
            answer: 0,
            explanation: "VCE(sat) is a few tenths of a volt."
        },
        {
            question: "What base current does a 100 mA load need at a forced beta of 10?",
            choices: ["10 mA", "1 mA", "100 mA"],
            answer: 0,
            explanation: "100 / 10 = 10 mA."
        },
        {
            question: "What is RB for 10 mA of base current from a 5 V signal?",
            choices: ["430 Ω", "500 Ω", "50 Ω"],
            answer: 0,
            explanation: "(5 - 0.7) / 0.01 = 430."
        },
        {
            question: "What is RB for 10 mA of base current from a 3.3 V signal?",
            choices: ["260 Ω", "330 Ω", "430 Ω"],
            answer: 0,
            explanation: "(3.3 - 0.7) / 0.01 = 260."
        },
        {
            question: "What current does the 12 V, 120 Ω lamp carry when the switch is saturated?",
            choices: ["About 98 mA", "About 100 mA exactly", "About 10 mA"],
            answer: 0,
            explanation: "(12 - 0.2) / 120 = 98.3 mA."
        },
        {
            question: "How much power does the saturated transistor dissipate in that circuit?",
            choices: ["About 20 mW", "About 300 mW", "About 1 W"],
            answer: 0,
            explanation: "0.2 V x 98.3 mA = 19.7 mW."
        },
        {
            question: "How much would it dissipate if held at VCE = 6 V?",
            choices: ["300 mW", "20 mW", "0 mW"],
            answer: 0,
            explanation: "6 V x 50 mA = 300 mW."
        },
        {
            question: "What does a flyback diode protect against?",
            choices: ["The voltage spike when an inductive load is switched off", "Too much base current", "A supply that is connected the wrong way round by mistake"],
            answer: 0,
            explanation: "It gives the coil's current a path at turn-off."
        }
    ]
};
