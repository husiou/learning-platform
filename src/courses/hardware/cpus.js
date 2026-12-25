// PC basics, unit 1: the processors. The CPU lesson.
export const cpus = {
    slug: "cpus",
    title: "CPUs",
    summary: "What the processor does, what cores and clock speed really mean, and how to read a spec sheet.",
    minutes: 35,
    lesson: "/lessons/core-lab.html",
    sections: [
        {
            heading: "What a CPU does",
            blocks: [
                {
                    type: "choice", id: "pretest-cpu", pretest: true,
                    question: "Before we explain it: if you opened a program and watched what the CPU spends nearly all of its time doing, what would you guess it is?",
                    choices: [
                        "Following a long list of very small instructions, one after another",
                        "Storing your files on the drive for later use",
                        "Drawing the picture you see on the screen"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Files are kept by storage (an SSD or a hard drive). The CPU only handles them while you use them.",
                        "Drawing is the job of the graphics processor in most computers. The CPU tells it what to draw."
                    ],
                    explanation: "A CPU runs instructions. Everything a program does, from adding two numbers to opening a window, is broken into very small steps that the CPU carries out in order."
                },
                "The CPU (central processing unit) is the general-purpose processor of a computer. A program is a long list of tiny instructions, such as \"add these two numbers\" or \"compare these two values\". The CPU takes an instruction, works out what it means, does it, and moves on to the next one. That loop is called fetch, decode, execute, and it repeats billions of times every second.",
                { type: "figure", diagram: "cpu-chip", caption: "A CPU chip. Each core is a worker that runs its own instructions. A small, fast cache sits next to the cores, and the much larger RAM sits outside the chip." },
                {
                    type: "fill", id: "cpu-steps",
                    question: "The loop a CPU repeats for every instruction is fetch, decode and what? (One word.)",
                    answers: ["execute", "run"],
                    hint: "First it gets the instruction, then it works out what it means, then it does it.",
                    explanation: "Fetch, decode, execute. Fetch gets the instruction, decode works out what it means, and execute does it."
                }
            ]
        },
        {
            heading: "Cores",
            blocks: [
                "A core is one worker that can run a stream of instructions on its own. An older computer might have one core. Today's computers have several: a phone often has 6 to 8, and a desktop might have 8 to 16 or more. With more cores the computer can do several things at the same time, for example playing music, running a web browser and downloading a file.",
                "More cores help only when there is work that can be split up. Imagine eight identical tasks that each take two minutes and that can run at the same time. One core does them one after another. Two cores share them out. But once there are more cores than tasks, the extra cores have nothing to do.",
                { type: "figure", diagram: "core-scaling", caption: "Eight equal tasks of two minutes each. Doubling the cores halves the time, until there are more cores than tasks." },
                {
                    type: "trace", id: "core-trace",
                    question: "Your turn. There are 8 equal tasks of 2 minutes each, and they can all run at the same time. Cores share them out evenly. Fill in the total time for each number of cores.",
                    columns: ["Cores", "Rounds needed", "Total time (minutes)"],
                    rowLabels: ["1 core", "2 cores", "4 cores", "8 cores", "16 cores"],
                    rows: [
                        ["1", { answer: "8" }, { answer: "16" }],
                        ["2", { answer: "4" }, { answer: "8" }],
                        ["4", { answer: "2" }, { answer: "4" }],
                        ["8", { answer: "1" }, { answer: "2" }],
                        ["16", { answer: "1" }, { answer: "2" }]
                    ],
                    hint: "Rounds needed is the number of tasks divided by the number of cores, rounded up. Each round takes 2 minutes.",
                    explanation: "With 8 cores every task runs in one round. With 16 cores there are still only 8 tasks, so it is still one round of 2 minutes. Past that point, extra cores do not help."
                },
                {
                    type: "choice", id: "one-thread",
                    question: "A program can only run one instruction stream at a time and cannot be split up. Which upgrade helps it most?",
                    choices: [
                        "Doubling the number of cores",
                        "A core that runs faster",
                        "More storage"
                    ],
                    answer: 1,
                    feedback: [
                        "The program only uses one core, so extra cores sit idle.",
                        "",
                        "Storage space does not make a program run faster."
                    ],
                    explanation: "A single stream of instructions runs on one core. A faster core finishes it sooner, while extra cores do nothing for it."
                }
            ]
        },
        {
            heading: "Clock speed",
            blocks: [
                "A core works in steps called cycles, paced by a clock. Clock speed is how many cycles per second, measured in hertz. One gigahertz (GHz) is one billion cycles every second. A 4 GHz core runs 4 billion cycles per second, so one cycle lasts a quarter of a nanosecond (a nanosecond is a billionth of a second).",
                {
                    type: "code",
                    text: "cycle time (ns)  =  1 / clock speed (GHz)\n\n 2 GHz  ->  0.5 ns per cycle\n 4 GHz  ->  0.25 ns per cycle"
                },
                "A faster clock means more cycles each second, and so usually more work done. But a core can do more or less in each cycle depending on its design, so two CPUs with the same clock speed can run at very different speeds.",
                {
                    type: "fill", id: "cycle-time",
                    question: "How long does one cycle last on a 2 GHz core, in nanoseconds?",
                    answers: ["0.5", ".5"],
                    hint: "Use cycle time = 1 divided by the speed in GHz.",
                    explanation: "1 divided by 2 is 0.5, so a cycle lasts half a nanosecond."
                },
                {
                    type: "choice", id: "ghz-meaning",
                    question: "A CPU is rated at 3 GHz. What does that mean?",
                    choices: [
                        "Each core runs about 3 billion cycles per second",
                        "It has 3 cores that work in parallel",
                        "It can store 3 gigabytes of data inside"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The number of cores is a separate number on the spec sheet.",
                        "Gigabytes measure storage space. Gigahertz measures cycles per second."
                    ],
                    explanation: "Giga means a billion, and hertz means per second. 3 GHz is 3 billion cycles per second for each core."
                }
            ]
        },
        {
            heading: "Reading a spec sheet",
            blocks: [
                "A typical listing reads something like \"8 cores, 16 threads, 3.6 GHz base, up to 4.8 GHz boost, 16 MB cache\". Each part means something.",
                {
                    type: "list",
                    items: [
                        "Cores: how many workers there are.",
                        "Threads: how many streams of instructions the chip can juggle at once. Some cores can handle two threads, which helps a little but is not the same as having twice as many cores.",
                        "Base clock: the speed the chip is guaranteed to hold under a normal load.",
                        "Boost clock: a higher speed it can reach for short bursts when there is enough power and cooling.",
                        "Cache: the small, very fast memory on the chip, which saves trips to RAM."
                    ]
                },
                "Boost speeds do not last forever. If the chip gets too hot it slows itself down, which is called throttling. This is why a laptop can feel fast for a minute and then slow down, and why good cooling matters.",
                {
                    type: "choice", id: "boost-meaning",
                    question: "What is a boost clock?",
                    choices: [
                        "A higher speed reached for short bursts when power and cooling allow it",
                        "The speed the CPU always runs at under any load",
                        "Extra RAM that switches on when the CPU is busy"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The speed it always holds is the base clock. Boost is the top speed it can reach for a while.",
                        "Boost changes the clock speed. RAM is a separate part."
                    ],
                    explanation: "Boost is a temporary higher clock speed. The chip drops back when it gets too hot or runs out of spare power."
                },
                {
                    type: "fill", id: "throttle",
                    question: "When a chip gets too hot and slows itself down, what is that called? (One word.)",
                    answers: ["throttling", "throttle"],
                    hint: "Think of a throttle on an engine: it limits the speed.",
                    explanation: "It is called throttling. The chip lowers its clock speed to protect itself from heat."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Believing more GHz always means faster",
                    text: "Clock speed is only one number. A newer CPU at a lower clock speed can beat an older one at a higher clock speed, because it does more in each cycle. Compare real benchmarks for the jobs you care about."
                },
                {
                    type: "note", title: "Thinking more cores speeds up everything",
                    text: "Extra cores help only when a job can be split into pieces that run at the same time. Many everyday programs use only one or two cores."
                },
                {
                    type: "note", title: "Treating threads as cores",
                    text: "A chip with 8 cores and 16 threads does not run like 16 cores. The extra threads share the cores and give a smaller boost."
                },
                {
                    type: "note", title: "Mixing up the CPU with the whole computer",
                    text: "People say \"CPU\" for the case or the tower. The CPU is a small chip inside it."
                },
                {
                    type: "fill", id: "mistake-cores",
                    question: "A program uses only one core. Would a CPU with 16 cores run it faster than one with 8 cores of the same speed? Answer yes or no.",
                    answers: ["no", "n"],
                    hint: "Think about the eight tasks chart: what happens to cores that have nothing to do?",
                    explanation: "No. The program only uses one core, so the other cores sit idle either way."
                }
            ]
        }
    ],
    recap: [
        "A CPU runs a program one tiny instruction at a time: fetch, decode, execute, billions of times a second.",
        "A core is one worker. More cores help only when work can be split up, and past the number of tasks they do nothing.",
        "Clock speed is cycles per second: 1 GHz is a billion cycles a second, and a cycle lasts 1 divided by the GHz, in nanoseconds.",
        "Read a spec sheet in parts: cores, threads, base and boost clocks, and cache. Boost does not last if the chip gets too hot.",
        "No single number, GHz or cores, tells you how fast a CPU is. Compare real tests for the work you do."
    ],
    quiz: [
        {
            question: "What is a core?",
            choices: ["One worker that can run its own stream of instructions", "The cooling fan that sits on top of the CPU", "A type of storage built into the chip"],
            answer: 0,
            explanation: "More cores let a computer run more things at the same time."
        },
        {
            question: "What are the three steps a CPU repeats for every instruction?",
            choices: ["Fetch, decode, execute", "Read, write, save", "Start, stop, restart"],
            answer: 0,
            explanation: "Fetch the instruction, decode what it means, then execute it."
        },
        {
            question: "Eight equal 2-minute tasks can run at the same time. How long do they take on 4 cores?",
            choices: ["4 minutes", "8 minutes", "2 minutes"],
            answer: 0,
            explanation: "4 cores run 4 tasks at a time, so it takes 2 rounds of 2 minutes: 4 minutes."
        },
        {
            question: "The same eight tasks run on 16 cores. How long do they take?",
            choices: ["1 minute", "2 minutes", "4 minutes"],
            answer: 1,
            explanation: "There are only 8 tasks, so 8 cores are enough and 16 cores take the same 2 minutes."
        },
        {
            question: "How many cycles per second is 1 GHz?",
            choices: ["One thousand", "One million", "One billion"],
            answer: 2,
            explanation: "Giga means a billion."
        },
        {
            question: "How long does one cycle last on a 4 GHz core?",
            choices: ["0.25 nanoseconds", "4 nanoseconds", "0.5 nanoseconds"],
            answer: 0,
            explanation: "1 divided by 4 is 0.25."
        },
        {
            question: "A program that can only use one core benefits most from:",
            choices: ["More cores", "A faster single core", "More storage"],
            answer: 1,
            explanation: "Extra cores sit idle if the program cannot use them."
        },
        {
            question: "What does it mean when a CPU throttles?",
            choices: ["It lowers its clock speed because it is too hot", "It switches on more cores to share the work", "It starts using more RAM to cope with the load"],
            answer: 0,
            explanation: "Throttling protects the chip from heat by slowing it down."
        },
        {
            question: "Which is a fair way to compare two CPUs?",
            choices: ["Real tests of the work you do", "Only the GHz number", "Only the number of cores"],
            answer: 0,
            explanation: "Clock speed and core count are only parts of the picture. Benchmarks measure real work."
        }
    ]
};
