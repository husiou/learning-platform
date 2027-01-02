// Unit 5, step 3 of Intro Electronics: Thevenin equivalents, maximum power and superposition, in the short task-first shape.
export const theveninAndSuperposition = {
    unit: 5,
    order: 3,
    slug: "thevenin-and-superposition",
    format: "task",
    title: "Thevenin and superposition",
    summary: "Hide a circuit behind two parts, pick the load that takes the most power, and solve with one source at a time.",
    minutes: 12,
    sections: [
        {
            heading: "Thevenin: a circuit in two parts",
            blocks: [
                "Any network of resistors and sources, seen from two terminals, behaves like one voltage source Vth in series with one resistor Rth. That is Thevenin's theorem. To find Vth, leave the terminals open and find the voltage between them. To find Rth, turn every voltage source off (replace it with a wire) and find the resistance between the terminals. For the 10 V divider with R1 = 1 kΩ and R2 = 2 kΩ: Vth = 10 × 2000 / 3000 = 6.67 V, and Rth = 1 kΩ in parallel with 2 kΩ = 667 Ω.",
                {
                    type: "fill", id: "thevenin-load",
                    question: "Attach a 2 kΩ load to the equivalent (6.67 V in series with 667 Ω). What voltage is across the load, to one decimal place? (A number.)",
                    answers: ["5.0", "5"],
                    hint: "A divider again: Vth × 2000 / (667 + 2000).",
                    explanation: "6.67 × 2000 / 2667 = 5.0 V, the same as nodal analysis of the loaded divider."
                },
                {
                    type: "choice", id: "rth-sources-off",
                    question: "You are finding Rth. What do you do with an ideal voltage source in the circuit?",
                    choices: [
                        "Replace it with a wire, since a perfect source has no resistance",
                        "Remove it and leave a gap where it was, with nothing across it",
                        "Leave it in place and measure across the whole circuit"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A gap would be an open circuit. That would change which paths the current can take.",
                        "Rth is about the resistances alone, so the source must be turned off."
                    ],
                    explanation: "An ideal voltage source holds its voltage whatever the current, so at zero volts it is a wire. Only the resistors remain to be combined."
                }
            ]
        },
        {
            heading: "Maximum power",
            blocks: [
                "A Thevenin source lets you ask which load takes the most power. Too small a load and the voltage across it collapses. Too large and the current collapses. Power is greatest when the load equals Rth, giving Vth² / (4 × Rth), but half of it is then lost inside the source. Matching like this suits signals. For power delivery you want the opposite: a source with a very small Rth.",
                {
                    type: "fill", id: "max-power-fill",
                    question: "The equivalent is 6.67 V in series with 667 Ω, and the load is 667 Ω. How much power does the load take, in milliwatts, to one decimal place? (A number.)",
                    answers: ["16.7"],
                    hint: "The current is 6.67 / (667 + 667) = 5 mA. Then power = I² × R.",
                    explanation: "0.005² × 667 = 16.7 mW. A 200 Ω load takes 11.8 mW and a 2000 Ω load takes 12.5 mW, so the matched load takes the most."
                }
            ]
        },
        {
            heading: "Superposition",
            blocks: [
                "In a linear circuit you can solve one source at a time and add the results. For each source in turn, replace every other voltage source by a wire, find its effect, and sum. Take a 10 V source and a 4 V source, each through 1 kΩ to node A, with 2 kΩ from A to ground. The 10 V source alone gives 4.0 V at A, and the 4 V source alone gives 1.6 V. Voltages and currents add, but power does not, because it depends on the square.",
                {
                    type: "fill", id: "superposition-sum",
                    question: "With both sources on, what is the voltage at A, to one decimal place? (A number.)",
                    answers: ["5.6"],
                    hint: "Add the two results from each source alone: 4.0 and 1.6.",
                    explanation: "4.0 + 1.6 = 5.6 V, which matches solving the whole circuit with nodal analysis."
                },
                {
                    type: "choice", id: "superposition-power",
                    question: "You want the power in a resistor that has two sources acting on it. What do you do?",
                    choices: [
                        "Add the voltages or currents first, then work out the power",
                        "Work out the power for each source and add them",
                        "Use only the larger of the two sources"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Power depends on the voltage squared, so it does not add.",
                        "Both sources contribute, so leaving one out gives the wrong answer."
                    ],
                    explanation: "Two 3 V contributions give 6 V, and 36 / R, not 9 / R + 9 / R."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-thevenin", title: "Reduce a circuit and test the theorems",
                    brief: "Take a divider of your own with two sources, each through its own resistor to one node, and a resistor from the node to ground. Find the Thevenin equivalent at that node, pick the load that takes the most power, then check superposition against a direct nodal solution. If you have a simulator or a meter, compare.",
                    rules: [
                        "Find Vth with the terminals open, and Rth with the sources turned into wires",
                        "Find the load equal to Rth, and work out its power against two other loads",
                        "Solve with each source alone, add the results, and compare with a direct nodal solution",
                        "Show that adding each source's power alone does not give the total power"
                    ],
                    lookFor: ["Does the matched load take more power than a smaller and a larger one?", "Does superposition agree with the direct solution for voltages, but not for power?"],
                    push: "Design a source for power delivery instead: change the circuit so that Rth is much smaller than the load.",
                    reflect: {
                        question: "Which idea was the most useful?",
                        options: [
                            { label: "Thevenin", next: "Two numbers can stand in for a whole network. Use it whenever a load changes and you do not want to redo the whole analysis." },
                            { label: "Matching the load", next: "The matched load is right for signals and wrong for power. Ask whether you care about power or about efficiency before you match." },
                            { label: "Superposition", next: "Solving one source at a time keeps the algebra small. Remember it holds for voltages and currents, and never for power." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Thevenin: seen from two terminals, a circuit is Vth (the open-circuit voltage) in series with Rth (the resistance with sources off).",
        "A load takes the most power when it equals Rth, giving Vth² / (4 × Rth), but half the power is lost in the source.",
        "Superposition: for linear circuits, solve with one source at a time (others replaced by wires) and add the voltages or currents, never the powers."
    ],
    quiz: [
        {
            question: "You turn sources off to find Rth. What do you put in place of a voltage source?",
            choices: ["A wire", "A gap", "A resistor"],
            answer: 0,
            explanation: "A perfect voltage source has zero resistance, so it becomes a wire."
        },
        {
            question: "You want a load to take the most power from a source with Rth of 100 Ω. What load do you pick?",
            choices: ["100 Ω", "10 Ω", "10 kΩ"],
            answer: 0,
            explanation: "Power is greatest when the load equals Rth."
        },
        {
            question: "Two sources each give 3 V across a resistor when acting alone. What is the voltage with both on?",
            choices: ["6 V", "3 V", "9 V"],
            answer: 0,
            explanation: "Voltages add under superposition."
        },
        {
            question: "You add the power from each source acting alone and get the wrong total. Why?",
            choices: ["Power does not add, because it depends on the square", "Superposition never works", "The sources were too large"],
            answer: 0,
            explanation: "Add the voltages or currents first, then work out the power."
        }
    ]
};
