import { cpus } from "./hardware/cpus.js";

import { gpus } from "./hardware/gpus.js";

export const hardware = {
    id: "hardware",
    title: "PC basics",
    description: "What the parts of a computer do, and how they fit together.",
    units: [
        { title: "The processors", summary: "What the CPU and GPU do, and why computers have both.", lessons: ["cpus", "gpus"] },
        { title: "Memory and connections", summary: "Where data is kept while you work and when it is saved, and how parts connect.", lessons: ["memory-vs-storage", "cables-and-ports"] }
    ],
    subtopics: [
        cpus,
        gpus,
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
