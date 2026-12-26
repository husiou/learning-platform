// Unit 3, step 4 of Intro Electronics: memory and locality. Concepts and worked numbers only; the learner's own
// memory-hierarchy explanation is for the unit project.
export const memoryAndLocality = {
    slug: "memory-and-locality",
    title: "Memory and locality",
    summary: "Why processors have a small fast cache in front of memory, what locality is, and how an access pattern changes speed.",
    minutes: 60,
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
            heading: "Splitting an address",
            blocks: [
                "So far we counted in words. A real cache looks at the bits of a byte address, split into three fields. The offset, the low bits, says which byte inside the line. The index, the next bits, says which line (or set) to look in. The tag, the remaining high bits, is stored with the line, and a hit means the stored tag equals the address's tag. For a line of 2^b bytes and 2^i lines, the offset is b bits and the index is i bits. Our example cache has 4 lines of 16 bytes (4 words), so the offset is 4 bits, the index is 2 bits, and the rest of a 32-bit address, 26 bits, is the tag.",
                {
                    type: "trace", id: "split-trace",
                    question: "Split these byte addresses for the cache with 16-byte lines and 4 lines. Give each field as a decimal number. The offset is the low 4 bits, the index the next 2 bits, and the tag is what remains.",
                    columns: ["Address", "Offset", "Index", "Tag"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["0x00", "0", "0", "0"],
                        ["0x24", { answer: "4" }, { answer: "2" }, { answer: "0" }],
                        ["0x40", { answer: "0" }, { answer: "0" }, { answer: "1" }],
                        ["0x7C", { answer: "12" }, { answer: "3" }, { answer: "1" }]
                    ],
                    hint: "Offset = address mod 16. Index = (address / 16) mod 4. Tag = address / 64. 0x24 is 36 and 0x7C is 124.",
                    explanation: "36: offset 4, 36 / 16 = 2 so index 2, 36 / 64 = 0 so tag 0. 64: offset 0, index 4 mod 4 = 0, tag 1. 124: offset 12, 124 / 16 = 7 so index 3, tag 1. Addresses 0x00 and 0x40 share index 0 but have different tags, so they fight over one line, the same clash as words 0 and 16."
                },
                {
                    type: "fill", id: "index-bits",
                    question: "A cache has 256 lines. How many index bits does it need? (A number.)",
                    answers: ["8"],
                    hint: "How many bits do you need to count 256 different lines? 2 to the power what is 256?",
                    explanation: "2^8 = 256, so 8 index bits. The number of lines is a power of two so that the index is just a group of address bits."
                }
            ]
        },
        {
            heading: "Fixing the clash: associativity",
            blocks: [
                "The clash in words 0, 16, 0, 16 happens because a direct-mapped cache gives each block exactly one possible line. A set-associative cache gives it a choice. The lines are grouped into sets of some number of ways, a block maps to a set by its block number mod the number of sets, and it may sit in any line of that set. When a set is full, a replacement policy picks the victim. The usual one is least recently used (LRU): evict the line that has gone unused the longest. Our 4 lines as a 2-way cache are 2 sets of 2.",
                {
                    type: "fill", id: "assoc-clash",
                    question: "With the 2-way cache (2 sets of 2 lines, 4-word lines) and LRU, how many of the four accesses 0, 16, 0, 16 hit? Blocks 0 and 4 now both map to set 0. (A number.)",
                    answers: ["2"],
                    hint: "Both blocks fit in set 0 at once, so after the first two misses nothing is evicted.",
                    explanation: "Access 1 and 2 miss and fill the two ways of set 0. Accesses 3 and 4 hit. The direct-mapped cache got 0 hits on the same pattern."
                },
                {
                    type: "fill", id: "assoc-thrash",
                    question: "Now the pattern 0, 16, 32, 0 on the same 2-way LRU cache. Blocks 0, 4 and 8 all map to set 0, which holds only two. How many of the four accesses hit? (A number.)",
                    answers: ["0"],
                    hint: "Track the set: the third block pushes out the least recently used one, which is the one you ask for last.",
                    explanation: "Block 0 misses, block 4 misses, block 8 misses and evicts block 0 (the least recently used), so the final access to block 0 misses too. Associativity helps, but three blocks cannot share two ways."
                },
                {
                    type: "choice", id: "assoc-cost",
                    question: "Why not make every cache fully associative, where any block can go in any line?",
                    choices: [
                        "Every line's tag is compared at once, costing hardware and power",
                        "It would hold less data in the same amount of space",
                        "It makes the miss rate higher than a direct-mapped one"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The amount of data stored is the same. The cost is in finding it.",
                        "More freedom of placement lowers conflict misses, not raises them."
                    ],
                    explanation: "To find a block, the hardware must compare the tag with every line at once. The more ways, the more comparators, so designers choose a middle ground such as 4 or 8 ways."
                }
            ]
        },
        {
            heading: "Writes and several levels",
            blocks: [
                "Reads are only half the story. When the processor writes, the cache and memory can disagree. A write-through cache updates memory on every write, which is simple but slow. A write-back cache updates only the cache line and marks it dirty, then writes the line to memory when it is evicted. Write-back saves memory traffic when the same data is written many times, at the cost of a dirty bit per line and more complex control.",
                "Real processors use several levels: a small, fast L1, a larger and slower L2, often an L3, then main memory. A miss in L1 is looked up in L2, and only an L2 miss pays the full memory cost. The average access time nests: AMAT = L1 hit time + L1 miss rate x (L2 hit time + L2 miss rate x memory time), where the L2 miss rate is counted over the accesses that reach L2.",
                {
                    type: "fill", id: "amat-two-level",
                    question: "L1 hits take 1 ns and miss 10% of the time. L2 hits take 5 ns and miss 20% of the accesses that reach it. Memory takes 100 ns. What is the average access time in ns? (To one decimal place.)",
                    answers: ["3.5"],
                    hint: "Work from the inside: 5 + 0.2 x 100 is the cost of an L1 miss. Then 1 + 0.1 x that.",
                    explanation: "An L1 miss costs 5 + 0.2 x 100 = 25 ns. So AMAT = 1 + 0.1 x 25 = 3.5 ns, close to the L1 hit time even though memory is 100 times slower."
                },
                {
                    type: "choice", id: "write-back",
                    question: "A loop updates the same variable a million times, and it stays in the cache. Which write policy sends the least traffic to memory?",
                    choices: [
                        "Write-back, which writes the line to memory once, when it is evicted",
                        "Write-through, which writes to memory on every update",
                        "Neither: both send one write per update"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Write-through sends every one of the million writes to memory.",
                        "Write-back batches them: the line is only written out when it leaves the cache."
                    ],
                    explanation: "Write-back keeps the dirty line in the cache and writes it out once. That is its main advantage for data that is written repeatedly."
                }
            ]
        },
        {
            heading: "Code that respects the cache",
            blocks: [
                "A C two-dimensional array is stored row by row, so a[i][j] and a[i][j+1] are next to each other, but a[i][j] and a[i+1][j] are a whole row apart. Looping with the column index on the inside therefore walks memory in order, and looping with the row index on the inside jumps by a row each time. The two loops do exactly the same arithmetic. Take an 8 by 8 array of words and our direct-mapped cache with 4 lines of 4 words.",
                {
                    type: "trace", id: "loop-order-trace",
                    question: "The 64 words are read in each order, starting from an empty cache. How many accesses hit in each, and what is the average access time with a 1 ns hit and a 100 ns extra cost for a miss?",
                    columns: ["Order", "Hits out of 64", "Miss rate", "Average time (ns)"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["Row by row (inner loop over j)", { answer: "48" }, { answer: "0.25" }, { answer: "26" }],
                        ["Column by column (inner loop over i)", { answer: "0" }, { answer: "1" }, { answer: "101" }]
                    ],
                    hint: "Row by row reads words 0, 1, 2, 3... so each 4-word line serves four accesses. Column by column steps 8 words each time: every access is in a new block, and they keep evicting one another.",
                    explanation: "Row by row, one access in four misses (the first of each line): 16 misses, 48 hits, average 1 + 0.25 x 100 = 26 ns. Column by column, each access lands in a different block and the blocks share two lines, so all 64 miss: 1 + 1 x 100 = 101 ns, nearly four times slower for the same work."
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
        "Average access time = hit time + miss rate x miss penalty. A small drop in hit rate makes memory several times slower.",
        "A byte address splits into tag, index and offset. The offset picks the byte in the line, the index picks the line or set, and a hit needs the stored tag to match.",
        "Set-associative caches let a block go in any of a few lines, with LRU choosing the victim. That removes clashes between two blocks, but three blocks cannot share two ways.",
        "Write-back marks lines dirty and writes them out on eviction. Several cache levels nest, and AMAT = L1 hit + L1 miss rate x (L2 hit + L2 miss rate x memory).",
        "Loop order matters: walking an array in the order it is stored can be several times faster than jumping across rows, with identical arithmetic."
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
