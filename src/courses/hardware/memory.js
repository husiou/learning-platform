// PC basics, unit 2: memory and connections. The memory vs storage lesson.
export const memoryVsStorage = {
    slug: "memory-vs-storage",
    title: "Memory vs. storage",
    summary: "Why a computer has both RAM and an SSD or hard drive, how much faster one is, and what happens when you run out.",
    minutes: 30,
    lesson: "/lessons/build-a-pc.html",
    sections: [
        {
            heading: "Two places to keep data",
            blocks: [
                {
                    type: "choice", id: "pretest-memory", pretest: true,
                    question: "Before we explain it: your laptop's battery dies while you are typing an essay you have not saved. What is lost?",
                    choices: [
                        "The text you typed since you last saved",
                        "Nothing, the computer keeps everything",
                        "Every file on the laptop"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Unsaved work was only in the computer's working memory, and that empties when the power goes off.",
                        "Saved files are kept in storage, which keeps its contents without power."
                    ],
                    explanation: "Unsaved work lives in RAM, which empties when power is lost. Saved files live in storage, which does not."
                },
                "A computer keeps data in two kinds of places. RAM (random access memory) is the working space: it holds the programs and files you are using right now. Storage, an SSD or a hard drive, is where everything is kept for good, including files you are not using.",
                "RAM is fast, but it forgets everything when the power goes off. This is called volatile memory. Storage is slower, but it keeps its contents without power. This is called non-volatile.",
                "Think of a desk and a filing cabinet. You pull a file out of the cabinet and spread it on the desk to work on it. The desk is small and quick to use. The cabinet is big and slow to dig through. Saving is putting your work back into the cabinet.",
                {
                    type: "fill", id: "save-word",
                    question: "What do you do to copy your work from RAM into storage so it survives a power cut? (One word.)",
                    answers: ["save", "saving"],
                    hint: "Your program has a button, and a keyboard shortcut, for this.",
                    explanation: "Saving writes what is in RAM to storage. Until you save, your work only exists in RAM."
                }
            ]
        },
        {
            heading: "Speed and size trade off",
            blocks: [
                "Why not make everything out of the fast kind? Because the fastest memory is the most expensive per gigabyte and takes the most room. So computers use layers: a little of the very fastest, more of something slower, and a lot of the slowest and cheapest.",
                { type: "figure", diagram: "memory-pyramid", caption: "Each layer down is bigger and cheaper per gigabyte, and slower. Cache sits inside the CPU. The two shaded layers forget their data when the power goes off; the bottom two keep it." },
                "Between the layers sit the same trade-offs. A hard drive spins a metal disk and moves a read head over it, so it is slow but cheap for its size. An SSD stores data in chips with no moving parts, which makes it much faster and costs more per gigabyte.",
                {
                    type: "choice", id: "why-layers",
                    question: "Why don't computers use only the fastest kind of memory for everything?",
                    choices: [
                        "It costs far more per gigabyte, so there would be much less of it",
                        "It cannot hold any data at all",
                        "It is slower than a hard drive"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Fast memory holds data fine. The problem is cost and space.",
                        "It is the other way round: fast memory is faster than a hard drive."
                    ],
                    explanation: "Speed costs money and space. A mix of small fast layers and big slow ones gives good speed at a price people can pay."
                }
            ]
        },
        {
            heading: "How much slower is storage?",
            blocks: [
                "Speed for storage is measured in megabytes per second (MB/s). Typical rough figures are about 150 MB/s for a hard drive, 500 MB/s for an SSD on an older connection, and 3,000 MB/s for a fast modern SSD. Real speeds vary, but the gaps are real.",
                {
                    type: "code",
                    text: "time (seconds)  =  size (MB)  /  speed (MB/s)\n\n 1 gigabyte = 1,000 megabytes\n 6 GB at 500 MB/s  ->  6,000 / 500  =  12 seconds"
                },
                {
                    type: "trace", id: "copy-trace",
                    question: "Your turn. How long does it take to copy a 6 GB video at each speed? Use the formula.",
                    columns: ["Drive", "Speed (MB/s)", "Time (seconds)"],
                    rowLabels: ["Hard drive", "SSD (older connection)", "Fast SSD"],
                    rows: [
                        ["Hard drive", "150", { answer: "40" }],
                        ["SSD (older connection)", "500", { answer: "12" }],
                        ["Fast SSD", "3000", { answer: "2" }]
                    ],
                    hint: "Turn 6 GB into 6,000 MB, then divide by the speed.",
                    explanation: "6,000 divided by 150 is 40. 6,000 divided by 500 is 12. 6,000 divided by 3,000 is 2. The fast SSD is 20 times quicker than the hard drive."
                },
                {
                    type: "fill", id: "copy-12gb",
                    question: "How many seconds to copy a 12 GB file from a fast SSD at 3,000 MB/s?",
                    answers: ["4"],
                    hint: "12 GB is 12,000 MB. Divide by 3,000.",
                    explanation: "12,000 divided by 3,000 is 4 seconds."
                }
            ]
        },
        {
            heading: "When RAM runs out",
            blocks: [
                "Programs, browser tabs and open files all take space in RAM. If they need more than the computer has, the operating system moves some of what is in RAM out to storage to make room. It is borrowing space from the filing cabinet. The computer keeps working, but each time it needs something that was moved out, it has to wait for slow storage.",
                "This is why a computer with too little RAM feels sluggish when you open many things at once. The cure is not a bigger drive. A bigger drive only adds filing cabinet space. The cure is more RAM, or fewer things open.",
                {
                    type: "choice", id: "slow-ram",
                    question: "A laptop with 4 GB of RAM slows to a crawl with 30 browser tabs open, and its drive is half empty. What helps most?",
                    choices: [
                        "More RAM",
                        "A bigger drive",
                        "A longer power cable"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The drive already has plenty of free space. The slowdown comes from RAM running out and the computer leaning on slow storage.",
                        "A cable has nothing to do with it."
                    ],
                    explanation: "The tabs do not fit in RAM, so parts are pushed out to slow storage. More RAM keeps them all in the fast place."
                },
                {
                    type: "fill", id: "ram-fix",
                    question: "A computer is slow because it ran out of RAM. Would a bigger SSD fix that? Answer yes or no.",
                    answers: ["no", "n"],
                    hint: "A bigger SSD adds more storage, which is not working space.",
                    explanation: "No. A bigger SSD adds storage, but the problem is a shortage of RAM."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Mixing up the two gigabyte numbers",
                    text: "A laptop might say \"16 GB\" for RAM and \"512 GB\" for storage. Both are in gigabytes, but they are different parts. RAM is the working space and storage is where files are kept."
                },
                {
                    type: "note", title: "Thinking restarting deletes your files",
                    text: "A restart empties RAM, not storage. Saved files are still there afterwards. Unsaved work is the only thing you can lose."
                },
                {
                    type: "note", title: "Thinking an SSD adds working space",
                    text: "An SSD makes loading and saving faster, but it is still storage. It does not give you more RAM."
                }
            ]
        }
    ],
    recap: [
        "RAM is the fast, short-term working space and it empties when the power goes off. Storage keeps your files without power.",
        "Faster layers cost more per gigabyte, so computers use a small amount of fast memory and a lot of slower storage.",
        "Time to copy = size in MB divided by speed in MB/s. A fast SSD can be about 20 times quicker than a hard drive.",
        "Running out of RAM makes a computer lean on slow storage, so it slows down. More storage does not fix it, more RAM does."
    ],
    quiz: [
        {
            question: "What happens to what is in RAM when the power goes off?",
            choices: ["It is lost", "It is kept", "It moves to the CPU"],
            answer: 0,
            explanation: "RAM is volatile. Save your work so it goes to storage."
        },
        {
            question: "Which one keeps its data with the power off?",
            choices: ["RAM", "An SSD", "Cache"],
            answer: 1,
            explanation: "Storage is non-volatile. RAM and cache are not."
        },
        {
            question: "In the desk and filing cabinet picture, what is RAM?",
            choices: ["The desk", "The filing cabinet", "The key"],
            answer: 0,
            explanation: "The desk is the small, quick place where you work. The cabinet is storage."
        },
        {
            question: "Which is usually the cheapest per gigabyte?",
            choices: ["Cache", "RAM", "A hard drive"],
            answer: 2,
            explanation: "Slow and big is cheaper. Fast memory costs much more per gigabyte."
        },
        {
            question: "A 6 GB file copies at 500 MB/s. How long does it take?",
            choices: ["12 seconds", "3 seconds", "30 seconds"],
            answer: 0,
            explanation: "6,000 MB divided by 500 MB/s is 12 seconds."
        },
        {
            question: "A 6 GB file copies at 150 MB/s. How long does it take?",
            choices: ["40 seconds", "4 seconds", "25 seconds"],
            answer: 0,
            explanation: "6,000 divided by 150 is 40 seconds."
        },
        {
            question: "Why does a computer with too little RAM feel slow?",
            choices: [
                "It keeps moving data out to slow storage and back",
                "Its screen turns off",
                "Its SSD wears out at once"
            ],
            answer: 0,
            explanation: "When RAM is full, the operating system borrows space on storage, and waiting for storage is slow."
        },
        {
            question: "You restart your laptop. What is lost?",
            choices: ["Saved files", "Unsaved work", "Both"],
            answer: 1,
            explanation: "Restarting empties RAM, not storage. Only work you had not saved is lost."
        },
        {
            question: "Which change gives your computer more working space for open programs?",
            choices: ["More RAM", "A bigger SSD", "A faster cable"],
            answer: 0,
            explanation: "RAM is the working space. A bigger SSD only adds storage."
        }
    ]
};
