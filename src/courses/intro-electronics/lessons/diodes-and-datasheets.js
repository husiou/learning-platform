// Unit 6, step 1 of Intro Electronics: the diode as a one-way valve with a fixed drop, and reading a datasheet, in the short
// task-first shape. Rectifiers, Zeners and smoothing are in the next lesson.
export const diodesAndDatasheets = {
    unit: 6,
    order: 1,
    slug: "diodes-and-datasheets",
    format: "task",
    title: "Diodes and datasheets",
    summary: "A diode passes current one way and drops about 0.7 V, so it needs a series resistor. Size one for an LED and check it against a datasheet.",
    minutes: 13,
    sections: [
        {
            heading: "A one-way valve",
            blocks: [
                "A diode lets current flow from its anode to its cathode and blocks it the other way. Reverse-biased, almost nothing flows, so a 5 V supply the wrong way round with a resistor puts nearly all 5 V across the diode. Forward-biased, nothing much happens until about 0.7 V, then the current shoots up, so over a wide range of currents a silicon diode drops about 0.7 V.",
                { type: "figure", diagram: "diode-curve", caption: "Almost nothing flows in reverse. In forward bias nothing much happens until about 0.7 V, then the current shoots up." },
                {
                    type: "choice", id: "diode-which-way",
                    question: "Current flows through a diode from its anode to its cathode. What does the diode drop, to a good approximation?",
                    choices: ["About 0.7 V, whatever the current", "Nothing, like a wire", "A voltage proportional to the current, like a resistor"],
                    answer: 0,
                    feedback: [
                        "",
                        "A conducting diode still drops about 0.7 V.",
                        "That describes a resistor. A diode's drop barely changes with current."
                    ],
                    explanation: "The steep curve means a wide range of currents all give about 0.7 V."
                }
            ]
        },
        {
            heading: "A diode needs a resistor",
            blocks: [
                "Because the diode drops a fixed 0.7 V, whatever current it carries is set by the rest of the circuit. From 5 V through 1 kΩ: (5 − 0.7) / 1000 = 4.3 mA. Connect a diode straight across a supply and nothing limits the current once it conducts, so it overheats. The smallest resistor for a current limit is R = (supply − drop) / limit.",
                {
                    type: "fill", id: "min-r",
                    question: "A diode is rated for 200 mA at most. It is fed from 12 V through a resistor. What is the smallest resistor, in ohms, that keeps the current at 200 mA? (A number, to the nearest ohm.)",
                    answers: ["57", "56.5"],
                    hint: "(12 − 0.7) / 0.2.",
                    explanation: "11.3 V / 0.2 A = 56.5 Ω. In practice you pick a bigger standard value."
                },
                {
                    type: "choice", id: "no-resistor",
                    question: "Why is a diode almost never connected straight across a supply with no series resistance?",
                    choices: [
                        "Nothing limits the current once it conducts, so it overheats",
                        "A diode will not conduct at all unless a resistor is in series",
                        "The diode would drop the whole supply"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A diode conducts fine without a resistor. That is the problem.",
                        "Once it conducts it drops only about 0.7 V."
                    ],
                    explanation: "A conducting diode holds about 0.7 V, so any extra supply voltage drives a huge current."
                },
                "An LED is a diode that makes light, with a drop around 2 V. To run it at 10 mA from 5 V, the resistor drops the other 3 V: R = 3 / 0.01 = 300 Ω. Resistors come in standard values, so pick the next one up, 330 Ω, which gives 3 / 330 = 9.1 mA, a little under the target and therefore safe.",
                {
                    type: "trace", id: "led-trace",
                    question: "Size the series resistor for a 10 mA LED on a 5 V supply. The LED drop is 2.0 V.",
                    columns: ["Step", "Value"],
                    rowLabels: ["exact resistor", "next standard value up", "actual current"],
                    rows: [
                        ["Exact resistor (Ω)", { answer: "300" }],
                        ["Next standard value up (Ω): 270, 330 or 390?", { answer: "330" }],
                        ["Actual current with it (mA), one decimal place", { answer: "9.1" }]
                    ],
                    hint: "R = (supply − drop) / current. Round up to keep the current at or below target.",
                    explanation: "3 V across 10 mA needs 300 Ω. The next standard value up is 330 Ω, which gives 9.1 mA. Rounding down to 270 Ω would give 11.1 mA, a little over."
                }
            ]
        },
        {
            heading: "Reading a datasheet",
            blocks: [
                "A datasheet lists absolute maximum ratings, such as the largest forward current, and the typical forward voltage at a stated current. The maximums are limits you stay under with margin, not targets. A diode fed from 12 V through 47 Ω would carry (12 − 0.7) / 47 = 240 mA, so a 200 mA part is overloaded. With 100 Ω it carries 113 mA, comfortably inside.",
                {
                    type: "choice", id: "abs-max",
                    question: "A diode's datasheet gives an absolute maximum forward current of 200 mA. Your circuit would carry 240 mA. What does this mean?",
                    choices: [
                        "The circuit exceeds the limit, so choose a larger resistor or a different diode",
                        "It is fine, because 240 is close to 200",
                        "It is fine for a short time, so the limit can safely be ignored"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Close is not inside. The maximum is a limit, and you stay below it.",
                        "A rating is not a guide to how long you can exceed it. Design to stay under."
                    ],
                    explanation: "(12 − 0.7) / 47 = 240 mA. A 100 Ω resistor brings it to 113 mA, inside the rating."
                },
                {
                    type: "fill", id: "i-100",
                    question: "A diode is fed from 12 V through 100 Ω. What current flows, in milliamps, to the nearest milliamp? (A number.)",
                    answers: ["113"],
                    hint: "(12 − 0.7) / 100.",
                    explanation: "0.113 A is 113 mA, well under 200 mA."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-diode", title: "Size a diode circuit from a datasheet",
                    brief: "Find a datasheet for a common LED and a common silicon diode (such as a 1N4148). Note the forward voltage and the maximum forward current of each. Then design an LED circuit from 5 V at about 10 mA, and a diode circuit from 12 V that stays well inside the diode's rating. Work out each resistor and the resistor's power, choose standard values, and if you have parts or a simulator, check the real current against your calculation.",
                    rules: [
                        "Note the forward voltage and maximum current from each datasheet, with the test conditions",
                        "Work out each resistor, pick a standard value, and recompute the actual current",
                        "Check the current against the maximum with margin, and the resistor's power against its rating",
                        "Measure or simulate, and explain any difference from your calculation"
                    ],
                    lookFor: ["Is each current clearly below its datasheet maximum?", "Is the measured LED voltage close to the datasheet value at your current?"],
                    push: "Reverse the diode and predict what you will measure across it and across the resistor.",
                    reflect: {
                        question: "What surprised you in the datasheet?",
                        options: [
                            { label: "The forward voltage varies", next: "Forward voltage depends on current and temperature, and on colour for LEDs. Design with the range, and not with one number." },
                            { label: "How many ratings there are", next: "Most ratings are maximums. Focus on the few that your circuit could reach, such as current, reverse voltage and power." },
                            { label: "The test conditions", next: "Every number is quoted at certain conditions. Check them matches yours before you rely on the figure." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A diode passes current anode to cathode and blocks it the other way. Forward, it drops about 0.7 V over a wide range of currents.",
        "Because the drop is fixed, a series resistor sets the current: R = (supply − drop) / current. Round up to a standard value and recompute.",
        "Datasheet maximums are limits to stay under with margin. Check the current and the resistor's power."
    ],
    quiz: [
        {
            question: "You want an LED (2 V drop) at 10 mA from 5 V. What resistor do you pick from 270, 330 and 390 Ω?",
            choices: ["330 Ω", "270 Ω", "390 Ω"],
            answer: 0,
            explanation: "Exact is 300 Ω, and rounding up to 330 Ω keeps the current below the target."
        },
        {
            question: "You connect a diode across a 5 V supply with no resistor, and it gets hot fast. Why?",
            choices: ["Nothing limits its current", "It is connected backwards", "The diode drops too much"],
            answer: 0,
            explanation: "Once it conducts it holds about 0.7 V, so the current is huge."
        },
        {
            question: "Your circuit would carry 240 mA through a 200 mA diode. What do you do?",
            choices: ["Raise the resistor", "Accept it", "Lower the resistor"],
            answer: 0,
            explanation: "A bigger resistor cuts the current below the limit."
        },
        {
            question: "A 5 V supply is across a diode the wrong way round with a resistor in series. What is across the resistor?",
            choices: ["Almost nothing", "About 4.3 V", "5 V"],
            answer: 0,
            explanation: "Almost no current flows, so almost all 5 V is across the diode."
        }
    ]
};
