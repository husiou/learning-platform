// Unit 4, step 4 of Intro Electronics: the call stack and debugging. Concepts and worked numbers only;
// debugging a fault in the learner's own program is for the unit project.
export const debuggingAndTheCallStack = {
    unit: 4,
    order: 4,
    slug: "debugging-and-the-call-stack",
    title: "The call stack and debugging",
    summary: "How function calls use the stack, what a stack overflow is, and the debugger commands that let you watch a program run.",
    minutes: 55,
    sections: [
        {
            heading: "What a call does",
            blocks: [
                {
                    type: "choice", id: "pretest-return", pretest: true,
                    question: "Before we explain it: function A calls function B, and when B finishes the program carries on in A, exactly where it left off. How does the processor remember where to go back to?",
                    choices: [
                        "It saves the return address somewhere when the call is made",
                        "It guesses from the instruction before",
                        "It starts function A again from the top"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A processor cannot guess. The information has to be stored.",
                        "That would repeat work, and A would never get past the call."
                    ],
                    explanation: "A call saves where to return to. When B finishes, the processor jumps back to that saved address."
                },
                "When a function is called, the program makes a new frame on the stack. A frame holds what that call needs: the arguments it was given, its local variables, and the address to return to. When the function returns, its frame is removed and the program jumps back to the saved address. A call within a call stacks frames on top of one another, newest on top. This is the call stack.",
                {
                    type: "fill", id: "stack-word",
                    question: "A new function call adds a frame to which region of memory? (One word.)",
                    answers: ["stack", "the stack", "call stack"],
                    hint: "The memory map from the first lesson in this unit.",
                    explanation: "Each call adds a frame to the stack, and the frame is removed when the call returns."
                }
            ]
        },
        {
            heading: "Following a recursive call",
            blocks: [
                "A function that calls itself is recursive. Here is factorial: fact(n) is n times fact(n - 1), and fact(1) is 1. Calling fact(4) makes four nested calls before anything can finish.",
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
                    hint: "A return removes a frame. fact(2) returns 2 x the value of fact(1), and so on.",
                    explanation: "fact(1) returns 1. Then fact(2) returns 2 x 1 = 2, fact(3) returns 3 x 2 = 6, and fact(4) returns 4 x 6 = 24. Now only main is left on the stack."
                },
                {
                    type: "fill", id: "max-frames",
                    question: "What is the largest number of fact frames on the stack at once during fact(4), not counting main? (A number.)",
                    answers: ["4"],
                    hint: "Look at the deepest point, just before the first return.",
                    explanation: "Four calls to fact are waiting at the same time, so there are 4 fact frames (plus main underneath them)."
                }
            ]
        },
        {
            heading: "When the stack runs out",
            blocks: [
                "The stack has a fixed size, often a few megabytes. Each call uses part of it. If a function keeps calling itself without ever reaching its stopping case, the frames pile up until the stack is full, and the program crashes. This is a stack overflow.",
                "How deep is too deep? Suppose each frame takes 32 bytes (a made-up size, real frames are often bigger) and the stack is 8 MB, which is 8 x 1,048,576 = 8,388,608 bytes. Then 8,388,608 / 32 = 262,144 nested calls fit.",
                {
                    type: "fill", id: "fit-calls",
                    question: "With 32-byte frames and an 8,388,608 byte stack, how many nested calls fit? (A number.)",
                    answers: ["262144", "262,144"],
                    hint: "Divide the stack size by the frame size.",
                    explanation: "8,388,608 divided by 32 is 262,144."
                },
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
                "The \"frame\" is not magic. On a RISC-V processor, a call instruction (jal) puts the return address in a register called ra (x1) and jumps to the function. A return (ret) jumps to the address in ra. That works for one level of calls, but a function that calls another overwrites ra, so it must first save ra in memory. That memory is the stack, found through the stack pointer sp (x2), a register holding the address of the top of the stack. On most computers the stack grows downward, toward lower addresses: to make room you subtract from sp.",
                {
                    type: "code",
                    text: "func:\n    addi sp, sp, -16    # make a 16-byte frame\n    sw   ra, 12(sp)     # save the return address\n    ...                 # body, may call other functions\n    lw   ra, 12(sp)     # restore it\n    addi sp, sp, 16     # remove the frame\n    ret                 # jump back to the caller"
                },
                {
                    type: "fill", id: "sp-after-calls",
                    question: "The stack pointer is 0x1000 and fact(3) is running, so three 16-byte frames exist (fact(3), fact(2), fact(1)). What is sp now, in hex? (Such as 0xFF0.)",
                    answers: ["0xFD0", "FD0"],
                    hint: "Three frames of 16 bytes is 48 bytes, and the stack grows down: subtract from 0x1000 (4096).",
                    explanation: "4096 - 48 = 4048, which is 0xFD0. Each return adds 16 back, so after fact(3) finishes sp is 0x1000 again."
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
            heading: "Bugs the stack explains",
            blocks: [
                "Many mysterious bugs are stack facts in disguise. A local variable that is not given a value contains whatever the previous call left in that stack space, so it looks random and can change from run to run. A pointer to a local variable that outlives its function points into space the next call reuses. And a write past the end of a local array runs on into the rest of the frame, even into the saved return address. This is a buffer overflow: it crashes the program at best, and at worst lets an attacker choose where the function returns.",
                "When the program touches memory it does not own, for example by following a null pointer or a stray address, the hardware raises a fault and the operating system stops the program with a segmentation fault. The cause is the address that was used, not the line where the crash is reported, so work backwards: which pointer held that address, and where did it come from?",
                {
                    type: "choice", id: "garbage-local",
                    question: "A local int has no initial value, and printing it shows 21845 on one run and 0 on another. What explains that?",
                    choices: [
                        "It holds whatever earlier calls left in that stack space",
                        "The compiler picks a random number on purpose each time",
                        "The processor rounds the value when it prints it"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The compiler does not generate random numbers here. The value is simply whatever memory held before.",
                        "A processor does not round a stored integer."
                    ],
                    explanation: "Stack space is reused and never cleared. An uninitialised local reads the old contents, so always give a local a value before using it."
                },
                {
                    type: "fill", id: "segfault-cause",
                    question: "A program crashes with a segmentation fault the moment it reads *p, and the debugger shows p is 0. What do we call a pointer holding 0? (One word.)",
                    answers: ["null", "a null pointer", "null pointer"],
                    hint: "A pointer that points at nothing on purpose.",
                    explanation: "A null pointer. Address 0 is never a valid object, so reading through it faults. Check a pointer before you follow it."
                }
            ]
        },
        {
            heading: "A debugger session",
            blocks: [
                "A short list of GDB commands covers most sessions. break (or b) sets a place to stop, such as break main or break file.c:20. run starts the program. next runs one line and steps over any call on that line. step runs one line and steps into a call. finish runs until the current function returns and shows what it returned. print x shows a variable, and backtrace (bt) shows the call stack. watch x stops whenever x changes, which is the quickest way to find who is writing a bad value.",
                {
                    type: "choice", id: "next-vs-step",
                    question: "The current line is total = add(a, b); and add works. You want to move on without entering add. Which command?",
                    choices: [
                        "next, which runs the whole line and stays in this function",
                        "step, which would enter add and show its lines",
                        "finish, which would leave the current function"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "step goes into the call, which is what you want to avoid here.",
                        "finish runs until the current function returns, not just to the next line."
                    ],
                    explanation: "next steps over calls and step steps into them. Use step only when you suspect the function you are calling."
                },
                {
                    type: "fill", id: "watch-command",
                    question: "A variable count is being set to a wrong value and you do not know where. Which GDB command stops the program whenever count changes? (One word.)",
                    answers: ["watch", "watch count"],
                    hint: "The command that keeps an eye on a variable for you.",
                    explanation: "watch count stops the program at the line that changes it, so the backtrace then names the culprit."
                }
            ]
        },
        {
            heading: "Watching a program run",
            blocks: [
                "A debugger lets you stop a running program, look at its state, and step through it. GDB is the standard debugger for C on Linux. A program must be compiled with debugging information (the -g flag) so that GDB can relate machine code to your source lines.",
                {
                    type: "code",
                    text: "break main      stop when main starts\nrun             start the program\nnext            run one line, treating a call as one step\nstep            run one line, going into a call\nprint n         show the value of n\nbacktrace       show the call stack\nfinish          run until the current function returns\ncontinue        run until the next breakpoint"
                },
                "The backtrace is the call stack from earlier in this lesson, printed. It answers the question every crash raises: what chain of calls led here? A good method is to make the bug happen reliably, narrow down where the program first goes wrong, form a guess about the cause, and use the debugger to test the guess. Print and look, instead of reading the code again and again.",
                {
                    type: "choice", id: "next-step",
                    question: "You are stopped on a line that calls a function. You want to look inside that function. Which GDB command goes into it?",
                    choices: ["step", "next", "finish"],
                    answer: 0,
                    feedback: [
                        "",
                        "next runs the whole call as a single step, so you skip over what is inside.",
                        "finish runs until the current function returns, which is the opposite of going in."
                    ],
                    explanation: "step goes into the called function. next steps over it."
                },
                {
                    type: "fill", id: "bt-command",
                    question: "Which GDB command shows the call stack? (One word.)",
                    answers: ["backtrace", "bt", "where"],
                    hint: "It traces back through the calls.",
                    explanation: "backtrace (or bt for short) lists the frames from the current function back to main."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Forgetting the stopping case in recursion",
                    text: "Every recursive function needs a case that does not call itself, and each call must move closer to it."
                },
                {
                    type: "note", title: "Debugging a program with no debug information",
                    text: "Without the -g flag, GDB shows addresses instead of your line numbers and variable names."
                },
                {
                    type: "note", title: "Changing code before understanding the bug",
                    text: "Making random changes until the problem disappears often hides it. Find the cause first."
                },
                {
                    type: "note", title: "Trusting that a variable has the value you expect",
                    text: "Print it. Many bugs are a value that was never what the programmer assumed."
                }
            ]
        }
    ],
    recap: [
        "Each call pushes a frame on the stack with arguments, locals and the return address. Each return pops it, and the program jumps back.",
        "fact(4) nests four calls, with at most 4 fact frames at once, then returns 1, 2, 6 and 24 on the way back.",
        "A function with no stopping case fills the stack, which is a stack overflow. The stack is a fixed size.",
        "In GDB, break, run, next, step, print, backtrace and continue let you watch a program run. Compile with -g.",
        "A call saves the return address: on RISC-V jal sets ra, and a function that calls others saves ra in its frame, at an address below sp, since the stack grows downward.",
        "Many odd bugs are stack facts: uninitialised locals hold old data, dangling pointers aim at reused space, array overruns smash the return address, and a null or stray pointer gives a segmentation fault.",
        "In GDB: break, run, next (over), step (into), finish, print, bt and watch. Work backwards from the bad value."
    ],
    quiz: [
        {
            question: "What does a stack frame hold?",
            choices: ["Arguments, locals and the return address", "A copy of the whole program", "Only the global variables"],
            answer: 0,
            explanation: "A frame has what one call needs."
        },
        {
            question: "What happens to a frame when its function returns?",
            choices: ["It is removed from the stack", "It moves to the heap", "It is kept forever"],
            answer: 0,
            explanation: "Returning pops the frame."
        },
        {
            question: "During fact(4), how many fact frames are on the stack at the deepest point (not counting main)?",
            choices: ["4", "1", "24"],
            answer: 0,
            explanation: "fact(4), fact(3), fact(2) and fact(1) are all waiting."
        },
        {
            question: "What does fact(4) return?",
            choices: ["24", "10", "16"],
            answer: 0,
            explanation: "4 x 3 x 2 x 1 = 24."
        },
        {
            question: "What causes a stack overflow?",
            choices: ["Too many nested calls, such as recursion without a stopping case", "Too many global variables", "A very fast processor"],
            answer: 0,
            explanation: "The frames fill the fixed-size stack."
        },
        {
            question: "With 32-byte frames in an 8,388,608 byte stack, how many nested calls fit?",
            choices: ["262,144", "32,768", "2,621,440"],
            answer: 0,
            explanation: "8,388,608 / 32 = 262,144."
        },
        {
            question: "Which GDB command runs one line and goes into any function called on it?",
            choices: ["step", "next", "continue"],
            answer: 0,
            explanation: "next steps over calls. step goes into them."
        },
        {
            question: "Which GDB command prints the call stack?",
            choices: ["backtrace", "print", "run"],
            answer: 0,
            explanation: "backtrace lists the frames."
        },
        {
            question: "What does the -g compiler flag do?",
            choices: ["Adds debugging information", "Makes the program faster", "Removes the stack"],
            answer: 0,
            explanation: "It lets the debugger show source lines and variable names."
        }
    ]
};
