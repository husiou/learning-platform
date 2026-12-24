import { cpus } from "./hardware/cpus.js";

import { gpus } from "./hardware/gpus.js";

import { memoryVsStorage } from "./hardware/memory.js";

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
        memoryVsStorage,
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
