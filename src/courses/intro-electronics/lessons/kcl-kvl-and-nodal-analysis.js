// Unit 5, step 2 of Intro Electronics: circuit laws, nodal analysis and loading. Concepts and worked numbers only;
// the learner's own DC networks and power-balance checks are for the unit project.
export const kclKvlAndNodalAnalysis = {
    unit: 5,
    order: 2,
    slug: "kcl-kvl-and-nodal-analysis",
    title: "KCL, KVL and nodal analysis",
    summary: "Current in equals current out at a node, voltages around a loop add to zero, and how to turn that into equations and solve them.",
    minutes: 65,
    lesson: "/lessons/divider-lab.html",
    sections: [
        {
            heading: "Current at a node (KCL)",
            blocks: [
                {
                    type: "choice", id: "pretest-kcl", pretest: true,
                    question: "Before we explain it: three wires meet at a junction. 5 mA flows in on one wire, and 2 mA flows out on another. How much flows out on the third?",
                    choices: ["3 mA", "5 mA", "7 mA"],
                    answer: 0,
                    feedback: [
                        "",
                        "That would mean 7 mA out of a junction that only receives 5 mA. Charge does not pile up or appear.",
                        "That adds the two instead of balancing them. What goes in must come out."
                    ],
                    explanation: "Charge cannot build up at a junction, so what flows in equals what flows out: 5 = 2 + 3."
                },
                "A node is a point where two or more components connect. Kirchhoff's current law (KCL) says that the currents flowing into a node add up to the currents flowing out. Charge does not collect at a node. Equivalently, if you count currents leaving as positive, they sum to zero.",
                {
                    type: "fill", id: "kcl-sum",
                    question: "At a node, 8 mA flows in, 3 mA flows out on one wire, and the rest flows out on another. How many milliamps is the other? (A number.)",
                    answers: ["5"],
                    hint: "In equals out: 8 = 3 + ?",
                    explanation: "8 - 3 = 5 mA out on the other wire."
                }
            ]
        },
        {
            heading: "Voltage around a loop (KVL)",
            blocks: [
                "Kirchhoff's voltage law (KVL) says that going once around any closed loop, the voltage rises and drops add up to zero. A battery raises the voltage, resistors drop it, and you end where you started. For a single loop, the drops add up to the supply.",
                {
                    type: "trace", id: "kvl-trace", finish: { step: 1, of: 1 },
                    question: "A 12 V supply drives 100 Ω, 200 Ω and 300 Ω in series. The current is the same through all three. Fill in each drop. The first row is done.",
                    columns: ["Resistor", "Current (mA)", "Voltage drop (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["100 Ω", "20", "2"],
                        ["200 Ω", "20", { answer: "4" }],
                        ["300 Ω", "20", { answer: "6" }]
                    ],
                    hint: "The current is 12 V / 600 Ω = 20 mA. Each drop is I x R.",
                    explanation: "0.02 x 200 = 4 V and 0.02 x 300 = 6 V. The drops 2 + 4 + 6 add up to the 12 V supply, as KVL says."
                },
                {
                    type: "fill", id: "kvl-missing",
                    question: "A 9 V supply drives three resistors in series. Two of them drop 2 V and 4 V. How many volts does the third drop? (A number.)",
                    answers: ["3"],
                    hint: "The drops must add up to the supply.",
                    explanation: "9 - 2 - 4 = 3 V."
                }
            ]
        },
        {
            heading: "Nodal analysis",
            blocks: [
                "KCL and Ohm's law together let you solve a circuit. The recipe is called nodal analysis. Pick a ground node as 0 V. Give each other node a voltage unknown. At each node whose voltage you do not know, write KCL: the current through each resistor leaving the node is (node voltage - voltage at the other end) / resistance, and they add to zero. Solve the equations.",
                "Here is the loaded divider. A 10 V source feeds node A through R1 = 1 kΩ. From A, two 2 kΩ resistors (R2 and a load R3) go to ground. Only A is unknown. KCL at A, with currents leaving A:",
                {
                    type: "code",
                    text: "(Va - 10) / 1000  +  Va / 2000  +  Va / 2000  =  0\n\nmultiply by 2000:   2(Va - 10) + Va + Va = 0\n                    4 Va = 20\n                    Va = 5 V"
                },
                {
                    type: "trace", id: "loaded-trace",
                    question: "Now check it. With A at 5 V, find the current through each resistor, in mA, and the power each dissipates, in mW.",
                    columns: ["Resistor", "Voltage across (V)", "Current (mA)", "Power (mW)"],
                    rowLabels: ["R1", "R2", "R3"],
                    rows: [
                        ["R1 (1k)", "5", { answer: "5" }, { answer: "25" }],
                        ["R2 (2k)", "5", { answer: "2.5" }, { answer: "12.5" }],
                        ["R3 (2k)", "5", { answer: "2.5" }, { answer: "12.5" }]
                    ],
                    hint: "I = V / R. Power = V x I.",
                    explanation: "R1 carries 5 mA, which splits into 2.5 and 2.5 at node A: KCL holds. Power: 25 + 12.5 + 12.5 = 50 mW."
                },
                {
                    type: "fill", id: "power-balance",
                    question: "The 10 V source supplies 5 mA. How many milliwatts does the source deliver? (A number.)",
                    answers: ["50"],
                    hint: "P = V x I = 10 x 5.",
                    explanation: "10 V x 5 mA = 50 mW, exactly what the three resistors dissipate. Power delivered equals power dissipated, which is a useful check on any answer."
                }
            ]
        },
        {
            heading: "Loading",
            blocks: [
                { type: "figure", diagram: "loaded-divider", caption: "Without the load, the divider gives 6.67 V. Connecting a 2 kΩ load across R2 pulls the output down to 5 V." },
                "An unloaded divider gives 10 x 2000 / 3000 = 6.67 V. Adding a load across the output puts another path to ground in parallel with R2, so the output sags. Anything you connect to a divider's output is a load. The rule of thumb is that the load should be at least ten times R2, so that it changes the output only a little.",
                {
                    type: "choice", id: "load-effect",
                    question: "A divider gives 6.67 V with no load. What happens to the output when a load resistor is connected across R2?",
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
            heading: "Two unknown nodes",
            blocks: [
                "With more nodes there are more equations, one KCL per unknown node, solved together. Take a 12 V source feeding node A through R1 = 1 kΩ. From A, R2 = 1 kΩ goes to ground and R3 = 1 kΩ goes to node B. From B, R4 = 2 kΩ goes to ground. The two equations are KCL at A and at B.",
                {
                    type: "code",
                    text: "at A:  (Va - 12)/1000 + Va/1000 + (Va - Vb)/1000 = 0   ->   3 Va - Vb = 12\nat B:  (Vb - Va)/1000 + Vb/2000 = 0                     ->  -2 Va + 3 Vb = 0"
                },
                {
                    type: "trace", id: "two-node-trace",
                    question: "Solving the two equations gives the voltages. Fill in the results, rounded to two decimal places, and the current through R3 from A to B.",
                    columns: ["Quantity", "Value"],
                    rowLabels: ["Va (V)", "Vb (V)", "Current through R3 (mA)"],
                    rows: [
                        ["Va (V)", { answer: "5.14" }],
                        ["Vb (V)", { answer: "3.43" }],
                        ["Current through R3 (mA)", { answer: "1.71" }]
                    ],
                    hint: "From the second equation Va = 1.5 Vb. Put that in the first: 4.5 Vb - Vb = 12.",
                    explanation: "3.5 Vb = 12, so Vb = 3.43 V and Va = 5.14 V. The current through R3 is (5.14 - 3.43) / 1000 = 1.71 mA, which also equals Vb / 2000. KCL holds at B."
                }
            ]
        },
        {
            heading: "Thevenin: hiding a circuit in two parts",
            blocks: [
                "Any network of resistors and sources, seen from two terminals, behaves exactly like a single voltage source Vth in series with a single resistor Rth. This is Thevenin's theorem. To find Vth, leave the terminals open and compute the voltage between them. To find Rth, turn every voltage source off (replace it with a wire) and find the resistance seen between the terminals. Then any load you attach sees only Vth and Rth, so you can calculate its effect in one step instead of re-solving the whole circuit.",
                "Take the divider again: 10 V, R1 = 1 kΩ, R2 = 2 kΩ, with the output at A. Open circuit, Vth = 10 x 2000 / 3000 = 6.67 V. With the source replaced by a wire, R1 and R2 are in parallel as seen from A, so Rth = 1 kΩ in parallel with 2 kΩ = 667 Ω.",
                {
                    type: "fill", id: "thevenin-load",
                    question: "Attach the 2 kΩ load to the Thevenin equivalent (6.67 V in series with 667 Ω). What voltage appears across the load, in volts? (To one decimal place.)",
                    answers: ["5.0", "5"],
                    hint: "A divider again: Vth x 2000 / (667 + 2000).",
                    explanation: "6.67 x 2000 / 2667 = 5.0 V, the same as nodal analysis of the loaded divider. The equivalent reproduces the whole circuit's behaviour at the terminals."
                },
                {
                    type: "choice", id: "rth-sources-off",
                    question: "When you find Rth, what do you do with an ideal voltage source in the circuit?",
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
                    explanation: "An ideal voltage source holds its voltage whatever the current, so with the voltage set to zero it is a wire. Only the resistors then remain to be combined."
                }
            ]
        },
        {
            heading: "Choosing the load: maximum power",
            blocks: [
                "With a Thevenin source you can ask what load takes the most power. Too small a load and the voltage across it collapses. Too large and the current collapses. The best is in between: power is greatest when the load resistance equals Rth, giving Vth² / (4 x Rth). Half of the power is then lost inside the source, so this matching is used for signals (radio, audio) where getting the signal out matters more than efficiency, and not for power supplies.",
                {
                    type: "trace", id: "max-power-trace",
                    question: "The equivalent is 6.67 V in series with 667 Ω. Find the power in each load, in milliwatts, to one decimal place.",
                    columns: ["Load (Ω)", "Current (mA)", "Power (mW)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["200", "7.7", { answer: "11.8" }],
                        ["667", "5.0", { answer: "16.7" }],
                        ["2000", "2.5", { answer: "12.5" }]
                    ],
                    hint: "Power = I squared x R, with I in amps. Row 2: 0.005 x 0.005 x 667.",
                    explanation: "0.00769² x 200 = 11.8 mW, 0.005² x 667 = 16.7 mW and 0.0025² x 2000 = 12.5 mW. The load that equals Rth takes the most, a quarter of Vth² / Rth."
                }
            ]
        },
        {
            heading: "Superposition: one source at a time",
            blocks: [
                "When a circuit is linear, as resistors and ideal sources are, you can solve it one source at a time and add the results. This is superposition. For each source in turn, replace every other voltage source by a wire, find the effect, and sum. Take a 10 V source and a 4 V source, each through 1 kΩ to node A, with 2 kΩ from A to ground. Nodal analysis gives VA = 5.6 V. Superposition should agree.",
                {
                    type: "trace", id: "superposition-trace",
                    question: "Find VA with each source acting alone (the other replaced by a wire), then the total, to one decimal place.",
                    columns: ["Case", "Resistance to ground at A (Ω)", "VA (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["10 V alone", "667", { answer: "4.0" }],
                        ["4 V alone", "667", { answer: "1.6" }],
                        ["Both together", "", { answer: "5.6" }]
                    ],
                    hint: "With the 4 V source off, 1 kΩ and 2 kΩ are in parallel to ground (667 Ω), then divide: 10 x 667 / (1000 + 667).",
                    explanation: "10 x 667 / 1667 = 4.0 V and 4 x 667 / 1667 = 1.6 V. The sum is 5.6 V, matching nodal analysis. Superposition does not work for power, which is not linear in the sources."
                },
                {
                    type: "choice", id: "superposition-power",
                    question: "Can you find the power in a resistor by adding the powers from each source acting alone?",
                    choices: [
                        "No, since power depends on the voltage squared, so it does not add",
                        "Yes, because every other law adds up in the same way",
                        "Yes, as long as there are only two sources in the circuit"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Voltages and currents add, but power does not. Add those first, then work out the power.",
                        "The number of sources does not matter. The squaring is the problem."
                    ],
                    explanation: "Add the voltages (or currents) from each source and then compute the power. Two 3 V contributions give 6 V and 36/R, not 9/R + 9/R."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Mixed-up current directions",
                    text: "Pick one convention, such as counting currents leaving a node as positive, and use it for every term. A negative answer just means the current flows the other way."
                },
                {
                    type: "note", title: "Forgetting that a source fixes a node",
                    text: "A node tied to an ideal voltage source already has a known voltage. You do not write KCL for it, so there is no unknown."
                },
                {
                    type: "note", title: "Treating a divider as unaffected by what it feeds",
                    text: "The divider formula is for no load. Connect a load, and it changes the answer. Check by putting the load in parallel with R2 first."
                },
                {
                    type: "note", title: "Not checking the answer",
                    text: "Check that KCL holds at each node and that the power delivered equals the power dissipated. A wrong answer almost never passes both."
                }
            ]
        }
    ],
    recap: [
        "KCL: currents into a node equal currents out. KVL: voltages around a loop add to zero.",
        "Nodal analysis: choose ground, write KCL at each unknown node using (Vnode - Vother) / R, and solve.",
        "Check every answer: KCL at the nodes, and power delivered equals power dissipated (50 mW in the loaded divider).",
        "A load across a divider's output lowers it (6.67 V became 5 V). Keep the load much larger than R2.",
        "Thevenin: seen from two terminals, a circuit is Vth (the open-circuit voltage) in series with Rth (the resistance with sources off). A load then sees only those two.",
        "A load takes the most power when it equals Rth, giving Vth squared over 4 Rth, but half the power is lost in the source.",
        "Superposition: for linear circuits, solve with one source at a time (others replaced by wires) and add the voltages or currents, never the powers."
    ],
    quiz: [
        {
            question: "What does KCL say?",
            choices: ["Current in equals current out at a node", "Voltages around a loop add to zero", "Voltage equals current times resistance"],
            answer: 0,
            explanation: "That is Kirchhoff's current law."
        },
        {
            question: "What does KVL say?",
            choices: ["Voltages around a closed loop add to zero", "Currents at a node add to zero", "Power equals voltage times current"],
            answer: 0,
            explanation: "That is Kirchhoff's voltage law."
        },
        {
            question: "8 mA flows into a node and 3 mA flows out on one wire. How much flows out on the other?",
            choices: ["5 mA", "11 mA", "3 mA"],
            answer: 0,
            explanation: "8 - 3 = 5."
        },
        {
            question: "12 V drives 100, 200 and 300 ohms in series. What is the drop across the 300 Ω?",
            choices: ["6 V", "3 V", "2 V"],
            answer: 0,
            explanation: "20 mA x 300 Ω = 6 V."
        },
        {
            question: "In the loaded divider, what is the voltage at node A?",
            choices: ["5 V", "6.67 V", "10 V"],
            answer: 0,
            explanation: "KCL gives 4 Va = 20, so Va = 5."
        },
        {
            question: "In the loaded divider, how much current does R1 carry?",
            choices: ["5 mA", "2.5 mA", "10 mA"],
            answer: 0,
            explanation: "(10 - 5) / 1000 = 5 mA."
        },
        {
            question: "What does the 10 V source deliver in the loaded divider?",
            choices: ["50 mW", "25 mW", "100 mW"],
            answer: 0,
            explanation: "10 V x 5 mA = 50 mW, which is what the resistors dissipate."
        },
        {
            question: "Why does a load lower a divider's output?",
            choices: ["It lowers the resistance to ground, so R1 drops more", "It raises the supply voltage a little", "It removes R2 from the circuit"],
            answer: 0,
            explanation: "The load is in parallel with R2."
        },
        {
            question: "In the two-node example, what is Vb?",
            choices: ["3.43 V", "5.14 V", "12 V"],
            answer: 0,
            explanation: "3.5 Vb = 12, so Vb = 3.43 V."
        }
    ]
};
