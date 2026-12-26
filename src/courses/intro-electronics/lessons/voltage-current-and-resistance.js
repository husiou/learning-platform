// Unit 5, step 1 of Intro Electronics: DC basics. Concepts and worked numbers only; the learner's own
// networks, hand analysis and report are for the unit project.
export const voltageCurrentAndResistance = {
    unit: 5,
    order: 1,
    slug: "voltage-current-and-resistance",
    title: "Voltage, current and resistance",
    summary: "Ohm's law, power, resistors in series and parallel, and the voltage divider, with every number worked out.",
    minutes: 60,
    sections: [
        {
            heading: "Voltage and current",
            blocks: [
                {
                    type: "choice", id: "pretest-vi", pretest: true,
                    question: "Before we explain it: think of water in a pipe. If voltage is like the pressure that pushes the water, what is current like?",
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
                "Voltage is the push that moves charge, measured in volts (V). It is always between two points: the voltage of a battery is the difference between its two ends. Current is the flow of charge, measured in amps (A). A milliamp (mA) is a thousandth of an amp. Resistance is how hard a component makes it for current to flow, measured in ohms (Ω). A kilohm (kΩ) is a thousand ohms.",
                {
                    type: "fill", id: "ma-to-a",
                    question: "How many amps is 20 mA? (A decimal number.)",
                    answers: ["0.02", ".02", "0.020"],
                    hint: "Milli means a thousandth.",
                    explanation: "20 divided by 1000 is 0.02 amps."
                }
            ]
        },
        {
            heading: "Ohm's law",
            blocks: [
                "In many components the current is proportional to the voltage across them. Ohm's law says so: V = I x R. Rearranged, I = V / R and R = V / I. Double the voltage and the current doubles. Double the resistance and the current halves.",
                {
                    type: "trace", id: "ohm-trace", finish: { step: 1, of: 1 },
                    question: "Use I = V / R. Give the current in milliamps, to one decimal place. The first row is done.",
                    columns: ["Voltage (V)", "Resistance (Ω)", "Current (mA)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["5", "1000", "5"],
                        ["12", "470", { answer: "25.5" }],
                        ["9", "330", { answer: "27.3" }],
                        ["3.3", "100", { answer: "33" }]
                    ],
                    hint: "Divide, then multiply by 1000 to turn amps into milliamps.",
                    explanation: "12 / 470 = 0.0255 A = 25.5 mA. 9 / 330 = 0.0273 A = 27.3 mA. 3.3 / 100 = 0.033 A = 33 mA."
                },
                {
                    type: "choice", id: "ohm-double",
                    question: "A resistor has 6 V across it and 2 mA flows. The voltage is doubled to 12 V. What is the current now?",
                    choices: ["4 mA", "2 mA", "1 mA"],
                    answer: 0,
                    feedback: [
                        "",
                        "The resistance has not changed, so more voltage means more current.",
                        "The resistance has not changed, so doubling the voltage doubles the current. It does not halve it."
                    ],
                    explanation: "The resistor is 3000 ohms. 12 V / 3000 Ω = 4 mA. Current is proportional to voltage."
                }
            ]
        },
        {
            heading: "Power",
            blocks: [
                "Power is how fast energy is used, measured in watts (W). For a component it is voltage times current: P = V x I. Using Ohm's law you can also write P = I² x R, or P = V² / R. In a resistor all of this power turns into heat, so resistors have a power rating, and exceeding it can burn them out.",
                {
                    type: "fill", id: "power-r",
                    question: "A 100 Ω resistor carries 0.1 A. What power does it dissipate, in watts? (A number.)",
                    answers: ["1", "1.0", "1 w"],
                    hint: "P = I x I x R = 0.1 x 0.1 x 100.",
                    explanation: "0.1 x 0.1 x 100 = 1 watt. That is a lot of heat for a small resistor, and well above the rating of a typical 0.25 W one."
                },
                {
                    type: "choice", id: "power-rating",
                    question: "A resistor with 12 V across it carries about 25.5 mA. Which power rating is the smallest safe choice?",
                    choices: ["0.5 W", "0.125 W", "0.25 W"],
                    answer: 0,
                    feedback: [
                        "",
                        "The resistor dissipates about 0.31 W, which is more than this rating.",
                        "0.31 W is more than 0.25 W, so this would overheat."
                    ],
                    explanation: "P = 12 x 0.0255 = 0.31 W. A 0.5 W resistor is the smallest standard rating above that."
                }
            ]
        },
        {
            heading: "Series and parallel",
            blocks: [
                "Resistors in series share one path, so the same current goes through all of them, and their resistances add. Resistors in parallel give the current several paths, so the total is smaller than any one of them. For parallel resistors, add the reciprocals: 1 / R = 1 / R1 + 1 / R2 + ... For two equal resistors in parallel, the result is half of one.",
                {
                    type: "trace", id: "sp-trace",
                    question: "Find the single resistance that is equal to each combination.",
                    columns: ["Combination", "Total resistance (Ω)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["100, 220 and 330 in series", { answer: "650" }],
                        ["100 and 100 in parallel", { answer: "50" }],
                        ["100 and 300 in parallel", { answer: "75" }],
                        ["60 and 30 in parallel", { answer: "20" }]
                    ],
                    hint: "Series: add. Parallel: 1/R = 1/R1 + 1/R2.",
                    explanation: "100 + 220 + 330 = 650. For 100 and 300: 1/100 + 1/300 = 4/300, so 75. For 60 and 30: 1/60 + 1/30 = 3/60, so 20."
                },
                {
                    type: "choice", id: "parallel-smaller",
                    question: "Two resistors, 100 Ω and 1000 Ω, are in parallel. Which is true of the total?",
                    choices: [
                        "It is smaller than 100 Ω",
                        "It is between 100 and 1000 Ω",
                        "It is 1100 Ω"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "In parallel the total is lower than the smallest resistor, not in between.",
                        "That is the series total."
                    ],
                    explanation: "Adding a path never makes it harder for current to flow, so the total is below the smaller resistor. Here it is about 91 Ω."
                }
            ]
        },
        {
            heading: "The voltage divider",
            blocks: [
                "Two resistors in series across a supply share its voltage in proportion to their sizes. The voltage across R2 is Vout = Vin x R2 / (R1 + R2). A 9 V supply with 1 kΩ and 2 kΩ gives 6 V across the 2 kΩ. This is the divider used to turn one voltage into a smaller one.",
                { type: "figure", diagram: "voltage-divider", caption: "The current is 3 mA through both resistors. R1 drops 3 V and R2 drops 6 V, which add up to the 9 V supply." },
                {
                    type: "fill", id: "divider-out",
                    question: "A 12 V supply is across R1 = 3 kΩ and R2 = 1 kΩ in series. What is the voltage across R2? (A number, in volts.)",
                    answers: ["3"],
                    hint: "Vout = 12 x 1k / (3k + 1k).",
                    explanation: "12 x 1 / 4 = 3 volts. The smaller resistor gets the smaller share."
                },
                "A very common use is limiting the current through an LED. An LED drops about a fixed voltage when on, so the resistor in series must drop the rest. For a 5 V supply, an LED that drops 2 V and a target of 20 mA, the resistor drops 3 V, so R = 3 V / 0.02 A.",
                {
                    type: "fill", id: "led-r",
                    question: "What resistor, in ohms, limits the LED to 20 mA from a 5 V supply when the LED drops 2 V? (A number.)",
                    answers: ["150"],
                    hint: "The resistor drops 5 - 2 = 3 volts. Then R = V / I.",
                    explanation: "3 V / 0.02 A = 150 Ω."
                }
            ]
        },
        {
            heading: "Measuring: in series or in parallel",
            blocks: [
                "A multimeter measures voltage and current in two different ways, and mixing them up is the classic beginner mistake. To measure voltage, you connect the meter across the component, in parallel, because voltage is a difference between two points. A voltmeter has a very high resistance, so it hardly disturbs the circuit. To measure current, you must break the circuit and put the meter in the path, in series, so that all the current flows through it. An ammeter has a very low resistance, almost a wire.",
                "That low resistance is why connecting a meter set to current directly across a supply is dangerous: it is almost a short circuit, and a huge current flows through the meter, blowing its fuse or damaging it.",
                {
                    type: "choice", id: "meter-where",
                    question: "You want to know the current through an LED. How do you connect the meter, set to measure current?",
                    choices: [
                        "In series with the LED, with the circuit opened so the current flows through the meter",
                        "In parallel with the LED, across its two legs",
                        "Across the supply, with the LED removed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "In parallel the meter would act as a short across the LED, which would also stop it lighting.",
                        "That is the dangerous connection: a current meter directly across a supply is nearly a short circuit."
                    ],
                    explanation: "Current is how much flows past a point, so every bit of it has to pass through the meter. Voltage is the opposite: measured across a component without breaking the circuit."
                }
            ]
        },
        {
            heading: "Real resistors and real sources",
            blocks: [
                "A resistor labelled 1 kΩ is not exactly 1000 Ω. Its tolerance, usually 5% or 1%, says how far it may be off: a 5% resistor of 1 kΩ can be anywhere from 950 to 1050 Ω. Resistors are also sold only in standard values from preferred series (the E12 series has 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68 and 82 in each decade), so the value you calculate is rarely one you can buy. When a result matters, design for the worst case, not the label.",
                {
                    type: "trace", id: "tolerance-trace",
                    question: "A divider has R1 = 1 kΩ and R2 = 1 kΩ, both 5% resistors, on a 10 V supply. Find the output when the resistors are at their extremes. Round to two decimal places.",
                    columns: ["Case", "R1 (Ω)", "R2 (Ω)", "Vout (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["Both exactly 1 kΩ", "1000", "1000", { answer: "5.00" }],
                        ["R1 low, R2 high", "950", "1050", { answer: "5.25" }],
                        ["R1 high, R2 low", "1050", "950", { answer: "4.75" }]
                    ],
                    hint: "Vout = 10 x R2 / (R1 + R2).",
                    explanation: "10 x 1050 / 2000 = 5.25 V and 10 x 950 / 2000 = 4.75 V. A 5% tolerance on two resistors can shift the output by 5% of the supply, which can matter if a threshold is close."
                },
                "A real battery or supply is not a perfect source of voltage either. It behaves like an ideal voltage source in series with a small internal resistance. When the load draws current, some voltage is lost across that internal resistance, so the terminal voltage sags below the labelled voltage. The more current, the bigger the sag, and a nearly flat battery has a much larger internal resistance than a fresh one.",
                {
                    type: "fill", id: "internal-resistance",
                    question: "A 9 V battery has an internal resistance of 2 Ω. It is connected to an 18 Ω load. What is the voltage across the load, in volts? (A number.)",
                    answers: ["8.1"],
                    hint: "The 2 Ω and 18 Ω are in series across 9 V. Find the current, then the voltage across 18 Ω. Or use the divider.",
                    explanation: "The current is 9 / (2 + 18) = 0.45 A. The load voltage is 0.45 x 18 = 8.1 V. The other 0.9 V was lost inside the battery."
                },
                {
                    type: "fill", id: "battery-life",
                    question: "A battery holds 2000 mAh (milliamp-hours) and your circuit draws 50 mA steadily. About how many hours will it last? (A number.)",
                    answers: ["40"],
                    hint: "Hours = capacity in mAh divided by the current in mA.",
                    explanation: "2000 / 50 = 40 hours. In practice, the real figure is lower, since capacity falls at higher currents and the battery cannot be drained completely."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Mixing up milli and kilo",
                    text: "5 mA is 0.005 A, and 5 kΩ is 5000 Ω. Convert before you divide, or the answer is off by a factor of a thousand or a million."
                },
                {
                    type: "note", title: "Adding parallel resistors",
                    text: "Parallel resistors do not add. The total is smaller than the smallest one."
                },
                {
                    type: "note", title: "Forgetting that voltage is across and current is through",
                    text: "Voltage is measured across two points. Current flows through a component, and is the same through resistors in series."
                },
                {
                    type: "note", title: "Ignoring the power rating",
                    text: "A resistor can have the right value and still burn out if it dissipates more power than it is rated for."
                }
            ]
        }
    ],
    recap: [
        "Voltage pushes, current flows, resistance resists. Ohm's law: V = I x R.",
        "Power is P = V x I = I² x R = V² / R. In a resistor it all becomes heat, so check the rating.",
        "Series resistances add. Parallel resistances combine as 1/R = 1/R1 + 1/R2, and the total is below the smallest.",
        "A voltage divider gives Vout = Vin x R2 / (R1 + R2). An LED resistor is R = (supply - LED drop) / current.",
        "Measure voltage in parallel (across a component) and current in series (in the path). A current meter across a supply is nearly a short circuit.",
        "Real resistors have a tolerance (5% or 1%) and come in standard values, so design for the worst case. Real sources have an internal resistance, so the terminal voltage sags under load.",
        "Battery life in hours is capacity in mAh divided by the current in mA."
    ],
    quiz: [
        {
            question: "Which unit measures current?",
            choices: ["Amp", "Volt", "Ohm"],
            answer: 0,
            explanation: "Current is in amps."
        },
        {
            question: "What is Ohm's law?",
            choices: ["V = I x R", "V = I + R", "V = I / R"],
            answer: 0,
            explanation: "Voltage equals current times resistance."
        },
        {
            question: "What current flows when 12 V is across 470 Ω?",
            choices: ["About 25.5 mA", "About 5.6 A", "About 255 mA"],
            answer: 0,
            explanation: "12 / 470 = 0.0255 A."
        },
        {
            question: "What power does that resistor dissipate?",
            choices: ["About 0.31 W", "About 3 W", "About 0.03 W"],
            answer: 0,
            explanation: "12 V x 0.0255 A = 0.31 W."
        },
        {
            question: "What is 100, 220 and 330 ohms in series?",
            choices: ["650 Ω", "60 Ω", "220 Ω"],
            answer: 0,
            explanation: "Series resistances add."
        },
        {
            question: "What is 100 and 300 ohms in parallel?",
            choices: ["75 Ω", "400 Ω", "200 Ω"],
            answer: 0,
            explanation: "1/100 + 1/300 = 4/300, so 75."
        },
        {
            question: "A 9 V supply is across 1 kΩ and 2 kΩ in series. What is the voltage across the 2 kΩ?",
            choices: ["6 V", "3 V", "4.5 V"],
            answer: 0,
            explanation: "9 x 2 / 3 = 6."
        },
        {
            question: "What current flows through the 9 V, 1 kΩ and 2 kΩ series circuit?",
            choices: ["3 mA", "9 mA", "6 mA"],
            answer: 0,
            explanation: "9 V / 3000 Ω = 3 mA."
        },
        {
            question: "What resistor limits an LED (2 V drop) to 20 mA from 5 V?",
            choices: ["150 Ω", "250 Ω", "100 Ω"],
            answer: 0,
            explanation: "(5 - 2) / 0.02 = 150."
        }
    ]
};
