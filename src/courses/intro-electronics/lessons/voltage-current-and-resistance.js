// Unit 5, step 1 of Intro Electronics: DC basics, in the short task-first shape. The arithmetic stays, because circuits
// need it, but it is in small worked checks and the practice is a design challenge with real standard parts.
export const voltageCurrentAndResistance = {
    unit: 5,
    order: 1,
    slug: "voltage-current-and-resistance",
    format: "task",
    title: "Voltage, current and resistance",
    summary: "Ohm's law, power, series and parallel, the voltage divider and the LED resistor, then design two small circuits with real parts.",
    minutes: 13,
    sections: [
        {
            heading: "Ohm's law",
            blocks: [
                {
                    type: "choice", id: "pretest-vi", pretest: true,
                    question: "Think of water in a pipe. If voltage is like the pressure that pushes the water, what is current like?",
                    choices: [
                        "How much water flows past a point each second",
                        "The width of the pipe",
                        "The size of the tank"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The width of the pipe is closer to how easily current flows, which is resistance in reverse.",
                        "The tank is closer to stored charge. Current is movement."
                    ],
                    explanation: "Voltage pushes. Current is the flow that results: how much charge passes a point each second."
                },
                "Voltage is the push that moves charge, in volts (V), and it is always between two points. Current is the flow of charge, in amps (A); a milliamp (mA) is a thousandth of an amp. Resistance is how hard a part makes it for current to flow, in ohms (Ω); a kilohm (kΩ) is a thousand ohms. Ohm's law ties them together: V = I × R, so I = V / R. Double the voltage and the current doubles. Double the resistance and it halves.",
                {
                    type: "fill", id: "ohm-fill",
                    question: "12 V is across a 470 Ω resistor. What current flows, in milliamps, to one decimal place? (A number.)",
                    answers: ["25.5"],
                    hint: "Divide 12 by 470, then multiply by 1000 to turn amps into milliamps.",
                    explanation: "12 / 470 = 0.0255 A, which is 25.5 mA."
                },
                "Power, in watts, is P = V × I. In a resistor it all turns into heat, so every resistor has a power rating, and a part that dissipates more than its rating can burn out.",
                {
                    type: "choice", id: "power-rating",
                    question: "That 470 Ω resistor carries 25.5 mA with 12 V across it. Which is the smallest safe power rating?",
                    choices: ["0.5 W", "0.125 W", "0.25 W"],
                    answer: 0,
                    feedback: [
                        "",
                        "It dissipates about 0.31 W, which is more than this rating.",
                        "0.31 W is more than 0.25 W, so this would overheat."
                    ],
                    explanation: "P = 12 × 0.0255 = 0.31 W. A 0.5 W resistor is the smallest standard rating above that."
                }
            ]
        },
        {
            heading: "Combining resistors",
            blocks: [
                "Resistors in series share one path, so their values add. In parallel the current has several paths, so the total is smaller than the smallest resistor. For two: 1/R = 1/R1 + 1/R2. Two equal resistors in parallel make half of one.",
                {
                    type: "fill", id: "parallel-fill",
                    question: "What single resistance equals 100 Ω and 300 Ω in parallel, in ohms? (A number.)",
                    answers: ["75"],
                    hint: "1/100 + 1/300 = 4/300. Then flip it.",
                    explanation: "1/100 + 1/300 = 4/300, so the total is 300 / 4 = 75 Ω."
                },
                {
                    type: "choice", id: "parallel-smaller",
                    question: "You put a 100 Ω and a 1000 Ω resistor in parallel. What do you expect the total to be?",
                    choices: [
                        "Smaller than 100 Ω",
                        "Between 100 and 1000 Ω",
                        "1100 Ω"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "In parallel the total is lower than the smallest resistor, not in between.",
                        "That is the series total."
                    ],
                    explanation: "Adding a path never makes it harder for current to flow. Here the total is about 91 Ω."
                }
            ]
        },
        {
            heading: "Dividers, LEDs and real parts",
            blocks: [
                "Two resistors in series across a supply share its voltage in proportion to their sizes: Vout = Vin × R2 / (R1 + R2). A 9 V supply across 1 kΩ and 2 kΩ gives 6 V across the 2 kΩ. An LED drops a roughly fixed voltage, so its series resistor must drop the rest: R = (supply − LED drop) / current.",
                { type: "figure", diagram: "voltage-divider", caption: "The current is 3 mA through both resistors. R1 drops 3 V and R2 drops 6 V, which add up to the 9 V supply." },
                {
                    type: "fill", id: "led-r",
                    question: "What resistor, in ohms, limits an LED to 20 mA from a 5 V supply when the LED drops 2 V? (A number.)",
                    answers: ["150"],
                    hint: "The resistor drops 5 − 2 = 3 volts. Then R = V / I.",
                    explanation: "3 V / 0.02 A = 150 Ω."
                },
                "Real parts are not exact. A resistor's tolerance, usually 5% or 1%, says how far off it may be, and resistors are sold only in standard values, so the value you calculate is rarely one you can buy. Design for the worst case, not the label.",
                "Two meter rules. Measure voltage across a part, in parallel, because voltage is between two points. Measure current by opening the circuit and putting the meter in the path, in series. A meter set to current has almost no resistance, so connecting it straight across a supply is nearly a short circuit.",
                {
                    type: "choice", id: "meter-where",
                    question: "You want the current through an LED. How do you connect the meter, set to measure current?",
                    choices: [
                        "In series with the LED, with the circuit opened",
                        "In parallel with the LED, across its legs",
                        "Across the supply, with the LED removed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "In parallel it would short across the LED and stop it lighting.",
                        "That is the dangerous connection, nearly a short circuit."
                    ],
                    explanation: "Current is how much flows past a point, so all of it has to pass through the meter."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-dc-design", title: "Design two small circuits",
                    brief: "Design two circuits on paper, with the working shown: an LED circuit from a 5 V supply at about 10 mA, and a voltage divider that turns 9 V into about 3.3 V. Use real standard resistor values, work out the actual result for each, and find the divider's worst-case output at 5% tolerance. If you have parts or a circuit simulator, check your numbers against a real or simulated circuit.",
                    rules: [
                        "Pick a standard value for the LED resistor, then work out the real current and the power it dissipates",
                        "Pick two standard values for the divider and work out its real output",
                        "Work out the divider's lowest and highest output when both resistors are 5% off",
                        "Check your numbers with a meter or a simulator if you can, and note any difference"
                    ],
                    lookFor: ["Is your LED current close to 10 mA, and is the resistor's power rating safe?", "Is the divider's worst-case output still acceptable for what it would feed?"],
                    push: "Redo the divider with 1% resistors, and see how much the worst case tightens.",
                    reflect: {
                        question: "What surprised you most?",
                        options: [
                            { label: "How far standard values are from the ideal", next: "That gap is normal. Choose the nearest value on the safe side, then recalculate the real current instead of trusting the ideal one." },
                            { label: "How much tolerance moved the output", next: "Tolerance matters most when a threshold is close. Use tighter parts, or change the design so it does not depend on an exact value." },
                            { label: "The power in a small resistor", next: "Small currents can still heat a small part. Always check the power against the rating, and pick the next size up." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Voltage pushes, current flows, resistance resists: V = I × R. Power is P = V × I, and in a resistor it all becomes heat, so check the rating.",
        "Series resistances add. Parallel gives a total smaller than the smallest. A divider gives Vout = Vin × R2 / (R1 + R2). An LED resistor is (supply − LED drop) / current.",
        "Real parts have a tolerance and come in standard values, so design for the worst case.",
        "Measure voltage across a part and current in the path. A current meter across a supply is nearly a short circuit."
    ],
    quiz: [
        {
            question: "You want an LED to draw 20 mA from a 5 V supply, and it drops 2 V. What resistor do you use?",
            choices: ["150 Ω", "250 Ω", "100 Ω"],
            answer: 0,
            explanation: "(5 − 2) / 0.02 = 150 Ω."
        },
        {
            question: "You connect two 1 kΩ resistors in parallel. What total do you expect?",
            choices: ["500 Ω", "2 kΩ", "1 kΩ"],
            answer: 0,
            explanation: "Two equal resistors in parallel make half of one."
        },
        {
            question: "A 9 V supply is across 1 kΩ and 2 kΩ in series. What is the voltage across the 2 kΩ?",
            choices: ["6 V", "3 V", "4.5 V"],
            answer: 0,
            explanation: "9 × 2 / 3 = 6 V."
        },
        {
            question: "Your divider output is a little off from the calculation. What is the most likely cause?",
            choices: ["Resistor tolerance", "Ohm's law is wrong", "The supply is too steady"],
            answer: 0,
            explanation: "Real resistors are a few percent off their labels, and that shifts the output."
        },
        {
            question: "What does Ohm's law say?",
            choices: ["V = I × R", "V = I + R", "V = I / R"],
            answer: 0,
            explanation: "Voltage equals current times resistance."
        }
    ]
};
