// Unit 4, step 7 of Intro Electronics: how a function call works and what the stack holds, in the short task-first shape.
// Bugs the stack explains and the debugger are in the next lesson.
export const debuggingAndTheCallStack = {
    unit: 4,
    order: 7,
    slug: "debugging-and-the-call-stack",
    format: "task",
    title: "The call stack",
    summary: "What a function call puts on the stack, how recursion stacks frames, and what happens when the stack runs out.",
    minutes: 13,
    sections: [
        {
            heading: "What a call does",
            blocks: [
                "When a function is called, the program makes a new frame on the stack. A frame holds the arguments it was given, its local variables, and the address to return to. When the function returns, its frame is removed and the program jumps back to the saved address. A call within a call stacks frames on top of each other.",
                {
                    type: "fill", id: "stack-word",
                    question: "A new function call adds a frame to which region of memory? (One word.)",
                    answers: ["stack", "the stack", "call stack"],
                    hint: "It grows with each call and shrinks with each return.",
                    explanation: "Each call adds a frame to the stack, and the frame is removed when the call returns."
                }
            ]
        },
        {
            heading: "Following a recursive call",
            blocks: [
                "A function that calls itself is recursive. fact(n) is n × fact(n − 1), and fact(1) is 1. Calling fact(4) makes four nested calls before anything can finish.",
                { type: "figure", diagram: "call-stack", caption: "The stack at the deepest point of fact(3): main at the bottom, then one frame for each unfinished call, each with its own copy of n." },
                {
                    type: "trace", id: "stack-trace", finish: { step: 1, of: 1 },
                    question: "Trace fact(4). For each event, fill in how many fact frames are on the stack afterwards (not counting main) and, for returns, the value returned. The first four are done.",
                    columns: ["Event", "Frames on stack after", "Value returned"],
                    rowLabels: ["1", "2", "3", "4", "5", "6", "7", "8"],
                    rows: [
                        ["call fact(4)", "1", "-"],
                        ["call fact(3)", "2", "-"],
                        ["call fact(2)", "3", "-"],
                        ["call fact(1)", "4", "-"],
                        ["return from fact(1)", { answer: "3" }, { answer: "1" }],
                        ["return from fact(2)", { answer: "2" }, { answer: "2" }],
                        ["return from fact(3)", { answer: "1" }, { answer: "6" }],
                        ["return from fact(4)", { answer: "0" }, { answer: "24" }]
                    ],
                    hint: "Each call adds a frame, and each return removes one.",
                    explanation: "fact(1) returns 1. Then fact(2) returns 2 × 1 = 2, fact(3) returns 3 × 2 = 6, and fact(4) returns 4 × 6 = 24. Now only main is left on the stack."
                },
                {
                    type: "fill", id: "max-frames",
                    question: "What is the largest number of fact frames on the stack at once during fact(4), not counting main? (A number.)",
                    answers: ["4"],
                    hint: "How many calls are waiting at the deepest point?",
                    explanation: "Four calls to fact are waiting at the same time, so there are 4 fact frames (plus main underneath them)."
                }
            ]
        },
        {
            heading: "When the stack runs out",
            blocks: [
                "The stack has a fixed size, often a few megabytes. If a function keeps calling itself without reaching its stopping case, the frames pile up until the stack is full and the program crashes: a stack overflow. With a made-up 32-byte frame and an 8 MB stack (8,388,608 bytes), 8,388,608 / 32 = 262,144 nested calls fit. Real frames are often bigger.",
                {
                    type: "choice", id: "overflow-cause",
                    question: "A recursive function has no stopping case and calls itself forever. What happens?",
                    choices: [
                        "The stack fills up and the program crashes with a stack overflow",
                        "It runs forever using no memory",
                        "The compiler fixes it"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Each call adds a frame, so memory use keeps growing.",
                        "Compilers do not repair the logic of a program."
                    ],
                    explanation: "Every call adds a frame that never gets removed, so the stack runs out."
                }
            ]
        },
        {
            heading: "How a call really works",
            blocks: [
                "On RISC-V, a call (jal) puts the return address in the register ra and jumps. A return (ret) jumps to ra. A function that calls another overwrites ra, so it must save ra in memory first. That saved ra, with locals and saved registers, is the frame, built by moving the stack pointer sp down and restored on the way out.",
                {
                    type: "code",
                    text: "func:\n    addi sp, sp, -16    # make a 16-byte frame\n    sw   ra, 12(sp)     # save the return address\n    ...                 # body, may call other functions\n    lw   ra, 12(sp)     # restore it\n    addi sp, sp, 16     # remove the frame\n    ret                 # jump back to the caller"
                },
                {
                    type: "fill", id: "sp-after-calls",
                    question: "The stack pointer is 0x1000 and fact(3) is running, so three 16-byte frames exist. What is sp now, in hex? (Such as 0xFF0.)",
                    answers: ["0xFD0", "FD0"],
                    hint: "4096 − 48.",
                    explanation: "4096 − 48 = 4048, which is 0xFD0. Each return adds 16 back, so after fact(3) finishes sp is 0x1000 again."
                },
                {
                    type: "choice", id: "why-save-ra",
                    question: "Why must a function that calls another function save ra on the stack first?",
                    choices: [
                        "The inner call overwrites ra, so the outer one loses its way back",
                        "ra is only a few bits wide, so it needs the stack",
                        "The stack is faster to read than the registers are"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "ra is a full-width register. Its size is not the issue.",
                        "Registers are faster than the stack. The stack is used because there is only one ra."
                    ],
                    explanation: "There is a single ra register, so each nested call would overwrite it. Saving it in the frame keeps one return address per active call."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-stack", title: "Watch the stack grow, then break it",
                    brief: "Write a recursive C function (factorial or a countdown) that prints the address of a local variable at each level, and confirm the addresses step down by about one frame each call. Then remove the stopping case on purpose and run it to cause a stack overflow. Estimate from the address spacing how many calls fit in an 8 MB stack, and compare with how many calls it really made before crashing.",
                    rules: [
                        "Print the address of a local at each recursion level and note the spacing",
                        "Predict the frame size from the spacing before you run the overflow",
                        "Remove the stopping case, run it, and count how many calls it made before the crash",
                        "Compare the count with your estimate of 8 MB divided by the frame size"
                    ],
                    lookFor: ["Do the addresses step down by a steady amount each call?", "Is the real count within a factor of two of your estimate?"],
                    push: "Compile with and without optimisation and see whether the frame size changes.",
                    reflect: {
                        question: "What did you learn?",
                        options: [
                            { label: "Frames are bigger than the locals", next: "A frame holds the saved return address and saved registers as well as locals. Measure it, and don't guess." },
                            { label: "Overflow is easy to cause", next: "Any recursion without a reachable stopping case does it. Check the base case first whenever recursion misbehaves." },
                            { label: "The estimate was close", next: "Good. The model of fixed-size frames in a fixed-size stack is a useful guide for sizing recursion." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A call adds a frame to the stack holding arguments, locals and the return address. A return removes it.",
        "Recursion stacks one frame per unfinished call. With no stopping case, the stack fills and the program crashes with a stack overflow.",
        "On RISC-V, ra holds the return address, so a function that calls another saves ra in its frame by moving sp down."
    ],
    quiz: [
        {
            question: "Your recursive function crashes on large inputs but works on small ones. What is the likely cause?",
            choices: ["The stack overflowed", "The compiler is broken", "The inputs are invalid"],
            answer: 0,
            explanation: "Deep recursion fills the fixed-size stack."
        },
        {
            question: "Your function calls another and then returns to the wrong place. What did it forget to do?",
            choices: ["Save ra before the call", "Clear the stack", "Restore the heap"],
            answer: 0,
            explanation: "The inner call overwrote ra."
        },
        {
            question: "fact(5) is running. How many fact frames are on the stack at the deepest point?",
            choices: ["5", "4", "120"],
            answer: 0,
            explanation: "Five calls are waiting at once."
        },
        {
            question: "What is the stack pointer after three 16-byte frames from 0x1000?",
            choices: ["0xFD0", "0x1030", "0xFF0"],
            answer: 0,
            explanation: "4096 − 48 = 4048 = 0xFD0."
        }
    ]
};
