// Unit 6, step 1 of Intro Electronics: diodes, the constant-drop model, rectifiers and reading limits in a datasheet.
// Worked numbers only; the learner's own transistor switch, filter and amplifier work is for the unit project.
export const diodesAndDatasheets = {
    unit: 6,
    order: 1,
    slug: "diodes-and-datasheets",
    title: "Diodes and datasheets",
    summary: "A one-way valve for current: the 0.7 V model, rectifiers, and how to tell a datasheet's limits from its operating conditions.",
    minutes: 45,
    sections: [
        {
            heading: "A one-way valve",
            blocks: [
                {
                    type: "choice", id: "pretest-diode", pretest: true,
                    question: "Before we explain it: a diode lets current flow in one direction only. A 5 V supply is connected with the diode the wrong way round, with a resistor in series. What do you expect?",
                    choices: [
                        "Almost no current flows, and nearly all 5 V appears across the diode",
                        "The same current as if the diode were just a wire",
                        "The diode breaks at once, because it is wrong way round"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is the forward direction. Reversed, it blocks.",
                        "A small reverse voltage does no harm. Only a voltage past its rated limit breaks it."
                    ],
                    explanation: "Reverse biased, the diode blocks, so there is almost no current, no drop across the resistor, and the whole 5 V sits across the diode."
                },
                "A diode has two ends, the anode and the cathode. Current flows easily from anode to cathode (forward bias) and almost not at all the other way (reverse bias). It is not like a resistor: it does not follow Ohm's law. Once forward-biased past about 0.7 V (for silicon), the current rises very steeply, so the voltage across a conducting diode stays close to 0.7 V.",
                { type: "figure", diagram: "diode-curve", caption: "Almost nothing flows in reverse. In forward bias nothing much happens until about 0.7 V, then the current shoots up." },
                "That gives a simple model, the constant-drop model: a conducting diode is a fixed 0.7 V drop, and a reverse-biased one is an open circuit. It is good enough for most design work.",
                {
                    type: "choice", id: "diode-which-way",
                    question: "Current flows through a diode from its anode to its cathode. What does the diode drop, to a good approximation?",
                    choices: ["About 0.7 V, whatever the current", "Nothing, like a wire", "A voltage proportional to the current, like a resistor"],
                    answer: 0,
                    feedback: [
                        "",
                        "It drops about 0.7 V, which matters when the supply is only a few volts.",
                        "That is a resistor. A diode's drop barely changes as the current changes."
                    ],
                    explanation: "The steep curve means a wide range of currents all give about 0.7 V."
                }
            ]
        },
        {
            heading: "A diode with a resistor",
            blocks: [
                "Because the diode takes a fixed 0.7 V, the resistor in series sets the current: I = (supply - 0.7) / R. The resistor must drop the rest. Without it, nothing limits the current, and the diode burns out.",
                {
                    type: "trace", id: "series-trace", finish: { step: 1, of: 1 },
                    question: "A forward-biased diode in series with a resistor from a 5 V supply. Find the current in mA, then the power in the resistor and in the diode in mW, to one decimal place. The first row is done.",
                    columns: ["Resistor (Ω)", "Current (mA)", "Resistor power (mW)", "Diode power (mW)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["330", "13.0", "56.0", "9.1"],
                        ["1000", { answer: "4.3" }, { answer: "18.5" }, { answer: "3" }],
                        ["100", { answer: "43" }, { answer: "184.9" }, { answer: "30.1" }]
                    ],
                    hint: "I = (5 - 0.7) / R. Resistor power is I² x R, and diode power is 0.7 x I.",
                    explanation: "(5 - 0.7) / 1000 = 4.3 mA, resistor 0.0043² x 1000 = 18.5 mW, diode 0.7 x 4.3 = 3 mW. At 100 Ω, 43 mA gives 184.9 mW in the resistor, which is above a 0.125 W rating."
                },
                {
                    type: "fill", id: "min-r",
                    question: "A diode is rated for 200 mA at most. It is fed from 12 V through a resistor. What is the smallest resistor, in ohms, that keeps the current at 200 mA? (A number, to the nearest ohm.)",
                    answers: ["57", "56.5"],
                    hint: "R = (12 - 0.7) / 0.2.",
                    explanation: "11.3 V / 0.2 A = 56.5 Ω. In practice you pick a bigger standard value."
                },
                {
                    type: "choice", id: "no-resistor",
                    question: "Why is a diode almost never connected straight across a supply with no series resistance?",
                    choices: [
                        "Nothing limits the current once it conducts, so it overheats",
                        "A diode will not conduct unless a resistor is in series",
                        "The diode would drop the whole supply voltage and stay cool"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It conducts fine. That is the problem: it conducts as much as the supply gives.",
                        "Its drop stays near 0.7 V, so the rest of the voltage has nowhere to go."
                    ],
                    explanation: "A conducting diode holds about 0.7 V, so any extra supply voltage across a short circuit drives a huge current."
                }
            ]
        },
        {
            heading: "Rectifiers",
            blocks: [
                "A rectifier turns AC into one-direction current. In a half-wave rectifier one diode passes only the positive half-cycles. In a bridge rectifier four diodes pass both halves, flipping the negative ones, and the current goes through two diodes at any moment. Each conducting diode costs 0.7 V, so the output peak is the input peak minus the drops.",
                {
                    type: "trace", id: "rectifier-trace",
                    question: "A 12 V RMS sine wave feeds each rectifier. Give the input peak and each output peak, to one decimal place.",
                    columns: ["Circuit", "Diode drops in the path", "Output peak (V)"],
                    rowLabels: ["Input peak", "Half-wave", "Bridge"],
                    rows: [
                        ["Input peak (12 V RMS x 1.414)", "0", { answer: "17" }],
                        ["Half-wave (one diode)", "1", { answer: "16.3" }],
                        ["Bridge (two diodes)", "2", { answer: "15.6" }]
                    ],
                    hint: "Peak = 12 x 1.414. Subtract 0.7 V for each diode in the path.",
                    explanation: "12 x 1.414 = 16.97, so 17.0 V. One diode: 16.27 V. Two diodes: 15.57 V."
                },
                {
                    type: "choice", id: "bridge-drops",
                    question: "Why does a bridge rectifier lose 1.4 V while a half-wave rectifier loses only 0.7 V?",
                    choices: [
                        "The current passes through two diodes in a bridge, and each drops 0.7 V",
                        "A bridge uses bigger diodes, which drop more voltage",
                        "The bridge runs at a higher frequency than the other"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Size does not change the 0.7 V drop.",
                        "Frequency is unchanged."
                    ],
                    explanation: "In a bridge, current goes in through one diode and out through another, so it pays two drops. It uses both half-cycles in return."
                }
            ]
        },
        {
            heading: "Reading a datasheet",
            blocks: [
                "A datasheet lists two kinds of numbers that look similar and mean different things. Absolute maximum ratings are limits you must never exceed, even briefly, or the part may be damaged. Recommended operating conditions are the ranges in which the part is guaranteed to work as described. Design for the second, and treat the first as a wall you stay well away from.",
                {
                    type: "choice", id: "abs-max",
                    question: "A diode's datasheet gives an absolute maximum forward current of 200 mA. Your circuit would carry 240 mA. What does this mean?",
                    choices: [
                        "The circuit exceeds the limit, so choose a larger resistor or a different diode",
                        "It is fine, because 240 mA is close enough to 200 mA",
                        "It is fine for a short time, so the limit can be ignored"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "An absolute maximum is a limit, not a target. Passing it risks damage.",
                        "Even brief overloads can damage a part. The rating says never to exceed it."
                    ],
                    explanation: "(12 - 0.7) / 47 = 240 mA. Raising the resistor to 100 Ω brings it to 113 mA, comfortably inside the rating."
                },
                {
                    type: "fill", id: "i-47",
                    question: "A diode is fed from 12 V through 47 Ω. What current flows, in milliamps, to the nearest milliamp? (A number.)",
                    answers: ["240"],
                    hint: "(12 - 0.7) / 47.",
                    explanation: "11.3 / 47 = 0.2404 A, about 240 mA."
                },
                {
                    type: "fill", id: "i-100",
                    question: "With a 100 Ω resistor instead, what current flows, in milliamps, to the nearest milliamp? (A number.)",
                    answers: ["113"],
                    hint: "11.3 / 100.",
                    explanation: "0.113 A is 113 mA, well under 200 mA."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Treating the diode like a resistor",
                    text: "Its drop is about 0.7 V at almost any current. Compute the current from the resistor, not from the diode."
                },
                {
                    type: "note", title: "Forgetting the diode drop",
                    text: "A 5 V supply across 330 Ω gives 15 mA only if you forget the 0.7 V. With the diode it is 13 mA."
                },
                {
                    type: "note", title: "Designing to the absolute maximum",
                    text: "Stay well below the absolute maximum ratings. Use the recommended operating conditions for design."
                },
                {
                    type: "note", title: "Forgetting the second diode in a bridge",
                    text: "A bridge has two diodes in the conducting path, so the output peak is lower by 1.4 V, not 0.7 V."
                }
            ]
        }
    ],
    recap: [
        "A diode conducts from anode to cathode and blocks the other way. In the constant-drop model, a conducting silicon diode drops about 0.7 V.",
        "A series resistor sets the current: I = (supply - 0.7) / R. Power is I² x R in the resistor and 0.7 x I in the diode.",
        "Rectifiers subtract a drop per diode in the path: 0.7 V for half-wave, 1.4 V for a bridge, from the input peak (RMS x 1.414).",
        "Absolute maximum ratings are walls you never reach. Design inside the recommended operating conditions."
    ],
    quiz: [
        {
            question: "What is the forward drop of a conducting silicon diode in the simple model?",
            choices: ["About 0.7 V", "About 5 V", "0 V"],
            answer: 0,
            explanation: "That is the constant-drop value."
        },
        {
            question: "How much current flows through a reverse-biased diode in this model?",
            choices: ["Almost none", "As much as forward", "Exactly 1 mA"],
            answer: 0,
            explanation: "It blocks."
        },
        {
            question: "5 V supply, 330 Ω and a forward-biased diode. What is the current?",
            choices: ["About 13 mA", "About 15 mA", "About 7 mA"],
            answer: 0,
            explanation: "(5 - 0.7) / 330 = 13.0 mA."
        },
        {
            question: "What power does the diode dissipate at 13 mA?",
            choices: ["About 9.1 mW", "About 65 mW", "About 0.9 mW"],
            answer: 0,
            explanation: "0.7 x 13.03 mA = 9.1 mW."
        },
        {
            question: "What is the peak of a 12 V RMS sine wave?",
            choices: ["About 17 V", "About 8.5 V", "12 V"],
            answer: 0,
            explanation: "12 x 1.414 = 16.97."
        },
        {
            question: "What is the output peak of a half-wave rectifier fed 12 V RMS?",
            choices: ["About 16.3 V", "About 17 V", "About 15.6 V"],
            answer: 0,
            explanation: "16.97 - 0.7 = 16.27."
        },
        {
            question: "What is the output peak of a bridge rectifier fed 12 V RMS?",
            choices: ["About 15.6 V", "About 16.3 V", "About 17 V"],
            answer: 0,
            explanation: "16.97 - 1.4 = 15.57."
        },
        {
            question: "What does an absolute maximum rating mean?",
            choices: ["A limit never to exceed", "The normal operating value", "The typical value"],
            answer: 0,
            explanation: "Exceeding it may damage the part."
        },
        {
            question: "12 V through 47 Ω into a diode rated 200 mA absolute maximum. Is it safe?",
            choices: ["No, it carries about 240 mA", "Yes, about 113 mA", "Yes, about 12 mA"],
            answer: 0,
            explanation: "11.3 / 47 = 240 mA, above the limit."
        }
    ]
};
