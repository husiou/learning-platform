export const hardware = {
    id: "hardware",
    title: "PC basics",
    description: "What the parts of a computer do, and how they fit together.",
    units: [
        { title: "The processors", summary: "What the CPU and GPU do, and why computers have both.", lessons: ["cpus", "gpus"] },
        { title: "Memory and connections", summary: "Where data is kept while you work and when it is saved, and how parts connect.", lessons: ["memory-vs-storage", "cables-and-ports"] }
    ],
    subtopics: [
        {
            slug: "cpus",
            title: "CPUs",
            summary: "What the processor does, and what cores and clock speed really mean.",
            body: [
                "The CPU (central processing unit) is the computer's general-purpose brain. It runs program instructions one after another, very quickly.",
                "A core is one worker that can run instructions, so more cores let the computer do more things at once. Clock speed, measured in gigahertz (GHz), is how many cycles each core runs per second.",
                "More isn't always better. Some programs use only one core, so a faster single core can matter more than a high core count."
            ],
            takeaway: "Cores are workers; clock speed is how fast each one works.",
            quiz: [
                {
                    question: "What is a core?",
                    choices: ["One worker that can run instructions", "The CPU's cooling fan", "A type of storage"],
                    answer: 0,
                    explanation: "More cores let the computer run more things at once."
                },
                {
                    question: "A program that only uses one core benefits most from:",
                    choices: ["More cores", "A faster single core", "More storage"],
                    answer: 1,
                    explanation: "Extra cores sit idle if the program can't use them."
                }
            ]
        },
        {
            slug: "gpus",
            title: "GPUs",
            summary: "Why graphics cards do many small jobs at once, for games, video and AI.",
            body: [
                "A GPU (graphics processing unit) does many small jobs at the same time. Drawing an image means working out the color of millions of pixels, and each pixel can be worked on independently.",
                "That same strength helps with video editing, 3D graphics and AI, which repeat simple math across huge amounts of data.",
                "A CPU has a few powerful cores; a GPU has thousands of simpler ones. Each is built for different jobs."
            ],
            takeaway: "GPUs shine when a job splits into many small, similar pieces.",
            quiz: [
                {
                    question: "Why are GPUs good at drawing images?",
                    choices: ["Each pixel can be worked on independently, so many jobs run at once", "They run one instruction extremely fast", "They keep files when the power is off"],
                    answer: 0,
                    explanation: "Thousands of simple cores each handle a small piece at the same time."
                },
                {
                    question: "Which job also repeats simple math over lots of data?",
                    choices: ["Writing an email", "AI", "Charging a phone"],
                    answer: 1,
                    explanation: "AI, video editing and 3D graphics all split into many similar pieces."
                }
            ]
        },
        {
            slug: "memory-vs-storage",
            title: "Memory vs. storage",
            summary: "RAM is short-term and fast; SSDs and hard drives keep your files when the power is off.",
            body: [
                "RAM is short-term memory. It holds what you are working on right now and is very fast, but it empties when the power goes off.",
                "Storage (an SSD or a hard drive) keeps your files when the computer is off. SSDs have no moving parts and are much faster than hard drives, while hard drives cost less per gigabyte.",
                "With too little RAM a computer slows down. With too little storage you run out of room for files."
            ],
            takeaway: "RAM is your desk; storage is the filing cabinet.",
            quiz: [
                {
                    question: "What happens to RAM when the power goes off?",
                    choices: ["It keeps everything", "It empties", "It moves to the SSD"],
                    answer: 1,
                    explanation: "RAM is short-term memory. Save your work to storage."
                },
                {
                    question: "Which is generally faster?",
                    choices: ["An SSD", "A hard drive", "They are always the same"],
                    answer: 0,
                    explanation: "SSDs have no moving parts. Hard drives cost less per gigabyte."
                }
            ],
            lesson: "/lessons/build-a-pc.html"
        },
        {
            slug: "cables-and-ports",
            title: "Cables and ports",
            summary: "HDMI, DisplayPort, USB-C and Ethernet: what each carries and when to use it.",
            body: [
                "HDMI and DisplayPort carry video and sound to monitors and TVs. HDMI is found on most TVs; DisplayPort is common on computer monitors.",
                "USB-C is a small connector that fits either way up. What it can do depends on the device and the cable: it can charge, move data and even send video.",
                "Ethernet is a wired network connection. It is usually faster and more stable than Wi-Fi."
            ],
            takeaway: "A connector's shape doesn't always tell you what the cable can do.",
            quiz: [
                {
                    question: "Which is a wired network connection?",
                    choices: ["HDMI", "Ethernet", "DisplayPort"],
                    answer: 1,
                    explanation: "HDMI and DisplayPort carry video; Ethernet carries network data."
                },
                {
                    question: "What is true about USB-C?",
                    choices: ["It always carries video", "What it can do depends on the device and the cable", "It only charges phones"],
                    answer: 1,
                    explanation: "The same connector shape can hide very different cables."
                }
            ]
        }
    ]
};
