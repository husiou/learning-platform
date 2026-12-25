// Unit 3, step 4 of Intro Electronics: memory and locality. Concepts and worked numbers only; the learner's own
// memory-hierarchy explanation is for the unit project.
export const memoryAndLocality = {
    slug: "memory-and-locality",
    title: "Memory and locality",
    summary: "Why processors have a small fast cache in front of memory, what locality is, and how an access pattern changes speed.",
    minutes: 40,
    sections: [
        {
            heading: "The speed gap",
            blocks: [
                {
                    type: "choice", id: "pretest-gap", pretest: true,
                    question: "Before we explain it: a processor can do an add in a fraction of a nanosecond. Reading a value from main memory takes on the order of 100 nanoseconds. If every instruction waited for memory, what would happen?",
                    choices: [
                        "The processor would spend almost all its time waiting",
                        "Nothing, memory is as fast as the processor",
                        "The processor would run faster"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Memory is far slower than the processor. That gap is the whole problem.",
                        "Waiting cannot make it faster."
                    ],
                    explanation: "Memory is hundreds of times slower than the processor, so waiting on it would leave the processor idle most of the time."
                },
                "Registers are the fastest storage, but there are only 32 of them. Main memory is huge but slow: hundreds of times slower than the processor. A cache sits between them. It is a small, fast memory that keeps copies of recently used data close to the processor. If the data is in the cache, the access is quick. That is a hit. If not, the processor waits for main memory, and the data is copied into the cache on its way. That is a miss.",
                {
                    type: "fill", id: "hit-word",
                    question: "When the data the processor wants is already in the cache, what is that called? (One word.)",
                    answers: ["hit", "a hit", "cache hit"],
                    hint: "The opposite of a miss.",
                    explanation: "A hit. The access is served quickly from the cache."
                }
            ]
        },
        {
            heading: "Locality: why a small cache works",
            blocks: [
                "A cache is tiny compared to memory, yet it works well, because programs are predictable. They have locality. Temporal locality means that data used just now is likely to be used again soon: think of a loop counter. Spatial locality means that data near something just used is likely to be used next: think of walking along an array.",
                "A cache uses both. It keeps what was used recently, and when it fetches a word it brings in the neighbouring words too, as one cache line. In our small example a line holds 4 words.",
                { type: "figure", diagram: "cache-lines", caption: "Memory is cut into blocks of 4 words, and in our simple cache (called direct-mapped) each block can live in only one cache line. Blocks 0 and 4 compete for line 0." },
                {
                    type: "choice", id: "locality-kind",
                    question: "A program adds up the numbers in an array, one after another. Which kind of locality does a cache exploit most?",
                    choices: [
                        "Spatial: the next numbers are next to the last one",
                        "Temporal: each number is used again and again",
                        "Neither"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Each array element is used once in the sum, so reuse is not the main help. Its neighbours are.",
                        "A cache helps here, because of how the numbers are laid out in memory."
                    ],
                    explanation: "Walking along an array uses neighbouring words. One miss pulls in a whole line, and the next few accesses hit."
                }
            ]
        },
        {
            heading: "Hits and misses, access by access",
            blocks: [
                "Our example cache has 4 lines of 4 words, and starts empty. A word's block number is its word address divided by 4 (rounded down). The block goes in line block mod 4. Walk through reading words 0 to 7, one after another.",
                {
                    type: "trace", id: "seq-trace", finish: { step: 1, of: 1 },
                    question: "Mark each access as H (hit) or M (miss). The first three are done. Words 0 to 3 are block 0, and words 4 to 7 are block 1.",
                    columns: ["Word read", "Block", "Hit or miss"],
                    rowLabels: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"],
                    rows: [
                        ["0", "0", "M"],
                        ["1", "0", "H"],
                        ["2", "0", "H"],
                        ["3", "0", { answer: "H" }],
                        ["4", "1", { answer: "M" }],
                        ["5", "1", { answer: "H" }],
                        ["6", "1", { answer: "H" }],
                        ["7", "1", { answer: "H" }]
                    ],
                    hint: "A miss loads the whole block of 4 words. Later words in the same block are hits.",
                    explanation: "Word 0 misses and loads block 0. Words 1 to 3 hit. Word 4 is in a new block, so it misses, and words 5 to 7 hit. 2 misses and 6 hits in 8 accesses."
                },
                {
                    type: "fill", id: "seq-hits",
                    question: "Reading all of words 0 to 15 in order, how many of the 16 accesses are hits? (A number.)",
                    answers: ["12"],
                    hint: "Each block of 4 words costs one miss and then 3 hits. There are 4 blocks.",
                    explanation: "4 blocks, so 4 misses and 12 hits."
                }
            ]
        },
        {
            heading: "The pattern matters",
            blocks: [
                "The same cache can do very well or very badly depending on the order of accesses. Reading words 0, 4, 8, 12 and then again 0, 4, 8, 12 lands each access in a different block. The first four miss. All four blocks fit in the four lines, so the second round hits every time.",
                "Now try words 0, 16, 0, 16. Block 0 and block 4 share line 0, as in the figure. Each access pushes the other out, so every access misses, even though the cache has three empty lines. Programs that happen to access memory this way run slowly for a reason that has nothing to do with their instructions.",
                {
                    type: "choice", id: "clash",
                    question: "A program alternates between word 0 and word 16, over and over. In our cache, what happens?",
                    choices: [
                        "Every access misses, because the two words fight over the same line",
                        "Every access hits once the first two have loaded",
                        "About half of the accesses hit, alternating with misses"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That would need them to live in different lines. Blocks 0 and 4 both map to line 0.",
                        "Each one evicts the other before it is used again, so none hit."
                    ],
                    explanation: "Word 0 is in block 0 and word 16 is in block 4. Both belong in line 0, so each evicts the other. Every access misses."
                }
            ]
        },
        {
            heading: "How much do misses cost?",
            blocks: [
                "A miss is expensive. The average memory access time combines both cases. If a hit costs 1 ns and a miss costs an extra 100 ns, then:",
                {
                    type: "code",
                    text: "average time = hit time + miss rate x miss penalty\n\n   99% hits:  1 + 0.01 x 100  =  2 ns\n   90% hits:  1 + 0.10 x 100  =  11 ns"
                },
                {
                    type: "trace", id: "amat-trace",
                    question: "Use the formula with a 1 ns hit time and a 100 ns miss penalty. Fill in the average access time.",
                    columns: ["Hit rate", "Miss rate", "Average time (ns)"],
                    rowLabels: ["99%", "90%", "50%"],
                    rows: [
                        ["99%", "0.01", "2"],
                        ["90%", "0.10", "11"],
                        ["50%", "0.50", { answer: "51" }]
                    ],
                    hint: "50% misses: 0.5 x 100 = 50, plus the 1 ns hit time.",
                    explanation: "At 50% misses, the average is 1 + 0.5 x 100 = 51 ns. Falling from 99% hits to 90% makes memory more than five times slower on average."
                },
                {
                    type: "fill", id: "amat-fill",
                    question: "A cache hits 95% of the time. With a 1 ns hit time and a 100 ns miss penalty, what is the average access time in ns? (A number.)",
                    answers: ["6"],
                    hint: "Miss rate is 0.05. Average = 1 + 0.05 x 100.",
                    explanation: "1 + 0.05 x 100 = 1 + 5 = 6 ns."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking a bigger cache is always better",
                    text: "A bigger cache holds more but is slower to look through. Designers balance size and speed, which is why there are often several levels."
                },
                {
                    type: "note", title: "Thinking a cache is a copy of all of memory",
                    text: "It holds only a small piece, the part likely to be used soon. That is why locality matters."
                },
                {
                    type: "note", title: "Blaming the instructions for a slow program",
                    text: "Two programs with the same instructions can differ a lot in speed if one has a better access pattern."
                }
            ]
        }
    ],
    recap: [
        "Memory is hundreds of times slower than a processor. A small, fast cache keeps recently used data close, so most accesses are quick hits.",
        "Locality makes this work: temporal (used again soon) and spatial (nearby data used next). A cache line brings in neighbouring words together.",
        "In our simple direct-mapped cache a block can go in only one line (many real caches give each block a choice of several lines, which reduces these clashes). Accesses that keep mapping to the same line miss every time, even with space free elsewhere.",
        "Average access time = hit time + miss rate x miss penalty. A small drop in hit rate makes memory several times slower."
    ],
    quiz: [
        {
            question: "What is a cache?",
            choices: ["A small, fast memory that keeps copies of recently used data", "A kind of hard drive that is built into the CPU", "A special register that holds the program counter"],
            answer: 0,
            explanation: "It sits between the processor and main memory."
        },
        {
            question: "What is a cache miss?",
            choices: ["The data is not in the cache and the processor waits for main memory", "The processor skips the instruction that needed the data", "The cache is completely full of data"],
            answer: 0,
            explanation: "A miss is slow because main memory is slow."
        },
        {
            question: "Which kind of locality is walking along an array?",
            choices: ["Spatial", "Temporal", "Neither"],
            answer: 0,
            explanation: "Nearby data is used next."
        },
        {
            question: "Which kind of locality is a loop counter used on every pass?",
            choices: ["Temporal", "Spatial", "Neither"],
            answer: 0,
            explanation: "The same data is used again soon."
        },
        {
            question: "In our cache (4 lines of 4 words), reading words 0 to 7 in order gives how many hits?",
            choices: ["6", "8", "2"],
            answer: 0,
            explanation: "Two misses, one per block, and six hits."
        },
        {
            question: "Reading words 0 to 15 in order gives how many misses?",
            choices: ["4", "16", "12"],
            answer: 0,
            explanation: "One miss for each of the four blocks."
        },
        {
            question: "Why does alternating between words 0 and 16 miss every time in our cache?",
            choices: ["Both blocks map to line 0 and keep evicting each other", "The cache is too slow to answer in time", "The words are only stored in main memory"],
            answer: 0,
            explanation: "Blocks 0 and 4 share line 0."
        },
        {
            question: "Hit time 1 ns, miss penalty 100 ns, miss rate 10%. What is the average access time?",
            choices: ["11 ns", "10 ns", "101 ns"],
            answer: 0,
            explanation: "1 + 0.1 x 100 = 11."
        },
        {
            question: "Why can two programs with the same instructions run at very different speeds?",
            choices: ["Their memory access patterns use the cache differently", "One program is written in a different font or style", "Instructions run at random speeds from one run to the next"],
            answer: 0,
            explanation: "Hit rate depends on the access pattern."
        }
    ]
};
