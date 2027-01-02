// Unit 5, step 2 of Intro Electronics: Kirchhoff's laws, nodal analysis and loading, in the short task-first shape.
// Thevenin, maximum power and superposition moved to the next lesson.
export const kclKvlAndNodalAnalysis = {
    unit: 5,
    order: 2,
    slug: "kcl-kvl-and-nodal-analysis",
    format: "task",
    title: "KCL, KVL and nodal analysis",
    summary: "Current in equals current out at a node, voltages around a loop add to zero, how to solve a small circuit from them, and why a load pulls a divider down.",
    minutes: 13,
    lesson: "/lessons/divider-lab.html",
    sections: [
        {
            heading: "Kirchhoff's two laws",
            blocks: [
                "A node is a point where components join. Kirchhoff's current law (KCL): the currents flowing into a node equal the currents flowing out, because charge does not collect there. Kirchhoff's voltage law (KVL): going once around any closed loop, the rises and drops add up to zero. In a single loop the drops add up to the supply. For example, 12 V across 100, 200 and 300 Ω gives 20 mA, and the drops are 2, 4 and 6 V.",
                {
                    type: "fill", id: "kcl-sum",
                    question: "At a node, 8 mA flows in and 3 mA flows out on one wire. How many milliamps flow out on the other? (A number.)",
                    answers: ["5"],
                    hint: "In equals out: 8 = 3 + ?",
                    explanation: "8 − 3 = 5 mA out on the other wire."
                },
                {
                    type: "fill", id: "kvl-missing",
                    question: "A 9 V supply drives three resistors in series. Two of them drop 2 V and 4 V. How many volts does the third drop? (A number.)",
                    answers: ["3"],
                    hint: "The drops must add up to the supply.",
                    explanation: "9 − 2 − 4 = 3 V."
                }
            ]
        },
        {
            heading: "Nodal analysis",
            blocks: [
                "Nodal analysis solves a circuit with KCL and Ohm's law. Pick a ground node as 0 V. Give each other node an unknown voltage. At each unknown node, the currents leaving it, each (node voltage − voltage at the other end) / resistance, add to zero. Solve. Here a 10 V source feeds node A through 1 kΩ, and two 2 kΩ resistors (R2 and a load) go from A to ground:",
                {
                    type: "code",
                    text: "(Va - 10) / 1000  +  Va / 2000  +  Va / 2000  =  0\n\nmultiply by 2000:   2(Va - 10) + Va + Va = 0\n                    4 Va = 20\n                    Va = 5 V"
                },
                "Check it. R1 carries 5 mA, which splits into 2.5 mA and 2.5 mA at A, so KCL holds. The resistors dissipate 25 + 12.5 + 12.5 = 50 mW.",
                {
                    type: "fill", id: "power-balance",
                    question: "The 10 V source supplies 5 mA. How many milliwatts does it deliver? (A number.)",
                    answers: ["50"],
                    hint: "P = V × I = 10 × 5.",
                    explanation: "10 V × 5 mA = 50 mW, exactly what the resistors dissipate. Power delivered equals power dissipated, which is a useful check on any answer."
                }
            ]
        },
        {
            heading: "Loading",
            blocks: [
                { type: "figure", diagram: "loaded-divider", caption: "Without the load, the divider gives 6.67 V. Connecting a 2 kΩ load across R2 pulls the output down to 5 V." },
                "Anything you connect to a divider's output is a load, and it sits in parallel with R2. That lowers the resistance to ground, so R1 takes a bigger share and the output falls. A good rule is to keep the load at least ten times R2.",
                {
                    type: "choice", id: "load-effect",
                    question: "A divider gives 6.67 V with no load. What happens to the output when you connect a load across R2?",
                    choices: [
                        "It falls, because the load draws extra current through R1",
                        "It rises, because there are more paths for the current",
                        "It stays the same, since the supply voltage has not changed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "More paths to ground lower the resistance below the output, which lowers the output.",
                        "It would stay the same only if the load drew no current."
                    ],
                    explanation: "The load in parallel with R2 lowers the resistance to ground, so R1 takes a bigger share of the 10 V and the output falls."
                },
                {
                    type: "choice", id: "load-rule",
                    question: "Which load disturbs a divider's output the least?",
                    choices: ["A 100 kΩ load on a 2 kΩ R2", "A 2 kΩ load on a 2 kΩ R2", "A 200 Ω load on a 2 kΩ R2"],
                    answer: 0,
                    feedback: [
                        "",
                        "That halves the resistance to ground, which is a big change.",
                        "That is much smaller than R2, so it dominates and pulls the output way down."
                    ],
                    explanation: "A large load resistance draws very little current, so it hardly changes the output."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-divider-lab", title: "Divider lab",
                    goal: "Set R2 and a load until the loaded output matches the goal, and watch how a load pulls a divider's output down.",
                    page: "/lessons/divider-lab.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-nodal", title: "Solve and check a loaded divider",
                    brief: "Choose your own loaded divider: a supply of 5 to 12 V, R1, R2 and a load, all standard values. Solve it with nodal analysis on paper, then check it two ways: KCL at the node, and power delivered against power dissipated. If you have a meter or a simulator, compare with the real or simulated output.",
                    rules: [
                        "Write the KCL equation at the output node, and solve for its voltage",
                        "Find the current and power in each resistor",
                        "Check that the currents balance at the node and that the powers add up to what the source delivers",
                        "Change the load to ten times R2, and note how much less the output moves"
                    ],
                    lookFor: ["Do the resistor powers add up to the source power?", "Does the ten-times load leave the output close to the unloaded value?"],
                    push: "Find the load that pulls your output down to exactly half its unloaded value.",
                    reflect: {
                        question: "Which check caught your slip, or gave you the most confidence?",
                        options: [
                            { label: "KCL at the node", next: "Currents that do not balance point at a sign or a division slip. Recheck which way each current is counted leaving the node." },
                            { label: "The power balance", next: "Power in equal to power out is a strong check on the whole solution. Make it the last step of every analysis you do." },
                            { label: "The ten-times rule", next: "It is a quick design guide. When a load must be small, buffer the divider instead of loading it directly." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "KCL: currents into a node equal currents out. KVL: voltages around a loop add to zero.",
        "Nodal analysis: choose ground, write KCL at each unknown node using (Vnode − Vother) / R, and solve.",
        "Check every answer: KCL at the nodes, and power delivered equals power dissipated.",
        "A load across a divider's output lowers it (6.67 V became 5 V). Keep the load much larger than R2."
    ],
    quiz: [
        {
            question: "At a node, 8 mA flows in and 3 mA flows out on one wire. What flows out on the other?",
            choices: ["5 mA", "11 mA", "3 mA"],
            answer: 0,
            explanation: "In equals out, so 8 − 3 = 5 mA."
        },
        {
            question: "You connect a 2 kΩ load across the 2 kΩ R2 of a divider that gave 6.67 V. What happens to the output?",
            choices: ["It falls", "It rises", "It stays the same"],
            answer: 0,
            explanation: "The load is in parallel with R2, which lowers the resistance to ground."
        },
        {
            question: "Your nodal solution says the voltage at A is 5 V. What is a good way to check it?",
            choices: ["Check KCL and the power balance", "Compare it with the supply only", "Trust it if the algebra was neat"],
            answer: 0,
            explanation: "KCL at the node and power in equals power out catch most slips."
        },
        {
            question: "A 9 V supply drives three resistors in series, and two drop 2 V and 4 V. How much does the third drop?",
            choices: ["3 V", "5 V", "6 V"],
            answer: 0,
            explanation: "The drops add up to the supply, so 9 − 2 − 4 = 3 V."
        },
        {
            question: "What does KVL say?",
            choices: ["Voltages around a loop add to zero", "Current in equals current out", "Voltage equals current times resistance"],
            answer: 0,
            explanation: "Going once around a closed loop, rises and drops cancel."
        }
    ]
};
