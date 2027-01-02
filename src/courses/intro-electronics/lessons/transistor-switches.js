// Unit 6, step 3 of Intro Electronics: the NPN transistor as a low-side switch, in the short task-first shape.
// Turning off cleanly, PNP, heat and inductive loads are in the next lesson.
export const transistorSwitches = {
    unit: 6,
    order: 3,
    slug: "transistor-switches",
    format: "task",
    title: "Transistor switches",
    summary: "Use a small base current to switch a big load: saturation, forced beta, the base resistor and why half-on is the danger.",
    minutes: 13,
    sections: [
        {
            heading: "A small current controls a big one",
            blocks: [
                "An NPN bipolar transistor (BJT) has three terminals: base, collector and emitter. Current into the base lets a larger current flow from the collector to the emitter. As a switch, the emitter goes to ground, the load sits between the supply and the collector, and the control signal reaches the base through a resistor.",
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
            heading: "Saturation and the base resistor",
            blocks: [
                "In its amplifying region the collector current is the base current times the gain β (typically 100 or more). A switch should not live there. It is driven into saturation instead: so much base current that the transistor is fully on, dropping only about 0.2 V from collector to emitter. Gain varies between parts and with temperature, so design with a forced beta of 10: base current is a tenth of the load current. The base-emitter junction acts like a diode with about 0.7 V across it, so the resistor drops the rest: RB = (Vin − 0.7) / IB.",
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
                    hint: "Base current is load current / 10. Then (5 − 0.7) / base current.",
                    explanation: "(5 − 0.7) / 0.005 = 860 Ω and (5 − 0.7) / 0.002 = 2150 Ω."
                },
                {
                    type: "fill", id: "rb-33",
                    question: "The control signal is only 3.3 V and the load is 100 mA (base current 10 mA). What base resistor, in ohms? (A number, to the nearest ohm.)",
                    answers: ["260"],
                    hint: "(3.3 − 0.7) / 0.01.",
                    explanation: "2.6 V / 10 mA = 260 Ω. A lower control voltage needs a smaller resistor."
                },
                {
                    type: "choice", id: "std-value",
                    question: "The calculation gives 430 Ω, but the nearest standard values are 390 Ω and 470 Ω. Which is the safer choice for a switch?",
                    choices: [
                        "390 Ω, which gives a little more base current than the minimum",
                        "470 Ω, which gives a little less",
                        "Either, it makes no difference"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That gives about 9.1 mA, less than the 10 mA wanted, which cuts into the saturation margin.",
                        "A switch needs at least the designed base current, so the choice matters."
                    ],
                    explanation: "390 Ω gives (5 − 0.7) / 390 = 11 mA. Round the base current up, not down."
                }
            ]
        },
        {
            heading: "Power: on, off and in between",
            blocks: [
                "A good switch wastes almost no power. Fully on, it drops about 0.2 V while carrying the load current. Fully off, it carries none. The worst case is halfway, where it drops a lot of voltage and carries a lot of current at once. For a 120 Ω lamp on 12 V, saturated it carries about 98 mA at 0.2 V, roughly 20 mW. Half on, with 6 V across it, it carries 50 mA and dissipates 300 mW, fifteen times as much.",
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
                    hint: "Current is the voltage across the lamp / 120. Power is VCE × current.",
                    explanation: "On: 11.8 / 120 = 98.3 mA, 0.2 × 98.3 = 19.7 mW. Halfway: 6 / 120 = 50 mA, 6 × 50 = 300 mW."
                },
                {
                    type: "fill", id: "lamp-current",
                    question: "What current, in milliamps, does the saturated switch carry through the 120 Ω lamp on 12 V? (A number, to the nearest milliamp.)",
                    answers: ["98"],
                    hint: "11.8 V across the lamp.",
                    explanation: "11.8 / 120 = 0.0983 A, about 98 mA."
                },
                {
                    type: "choice", id: "why-saturate",
                    question: "Why is it important to drive a switching transistor fully on or fully off?",
                    choices: [
                        "In between, it drops a large voltage while carrying current, so it gets hot",
                        "In between, it makes the load brighter",
                        "In between, it uses no power"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Brightness would fall, since the load sees less voltage.",
                        "It uses the most power in between."
                    ],
                    explanation: "Power is VCE × IC. Both are large at once only in the middle."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-bjt", title: "Design a switch for your own load",
                    brief: "Pick a load that a logic pin cannot drive directly, such as a 12 V lamp or a buzzer, and find its current. Design an NPN switch for it from a 3.3 V or 5 V signal: forced beta, base current, base resistor, standard value, and the transistor's power when saturated. Check that the transistor's maximum collector current is comfortably above your load. If you can, build or simulate it, measure VCE when on, and compare.",
                    rules: [
                        "State the load voltage and current, and the control voltage",
                        "Work out the base current, the resistor and a standard value rounded the safe way",
                        "Work out the transistor's power when saturated and compare it with the part's rating",
                        "Measure or simulate VCE when on and off, and explain any difference from your numbers"
                    ],
                    lookFor: ["Is VCE close to 0.2 V when on?", "Does the load get almost the full supply voltage?"],
                    push: "Halve the base current and predict what happens to VCE and to the transistor's power.",
                    reflect: {
                        question: "What would you check first if it did not switch?",
                        options: [
                            { label: "The base current", next: "Too little base current leaves it out of saturation, so VCE is high and it heats. Measure the voltage across the base resistor." },
                            { label: "The wiring of the terminals", next: "Base, collector and emitter are easy to swap. Check the pinout against the datasheet." },
                            { label: "The control voltage", next: "A 3.3 V pin gives less base current through the same resistor. Recompute with the voltage you actually have." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A small base current switches a much larger collector current. In a low-side switch the emitter is grounded and the load is between the supply and the collector.",
        "Design for saturation with a forced beta of about 10: IB = IC / 10 and RB = (Vin − 0.7) / IB. Round the base current up.",
        "Saturated, the transistor drops about 0.2 V (about 20 mW at 98 mA). Half on, it can dissipate fifteen times as much, so drive it fully on or fully off."
    ],
    quiz: [
        {
            question: "You need RB for a 50 mA load from 5 V with a forced beta of 10. Which is right?",
            choices: ["860 Ω", "86 Ω", "8600 Ω"],
            answer: 0,
            explanation: "Base current is 5 mA, so (5 − 0.7) / 0.005 = 860 Ω."
        },
        {
            question: "Your switching transistor gets hot although the load current is small. What is the likely cause?",
            choices: ["It is half on, not saturated", "It is fully saturated", "It is fully off"],
            answer: 0,
            explanation: "Half on, it has a large voltage across it and current through it at once."
        },
        {
            question: "Your calculation gives 430 Ω and you have 390 Ω and 470 Ω. Which do you pick?",
            choices: ["390 Ω", "470 Ω", "Either"],
            answer: 0,
            explanation: "More base current keeps the margin for saturation."
        },
        {
            question: "You drive the base from a 3.3 V pin with the resistor you designed for 5 V. What happens to the base current?",
            choices: ["It falls", "It rises", "It stays the same"],
            answer: 0,
            explanation: "Less voltage across the same resistor gives less current, so it may not saturate."
        }
    ]
};
