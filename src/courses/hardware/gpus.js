// PC basics, unit 1: the processors. The GPU lesson.
export const gpus = {
    slug: "gpus",
    title: "GPUs",
    summary: "Why a graphics card does thousands of small jobs at once, and what that is good for.",
    minutes: 35,
    lesson: "/lessons/processor-sorter.html",
    sections: [
        {
            heading: "Drawing a screen",
            blocks: [
                {
                    type: "choice", id: "pretest-gpu", pretest: true,
                    question: "Before we explain it: a screen has about two million pixels, and every pixel's color may need to be worked out again 60 times each second. Which would suit that job best?",
                    choices: [
                        "A few very strong workers who each handle one pixel at a time, in order",
                        "Thousands of simple workers who each handle a few pixels at the same moment",
                        "One worker, as long as it is fast enough"
                    ],
                    answer: 1,
                    feedback: [
                        "A few strong workers would take turns on two million pixels. Think about how many pixels each would have to handle.",
                        "",
                        "Even a very fast single worker would have to handle over a hundred million pixels every second."
                    ],
                    explanation: "The pixels can all be worked out independently, so the more workers there are, the more pixels get done at the same time. That is what a GPU is built for."
                },
                "A GPU (graphics processing unit) is a processor built to draw images. Every picture on a screen is a grid of tiny dots called pixels, and the computer must decide the color of each one. A full HD screen is 1920 pixels wide and 1080 tall, so it has 1920 x 1080 = 2,073,600 pixels. A new picture, called a frame, is drawn many times a second: a game at 60 frames per second needs about 124 million pixels worked out every second.",
                { type: "figure", diagram: "pixel-grid", caption: "Each pixel can be worked out by itself. A full HD screen has over two million of them, and a new frame is drawn 60 times a second." },
                {
                    type: "trace", id: "pixel-trace",
                    question: "Your turn. Fill in the number of pixels in one frame, and then the number of pixels worked out each second at 60 frames per second.",
                    columns: ["Screen", "Width x height", "Pixels per frame", "Pixels per second at 60 fps"],
                    rowLabels: ["HD", "Full HD", "Quad HD", "4K"],
                    rows: [
                        ["HD", "1280 x 720", "921,600", "55,296,000"],
                        ["Full HD", "1920 x 1080", { answer: "2073600" }, { answer: "124416000" }],
                        ["Quad HD", "2560 x 1440", { answer: "3686400" }, { answer: "221184000" }],
                        ["4K", "3840 x 2160", { answer: "8294400" }, { answer: "497664000" }]
                    ],
                    hint: "Multiply the width by the height for one frame. Then multiply that by 60. Type the digits without commas.",
                    explanation: "A 4K screen has four times as many pixels as Full HD, so it needs four times the work every second. This is why higher resolutions need stronger graphics hardware."
                },
                {
                    type: "fill", id: "pixels-fhd",
                    question: "How many pixels are on a 1920 by 1080 screen? (Digits only, no commas.)",
                    answers: ["2073600"],
                    hint: "Multiply 1920 by 1080.",
                    explanation: "1920 x 1080 = 2,073,600 pixels."
                }
            ]
        },
        {
            heading: "Many small workers",
            blocks: [
                "A CPU has a few strong cores, each of which can run almost any program quickly. A GPU has hundreds to thousands of much simpler cores. One GPU core is slower and less flexible than a CPU core, but there are so many of them that together they can do an enormous amount of the same kind of work at once.",
                { type: "figure", diagram: "cpu-vs-gpu", caption: "A CPU has a few strong cores. A GPU has a huge number of small ones." },
                "This works because the jobs are all the same recipe applied to different data: work out the color of this pixel, then this one, then this one. None of them depends on the others, so thousands can be done at the same moment. Computer scientists call this a data-parallel job.",
                "Worked example. Suppose there are 1,200 items to process. A CPU with 4 workers takes 1 ms per item. A GPU with 1,200 workers takes 4 ms per item, because each of its workers is slower. Each worker handles its share in rounds, as with the cores in the last lesson.",
                {
                    type: "trace", id: "gpu-trace",
                    question: "Your turn. Fill in the total time in milliseconds for each job. The total is the number of rounds (items divided by workers, rounded up) times the time per item.",
                    columns: ["Job", "Items", "Workers", "ms per item", "Total (ms)"],
                    rowLabels: ["CPU, many items", "GPU, many items", "CPU, one item", "GPU, one item"],
                    rows: [
                        ["CPU, many items", "1200", "4", "1", { answer: "300" }],
                        ["GPU, many items", "1200", "1200", "4", { answer: "4" }],
                        ["CPU, one item", "1", "4", "1", { answer: "1" }],
                        ["GPU, one item", "1", "1200", "4", { answer: "4" }]
                    ],
                    hint: "Rounds = items divided by workers, rounded up. For one item there is always exactly one round.",
                    explanation: "With 1,200 items the GPU wins by a huge margin, 4 ms to 300 ms. With a single item the GPU is slower, 4 ms to 1 ms, because only one of its slow workers can be used. A GPU is not a faster CPU. It is good at a different kind of job."
                },
                {
                    type: "choice", id: "gpu-bad-fit",
                    question: "Which job is a poor fit for a GPU?",
                    choices: [
                        "Working out the color of two million pixels at the same time",
                        "A calculation where every step needs the result of the step before it",
                        "Applying the same filter to every frame of a video"
                    ],
                    answer: 1,
                    feedback: [
                        "That is the classic GPU job: the same recipe on millions of separate pixels.",
                        "",
                        "Each frame can be filtered independently, so many workers can share the job."
                    ],
                    explanation: "If each step needs the one before, only one worker can be busy at a time. Thousands of workers cannot help with a chain like that."
                }
            ]
        },
        {
            heading: "What GPUs are used for",
            blocks: [
                "Because many jobs are the same simple math repeated over lots of data, GPUs are used well beyond games:",
                {
                    type: "list",
                    items: [
                        "3D graphics and games: working out the color of every pixel, many times a second.",
                        "Video editing and exporting: applying effects and encoding frames.",
                        "AI and machine learning: training and running models, which are mostly huge amounts of multiplication and addition.",
                        "Science and engineering: simulations that update many points at the same time."
                    ]
                },
                "The CPU is still in charge. It runs the operating system, decides what the program does next, and hands the heavy, repetitive part to the GPU. Most programs use both.",
                {
                    type: "choice", id: "gpu-ai",
                    question: "Why are GPUs so useful for AI?",
                    choices: [
                        "AI models are mostly the same simple math repeated across a huge amount of data",
                        "GPUs can think and reason about the data the way that a person does",
                        "GPUs store the model's files"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A GPU does not think. It does simple arithmetic very quickly, in huge numbers.",
                        "Files are kept by storage. The GPU does the arithmetic."
                    ],
                    explanation: "Training and running AI models comes down to massive amounts of repeated multiplication and addition, which splits across thousands of GPU cores."
                },
                {
                    type: "fill", id: "gpu-job-type",
                    question: "What is the name for a job where the same steps are applied to lots of separate pieces of data at once? (Two words, ending in parallel.)",
                    answers: ["data parallel", "data-parallel"],
                    hint: "The word before parallel says what is being split up.",
                    explanation: "A data-parallel job applies the same recipe to many pieces of data, which is what a GPU is built for."
                }
            ]
        },
        {
            heading: "Integrated and dedicated GPUs",
            blocks: [
                "There are two ways a computer can have a GPU. An integrated GPU is built into the same chip as the CPU. It shares the computer's main RAM, uses little power and costs nothing extra, so it is common in thin laptops and cheap computers. It is enough for everyday use, video and light games.",
                "A dedicated GPU is a separate card (or chip) with its own fast memory, called VRAM (video RAM). It is much more powerful, but it uses more power, gives off more heat and costs more. Games, 3D work and AI usually want one.",
                "VRAM holds the images and data the GPU is working on. If a game needs more VRAM than the card has, it has to keep fetching from slower memory, and it stutters. More VRAM does not make a card faster by itself, but too little can slow it down.",
                {
                    type: "choice", id: "vram-meaning",
                    question: "What is VRAM?",
                    choices: [
                        "Fast memory on a dedicated graphics card, used for the images and data it works on",
                        "The memory inside your SSD that keeps your files when the power is off",
                        "A type of CPU cache"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "SSD storage keeps files. VRAM is working memory for the GPU.",
                        "Cache belongs to the CPU. VRAM belongs to the graphics card."
                    ],
                    explanation: "VRAM is the graphics card's own working memory, so the GPU can reach its data quickly."
                },
                {
                    type: "fill", id: "integrated-share",
                    question: "An integrated GPU shares the computer's main what? (One word, abbreviation.)",
                    answers: ["ram", "memory"],
                    hint: "It has no memory of its own, so it uses the main working memory.",
                    explanation: "An integrated GPU uses the computer's main RAM. A dedicated GPU has its own VRAM."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking a GPU is a faster CPU",
                    text: "A GPU is slower than a CPU at any single task. It wins by doing thousands of simple tasks at the same time. For one task or a chain of dependent steps, the CPU is better."
                },
                {
                    type: "note", title: "Thinking a GPU replaces the CPU",
                    text: "Every computer needs a CPU. The CPU runs the operating system and the program, and sends the heavy repetitive work to the GPU."
                },
                {
                    type: "note", title: "Thinking more VRAM means a faster card",
                    text: "VRAM is the card's working space. Too little slows things down, but beyond what a program needs, extra VRAM adds no speed."
                },
                {
                    type: "note", title: "Thinking GPUs are only for games",
                    text: "Video editing, 3D design, science simulations and AI all lean on GPUs."
                },
                {
                    type: "fill", id: "mistake-gpu-single",
                    question: "For a single task, is a GPU usually faster than a CPU? Answer yes or no.",
                    answers: ["no", "n"],
                    hint: "Remember the one-item row in the table.",
                    explanation: "No. One GPU worker is slower than a CPU core, so the GPU only wins when thousands of workers can be kept busy."
                }
            ]
        }
    ],
    recap: [
        "A screen is millions of pixels, each worked out on its own. Full HD is 2,073,600 pixels, and at 60 frames per second that is about 124 million a second.",
        "A CPU has a few strong cores. A GPU has thousands of small ones, each slower, but together doing huge amounts of the same work at once.",
        "A GPU wins on data-parallel jobs: the same steps on lots of separate data. A chain of dependent steps or a single task suits a CPU.",
        "GPUs are used for graphics, video, 3D, science and AI. The CPU still runs the system and sends the repetitive work over.",
        "Integrated GPUs share main RAM. Dedicated ones are separate cards with their own VRAM, more power and more heat."
    ],
    quiz: [
        {
            question: "What does a GPU do best?",
            choices: ["Many small, similar jobs at the same time", "One long chain of dependent steps", "Storing files on the drive for later use"],
            answer: 0,
            explanation: "A GPU spreads the same kind of work across thousands of simple cores."
        },
        {
            question: "How many pixels are on a 1920 by 1080 screen?",
            choices: ["2,073,600", "1,920,108", "20,736"],
            answer: 0,
            explanation: "1920 x 1080 = 2,073,600."
        },
        {
            question: "How many pixels per frame does a 4K screen (3840 by 2160) have, compared with Full HD?",
            choices: ["Twice as many", "Four times as many", "The same"],
            answer: 1,
            explanation: "4K has 8,294,400 pixels, which is four times the 2,073,600 of Full HD."
        },
        {
            question: "A CPU with 4 workers takes 1 ms per item. How long for 1,200 items?",
            choices: ["300 ms", "1,200 ms", "4 ms"],
            answer: 0,
            explanation: "1,200 items on 4 workers is 300 rounds of 1 ms."
        },
        {
            question: "A GPU with 1,200 workers takes 4 ms per item. How long for those 1,200 items?",
            choices: ["4 ms", "300 ms", "1,200 ms"],
            answer: 0,
            explanation: "Every item gets its own worker, so there is one round of 4 ms."
        },
        {
            question: "For a single item, which is faster in the example?",
            choices: ["The CPU, 1 ms against 4 ms", "The GPU, 4 ms against 1 ms", "They tie, so neither is faster"],
            answer: 0,
            explanation: "Only one GPU worker can be used, and it is slower than a CPU core."
        },
        {
            question: "What is VRAM?",
            choices: ["Memory on a graphics card", "A type of storage drive", "The CPU's cache"],
            answer: 0,
            explanation: "VRAM is the graphics card's own working memory."
        },
        {
            question: "What does an integrated GPU share with the CPU?",
            choices: ["The main RAM", "The power supply fan", "The hard drive"],
            answer: 0,
            explanation: "An integrated GPU is built into the CPU chip and uses the computer's main memory."
        },
        {
            question: "Which is true?",
            choices: [
                "A computer still needs a CPU even if it has a powerful GPU",
                "A strong GPU makes the CPU completely unnecessary for everyday tasks",
                "A GPU can only be used for games"
            ],
            answer: 0,
            explanation: "The CPU runs the operating system and the program. The GPU helps with the heavy repetitive work."
        }
    ]
};
