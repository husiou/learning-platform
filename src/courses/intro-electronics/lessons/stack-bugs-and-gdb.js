// Unit 4, step 8 of Intro Electronics: bugs the stack explains and a first debugger session, in the short task-first shape.
export const stackBugsAndGdb = {
    unit: 4,
    order: 8,
    slug: "stack-bugs-and-gdb",
    format: "task",
    title: "Stack bugs and a debugger session",
    summary: "Mysterious bugs that are stack facts in disguise, and the handful of GDB commands that find them.",
    minutes: 12,
    sections: [
        {
            heading: "Bugs the stack explains",
            blocks: [
                "A local variable with no value holds whatever the previous call left in that stack space, so it looks random and changes from run to run. A pointer to a local that outlives its function points into space the next call reuses. A write past the end of a local array can overwrite a saved return address. And when the program touches memory it does not own, such as by following a null pointer, the hardware faults and the operating system stops it with a segmentation fault.",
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
                    explanation: "Stack space is reused and never cleared. Always give a local a value before using it."
                },
                {
                    type: "fill", id: "segfault-cause",
                    question: "A program crashes with a segmentation fault the moment it reads *p, and the debugger shows p is 0. What do we call a pointer holding 0? (One word.)",
                    answers: ["null", "a null pointer", "null pointer"],
                    hint: "Address 0 is never a valid object.",
                    explanation: "A null pointer. Address 0 is never a valid object, so reading through it faults. Check a pointer before you follow it."
                }
            ]
        },
        {
            heading: "A debugger session",
            blocks: [
                "Compile with -g so GDB can relate machine code to your source. break sets a place to stop, run starts the program, next runs one line and steps over a call, step runs one line and steps into it, finish runs until the function returns, print shows a variable, backtrace shows the call stack, and watch x stops whenever x changes. A good method: make the bug happen reliably, narrow down where it first goes wrong, guess the cause, and use the debugger to test the guess.",
                {
                    type: "code",
                    text: "break main      stop when main starts\nrun             start the program\nnext            run one line, treating a call as one step\nstep            run one line, going into a call\nprint n         show the value of n\nbacktrace       show the call stack\nfinish          run until the current function returns\ncontinue        run until the next breakpoint"
                },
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
                    hint: "It watches a variable for changes.",
                    explanation: "watch count stops the program at the line that changes it, so the backtrace then names the culprit."
                },
                {
                    type: "fill", id: "bt-command",
                    question: "Which GDB command shows the call stack? (One word.)",
                    answers: ["backtrace", "bt", "where"],
                    hint: "It traces back through the frames.",
                    explanation: "backtrace (or bt for short) lists the frames from the current function back to main."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-gdb", title: "Catch three bugs with GDB",
                    brief: "Write a small C program with three deliberate bugs: an uninitialised local, a null pointer dereference, and a variable that is overwritten with a wrong value by a loop that runs one step too far. Compile with -g. For each bug, state your guess about the cause first, then use GDB (break, next, step, print, backtrace, watch) to confirm it, and fix it.",
                    rules: [
                        "Write the three bugs, and a guess of the cause for each before you debug",
                        "Use backtrace on the null-pointer crash and print to show the pointer is 0",
                        "Use watch on the overwritten variable to find the line that changes it",
                        "Fix each bug and show the program runs cleanly"
                    ],
                    lookFor: ["Did the debugger confirm or change your guess for each bug?", "Did watch lead you straight to the faulty line?"],
                    push: "Write a short checklist of your debugging method, from reproducing the bug to confirming the fix.",
                    reflect: {
                        question: "Which command earned its place?",
                        options: [
                            { label: "backtrace", next: "A backtrace tells you the chain of calls that led to the crash. Make it your first command after any crash." },
                            { label: "watch", next: "Watch finds who wrote a bad value, which is otherwise slow to find. It is worth the small slowdown while debugging." },
                            { label: "print and step", next: "Stepping and printing is slow but certain. Use it when you have narrowed the bug to a small region." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "An uninitialised local holds whatever earlier calls left on the stack. A null pointer read causes a segmentation fault, so check pointers before following them.",
        "GDB basics: break, run, next (over), step (into), finish, print, backtrace and watch. Compile with -g.",
        "Work methodically: reproduce, narrow down, guess, then test the guess with the debugger."
    ],
    quiz: [
        {
            question: "A variable gets a wrong value, and you cannot see where. Which GDB command do you use?",
            choices: ["watch", "finish", "continue"],
            answer: 0,
            explanation: "watch stops at the line that changes the variable."
        },
        {
            question: "Your program crashes with a segmentation fault. What is a good first command?",
            choices: ["backtrace", "run", "continue"],
            answer: 0,
            explanation: "It shows the chain of calls that led to the crash."
        },
        {
            question: "You are on the line total = add(a, b); and want to see inside add. Which command?",
            choices: ["step", "next", "finish"],
            answer: 0,
            explanation: "step goes into the call."
        },
        {
            question: "A local prints a different value on each run. What should you check first?",
            choices: ["Whether it was initialised", "The compiler version", "The monitor"],
            answer: 0,
            explanation: "An uninitialised local holds leftover stack contents."
        }
    ]
};
