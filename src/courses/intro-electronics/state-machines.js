// Unit 2, step 3 of Intro Electronics: finite-state machines. The worked example is a turnstile
// and a push-button lamp. The learner's own Unit 2 state machine is left to them.
export const stateMachines = {
    slug: "state-machines",
    title: "State machines",
    summary: "Finite-state machines: states, transitions, outputs, state diagrams and tables, and how to trace one.",
    minutes: 55,
    lesson: "/lessons/state-table.html",
    sections: [
        {
            heading: "Behavior that depends on history",
            blocks: [
                {
                    type: "choice", id: "pretest-fsm", pretest: true,
                    question: "Before we explain it: a turnstile at a station gate. You push it and nothing happens. You insert a coin and push again, and it turns. What does the turnstile have to remember between your two pushes?",
                    choices: [
                        "Whether a coin has been paid since it last locked",
                        "How many people have ever used it",
                        "Nothing: it just reacts to the push"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A counter of all users is not needed to decide whether this push works.",
                        "The same push did two different things. If it remembered nothing, it would do the same thing both times."
                    ],
                    explanation: "The same push gave two different results, so the gate must be holding one bit of history: coin paid or not. That one bit is its state."
                },
                "In the last two lessons you built circuits that store bits. A finite-state machine (FSM) is the way you organise them to get behavior that depends on history. The machine is always in exactly one of a small, fixed list of states. At each clock edge it looks at its inputs and its current state, and moves to a next state (possibly the same one). Its outputs are decided by the state, or by the state and the inputs.",
                "The turnstile has two states, Locked and Unlocked, and two inputs, coin and push. A coin unlocks it, and a push locks it again after someone passes through. A push while locked does nothing, and a coin while unlocked changes nothing either.",
                { type: "figure", diagram: "fsm-turnstile", caption: "The turnstile as a state diagram. Circles are states, arrows are transitions labelled with the input that causes them, and the output is written inside each state." },
                {
                    type: "choice", id: "fsm-state-meaning",
                    question: "What is a state?",
                    choices: [
                        "A complete summary of what the machine has to remember about the past",
                        "An input signal that arrives from outside",
                        "A full recording of every input it has ever seen, in order"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Inputs come from outside. The state is what the machine keeps inside.",
                        "Remembering every input would need unlimited memory. A finite-state machine keeps only what matters for deciding what to do next."
                    ],
                    explanation: "The state is the smallest summary of history that still lets the machine behave correctly from now on."
                }
            ]
        },
        {
            heading: "State diagrams and state tables",
            blocks: [
                "There are two standard ways to write a machine down, and they hold exactly the same information. A state diagram draws states as circles and transitions as arrows labelled with the input. It is easy to see. A state table lists every state against every input and gives the next state. It is easy to check, because nothing can hide.",
                {
                    type: "code",
                    text: "state      input  | next state   output of the state\nLocked     coin   | Unlocked     0\nLocked     push   | Locked       0\nUnlocked   coin   | Unlocked     1\nUnlocked   push   | Locked       1"
                },
                "A good habit is to check that the table is complete: every state has a row for every possible input. A diagram makes it easy to forget a self-loop, such as a push while Locked. A table does not.",
                {
                    type: "trace", id: "turnstile-trace",
                    question: "Your turn. The turnstile starts Locked. Inputs arrive one at a time, one per clock edge. Fill in the state after each edge.",
                    columns: ["Edge", "Input", "State after"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5", "edge 6"],
                    rows: [
                        ["1", "push", { answer: "Locked" }],
                        ["2", "coin", { answer: "Unlocked" }],
                        ["3", "coin", { answer: "Unlocked" }],
                        ["4", "push", { answer: "Locked" }],
                        ["5", "push", { answer: "Locked" }],
                        ["6", "coin", { answer: "Unlocked" }]
                    ],
                    hint: "Use the table: from Locked only a coin changes anything (to Unlocked); from Unlocked only a push changes anything (to Locked). Every other input is a self-loop.",
                    explanation: "Edges 1, 3 and 5 are self-loops: the input did not change the state. A second coin does not buy a second unlock, and a push on a locked gate does not open it."
                },
                {
                    type: "fill", id: "fsm-rows",
                    question: "A state table has 3 states and 2 possible inputs. How many rows must it have to be complete?",
                    answers: ["6"],
                    hint: "One row for every pairing of a state with an input.",
                    explanation: "3 states times 2 inputs is 6 rows. A missing row means the machine's behavior is undefined for that case."
                },
                {
                    type: "choice", id: "fsm-diagram-vs-table",
                    question: "Which is true of a state diagram and the state table for the same machine?",
                    choices: [
                        "They describe the same behavior in two forms",
                        "The diagram can show things the table cannot",
                        "The table is only for machines with outputs"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Both hold the full set of transitions. Anything one shows, the other can show.",
                        "A table works for every machine."
                    ],
                    explanation: "A diagram and a table are two views of the same machine. Use the diagram to think and the table to check."
                }
            ]
        },
        {
            heading: "Outputs: Moore and Mealy",
            blocks: [
                "Outputs can be produced two ways. In a Moore machine the output depends only on the current state, so it is written inside each state circle. This is what the turnstile does: the gate is unlocked exactly when the state is Unlocked. In a Mealy machine the output depends on the state and the current input, so it is written on the arrows.",
                "A Moore output changes only just after a clock edge, because the state only changes then. That makes it steady for a whole cycle. A Mealy output can also change in the middle of a cycle, whenever the input changes, and so is faster to react but can show brief glitches. The course project and the examples here use Moore machines because they are easier to reason about.",
                {
                    type: "choice", id: "moore-mealy",
                    question: "A machine's output is written inside each state circle on its diagram. Which kind is it?",
                    choices: ["Moore", "Mealy", "Neither"],
                    answer: 0,
                    feedback: [
                        "",
                        "In a Mealy machine the outputs are written on the arrows, because they depend on the input as well.",
                        "Both Moore and Mealy are standard kinds of FSM. This is one of them."
                    ],
                    explanation: "Outputs inside the states means the output depends on the state alone: a Moore machine."
                },
                {
                    type: "trace", id: "lamp-trace",
                    question: "Your turn. A lamp has one button. Each press toggles it between Off and On, and the output is 1 while the lamp is On. It starts Off. Inputs per edge: press or none. Fill in the state and then the output after each edge.",
                    columns: ["Edge", "Input", "State after", "Output"],
                    rowLabels: ["edge 1", "edge 2", "edge 3", "edge 4", "edge 5"],
                    rows: [
                        ["1", "press", { answer: "On" }, { answer: "1" }],
                        ["2", "none", { answer: "On" }, { answer: "1" }],
                        ["3", "press", { answer: "Off" }, { answer: "0" }],
                        ["4", "press", { answer: "On" }, { answer: "1" }],
                        ["5", "none", { answer: "On" }, { answer: "1" }]
                    ],
                    hint: "A press flips the state; no press keeps it. The output is 1 in On and 0 in Off.",
                    explanation: "Presses at edges 1, 3 and 4 flip the lamp; edges 2 and 5 are holds. The output simply reads off the state, which is what makes this a Moore machine."
                }
            ]
        },
        {
            heading: "From states to flip-flops",
            blocks: [
                "A real circuit stores the state in flip-flops. To do that you give each state a binary code, called a state encoding. With n flip-flops you can distinguish 2^n states, so the number of flip-flops needed is the smallest n with 2^n at least the number of states. The turnstile has 2 states, so 1 flip-flop is enough. A machine with 5 states needs 3.",
                "The machine then has three parts. The state register holds the current state and loads on every clock edge. Next-state logic is a combinational circuit that takes the state and the inputs and produces the next state, which goes to the register's D inputs. Output logic is a combinational circuit that produces the outputs from the state. This is the same registers-plus-logic structure as a counter. A counter is an FSM whose next-state logic is an incrementer.",
                {
                    type: "fill", id: "fsm-flipflops",
                    question: "How many flip-flops are needed to store the state of a machine with 5 states?",
                    answers: ["3"],
                    hint: "Find the smallest n where 2^n is at least 5.",
                    explanation: "2^2 = 4 is too few and 2^3 = 8 is enough, so three flip-flops. Three of the eight codes go unused."
                },
                {
                    type: "choice", id: "fsm-parts",
                    question: "In an FSM circuit, which part decides what the next state is?",
                    choices: ["The output logic", "The next-state logic", "The state register"],
                    answer: 1,
                    feedback: [
                        "Output logic produces outputs from the state. It does not decide the next state.",
                        "",
                        "The state register only holds the state and loads whatever the next-state logic gives it."
                    ],
                    explanation: "Next-state logic computes the next state from the current state and inputs. The register stores it at the clock edge."
                },
                {
                    type: "choice", id: "fsm-reset",
                    question: "Why does a state machine need a reset?",
                    choices: [
                        "So it starts in a known state; otherwise the flip-flops power up with unknown values",
                        "To make the circuit run faster by clearing old values",
                        "To count how many states the machine has visited"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Reset has no effect on speed.",
                        "Reset does not count anything."
                    ],
                    explanation: "Flip-flops power up in an unknown state. A reset forces the machine into its start state so that its behavior is predictable."
                }
            ]
        },
        {
            heading: "Unexpected inputs and unused states",
            blocks: [
                "Two cases catch people out. The first is an input the diagram does not mention for a state. Unless you say otherwise, the safest rule is that such an input leaves the state unchanged, which is a self-loop. Write that down, so that the table is complete.",
                "The second is an unused state code. A machine with 3 states needs 2 flip-flops, which can hold 4 codes, leaving one code with no meaning. Noise or a bad reset could put the machine there. A careful design decides what happens: usually it returns to the start state. Otherwise it could be stuck forever in a state you did not design.",
                {
                    type: "choice", id: "fsm-unused",
                    question: "A machine with 3 states uses 2 flip-flops. What should the design say about the fourth, unused code?",
                    choices: [
                        "Where the machine goes if it ever lands there, usually back to the start state",
                        "Nothing: that code can never happen, so it needs no rule",
                        "That the machine needs a third flip-flop to cover it"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It can happen, for example after a power glitch. A safe design plans for it.",
                        "Two flip-flops are enough for three states. A third would be wasteful."
                    ],
                    explanation: "Defining a recovery path from unused codes makes the design safe, even if it is never reached in normal use."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Missing self-loops",
                    text: "When an input does not change the state, it still needs an arrow or a table row. Leaving it out makes the behavior undefined, and a complete table makes that mistake obvious."
                },
                {
                    type: "note", title: "Reading the input after the edge",
                    text: "The transition uses the input as it was at the clock edge together with the old state. The new state shows up after the edge. Trace one edge at a time."
                },
                {
                    type: "note", title: "Mixing up state and output",
                    text: "The state is what the machine remembers. The output is what it shows the world. Two different states can have the same output, and the output alone does not tell you the state."
                },
                {
                    type: "note", title: "Too many states",
                    text: "Every extra state is extra logic. If two states behave the same for every future input and show the same outputs, they can be merged. Ask: what exactly does the machine need to remember?"
                },
                {
                    type: "fill", id: "mistake-selfloop",
                    question: "The turnstile is Unlocked and a coin arrives. What is the state after the edge?",
                    answers: ["unlocked"],
                    hint: "Does the table have a row that changes the state for this input?",
                    explanation: "Unlocked on a coin loops back to Unlocked. Nothing changes."
                }
            ]
        }
    ],
    recap: [
        "A finite-state machine is always in one of a few states. Each clock edge, the state and the inputs decide the next state.",
        "A state diagram and a state table hold the same information. Check the table for completeness: every state has a row for every input.",
        "In a Moore machine the output depends on the state alone. In a Mealy machine it also depends on the input.",
        "The circuit is a state register, next-state logic and output logic. n flip-flops hold up to 2^n states, and a reset puts the machine in its start state.",
        "Decide what happens for inputs you did not draw and for unused state codes."
    ],
    quiz: [
        {
            question: "What does a finite-state machine do at each clock edge?",
            choices: [
                "Moves to a next state decided by the current state and the inputs",
                "Resets itself back to the start state",
                "Counts how many inputs it has received so far"
            ],
            answer: 0,
            explanation: "Current state plus inputs decide the next state, which may be the same as the current one."
        },
        {
            question: "The turnstile is Locked. Inputs: coin, push, push. What is the state at the end?",
            choices: ["Locked", "Unlocked", "Undefined"],
            answer: 0,
            explanation: "The coin unlocks, the first push locks it again, and the second push on a locked gate does nothing."
        },
        {
            question: "How many rows does a complete state table need for 4 states and 3 inputs?",
            choices: ["7", "12", "4"],
            answer: 1,
            explanation: "4 times 3 is 12."
        },
        {
            question: "What kind of machine has outputs that depend on the state alone?",
            choices: ["Moore", "Mealy", "Ripple"],
            answer: 0,
            explanation: "A Moore machine's output is a function of the state only."
        },
        {
            question: "How many flip-flops hold the state of a machine with 9 states?",
            choices: ["3", "4", "9"],
            answer: 1,
            explanation: "2^3 = 8 is not enough for 9 states, 2^4 = 16 is."
        },
        {
            question: "Which part of an FSM circuit holds the current state?",
            choices: ["The next-state logic", "The state register", "The output logic"],
            answer: 1,
            explanation: "The state register, made of flip-flops, holds the state and loads the next state at each edge."
        },
        {
            question: "Why is a table useful for catching missing self-loops?",
            choices: [
                "It has a row for every state and input, so a gap is visible",
                "It runs faster than a diagram does in the simulator",
                "It shows the outputs only, and leaves out the transitions"
            ],
            answer: 0,
            explanation: "A table forces you to fill in every case. A diagram lets you skip an arrow without noticing."
        },
        {
            question: "A lamp toggles on each press and starts Off. After press, none, press, press, what is its state?",
            choices: ["On", "Off", "Undefined"],
            answer: 0,
            explanation: "Off, On, On, Off, On. The 'none' input leaves it unchanged."
        },
        {
            question: "Why define what a machine does in an unused state code?",
            choices: [
                "A glitch could put it there, and it should recover instead of being stuck",
                "To use up all the codes the flip-flops can hold",
                "To make the output change faster after each edge"
            ],
            answer: 0,
            explanation: "A defined recovery path, usually to the start state, keeps the design safe."
        }
    ]
};
