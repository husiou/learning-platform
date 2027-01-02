// Unit 6, step 4 of Intro Electronics: turning off cleanly, PNP high-side switching, heat and inductive loads, in the short task-first shape.
export const transistorSwitchDetails = {
    unit: 6,
    order: 4,
    slug: "transistor-switch-details",
    format: "task",
    title: "Switch details: off, PNP, heat and coils",
    summary: "Make a transistor switch turn off cleanly, switch the high side with a PNP, estimate the heat, and protect against a coil's spike.",
    minutes: 13,
    sections: [
        {
            heading: "Turning off cleanly",
            blocks: [
                "Add a pull-down resistor of about 10 kΩ from the base to ground. When the control pin floats, for example while the chip resets, it holds the base at 0 V so leakage cannot turn the load on. It costs little: with the base at 0.7 V it carries only 70 µA. Also, a saturated transistor is slow to turn off, because the base is flooded with stored charge that must drain first. The storage time is typically hundreds of nanoseconds, and grows the harder you overdrive.",
                {
                    type: "fill", id: "pulldown-current",
                    question: "A 10 kΩ pull-down sits across the base-emitter junction. With the base at 0.7 V, how much current does it carry, in microamps? (A whole number.)",
                    answers: ["70"],
                    hint: "0.7 V / 10,000 Ω.",
                    explanation: "0.7 / 10,000 = 70 µA, negligible next to several milliamps of base current but enough to hold the transistor firmly off."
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
                        "Switching does not wear it out in this way. The delay is from stored charge."
                    ],
                    explanation: "Deep saturation stores extra charge. Turn-off cannot begin until it is removed."
                }
            ]
        },
        {
            heading: "PNP and the high side",
            blocks: [
                "An NPN switch sits between the load and ground: a low-side switch. A PNP does the opposite: its emitter goes to the supply, the load is between collector and ground, and it turns on when the base is pulled about 0.7 V below the emitter. If the load must keep one side grounded, the switch has to be on the supply side. There is a catch when the logic is at a lower voltage than the load. With the emitter at 12 V and a 3.3 V pin high, the base is still 8.7 V below the emitter, so the PNP never turns off. Use a level shifter or a different circuit.",
                {
                    type: "fill", id: "pnp-vbe",
                    question: "A PNP emitter is at 12 V and its base is held at 3.3 V (a logic high). How many volts is the emitter above the base? (A number.)",
                    answers: ["8.7"],
                    hint: "12 − 3.3.",
                    explanation: "12 − 3.3 = 8.7 V. It needs only about 0.7 V to turn on, so it stays on. The base would have to rise to about 11.3 V to switch it off."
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
                    explanation: "If the ground side must stay connected, the switch has to go on the supply side, which is the high side."
                }
            ]
        },
        {
            heading: "Heat and inductive loads",
            blocks: [
                "Junction temperature is Tj = Ta + P × θJA. A small TO-92 package has θJA of about 200 °C per watt. The lamp switch saturated at 20 mW rises 4 °C, so 29 °C in a 25 °C room. Held half on at 300 mW it rises 60 °C, to 85 °C. Switching hard on or off keeps it cool.",
                {
                    type: "trace", id: "temp-trace",
                    question: "Using θJA = 200 °C/W and an ambient of 25 °C, find the junction temperature for the lamp switch, saturated and held half-on. Round to the nearest degree.",
                    columns: ["Condition", "Power (W)", "Junction (°C)"],
                    rowLabels: ["saturated", "half on"],
                    rows: [
                        ["Saturated, 20 mW", "0.02", { answer: "29" }],
                        ["Held at VCE = 6 V, 300 mW", "0.3", { answer: "85" }]
                    ],
                    hint: "Ambient plus power × 200.",
                    explanation: "0.02 × 200 = 4 °C of rise, so 29 °C. 0.3 × 200 = 60 °C of rise, so 85 °C."
                },
                "A relay coil or motor is an inductor. When the transistor switches off, the inductor tries to keep its current flowing, so the voltage across it spikes, easily past the transistor's rating. The standard fix is a flyback diode across the coil, with the cathode towards the supply. While the coil is on it is reverse-biased and does nothing, and at turn-off it gives the coil's current a path.",
                {
                    type: "choice", id: "flyback",
                    question: "A flyback diode is placed across a relay coil, cathode to the supply side. While the relay is on, what does the diode do?",
                    choices: [
                        "Nothing: it is reverse-biased and carries no current",
                        "It carries the full coil current",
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
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-relay", title: "Drive a relay safely",
                    brief: "Design a transistor driver for a small relay or motor from a 3.3 V pin: the base resistor, a pull-down, and a flyback diode across the coil. Work out the coil current and the transistor's power when saturated, and the temperature rise for your package. Then write down what would happen, step by step, if you left out the flyback diode, and if you left out the pull-down during a reset. Build or simulate it, and if you can, look at the voltage across the transistor at turn-off with and without the diode.",
                    rules: [
                        "Work out the coil current, the base resistor and the saturated power and temperature",
                        "Include a pull-down on the base and a flyback diode across the coil, with the diode the right way round",
                        "Predict the turn-off spike without the diode, and what it could do to the transistor",
                        "Measure or simulate it, and say what matched and what did not"
                    ],
                    lookFor: ["Is the diode reverse-biased while the relay is on?", "Does the relay stay off when the control pin is disconnected?"],
                    push: "Swap the NPN low-side switch for a PNP high-side one, and predict whether your 3.3 V pin can turn it off.",
                    reflect: {
                        question: "Which protection mattered most?",
                        options: [
                            { label: "The flyback diode", next: "An unprotected coil can destroy the transistor with no warning. Any coil gets one, every time." },
                            { label: "The pull-down", next: "Pins float at reset and power-up. A pull-down makes sure the load is off until you say otherwise." },
                            { label: "The heat estimate", next: "Small parts run warm when half-on. Designing to stay fully on or off keeps the temperature near ambient." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A base pull-down of about 10 kΩ keeps the load off when the control pin floats. Saturation stores charge, so heavy overdrive slows turn-off.",
        "A PNP gives a high-side switch, but with lower-voltage logic it never turns off. Check the emitter-to-base voltage, and level-shift.",
        "Junction temperature is Ta + P × θJA, and half-on is the dangerous case. An inductive load needs a flyback diode to clamp the spike at turn-off."
    ],
    quiz: [
        {
            question: "Your relay clicks on at power-up before the code runs. What is the likely fix?",
            choices: ["A pull-down on the base", "A bigger relay", "A faster clock"],
            answer: 0,
            explanation: "A floating pin can turn the transistor on, and a pull-down stops that."
        },
        {
            question: "You switch a motor with a transistor and the transistor dies without warning. What was missing?",
            choices: ["A flyback diode", "A larger battery", "A second resistor in series with the motor"],
            answer: 0,
            explanation: "Turn-off spikes from the motor's inductance exceed the transistor's rating."
        },
        {
            question: "A 3.3 V pin drives a PNP whose emitter is at 12 V, and the load never turns off. Why?",
            choices: ["The base is still far below the emitter", "The resistor is too big", "The PNP is saturated"],
            answer: 0,
            explanation: "The base only gets to 3.3 V, which is 8.7 V below the emitter."
        },
        {
            question: "A part dissipates 0.3 W with θJA of 200 °C/W in a 25 °C room. What is the junction temperature?",
            choices: ["85 °C", "60 °C", "25 °C"],
            answer: 0,
            explanation: "25 + 0.3 × 200 = 85 °C."
        }
    ]
};
