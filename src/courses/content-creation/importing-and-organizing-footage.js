// Basics, unit 1, lesson 3 (make-first): set up a project for real footage, then the habits that stop you losing it.
export const importingAndOrganizingFootage = {
    slug: "importing-and-organizing-footage",
    title: "Importing and organizing footage",
    summary: "Make a small project from your own clips, then learn the habits that keep your footage findable and safe.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "Make it first",
            blocks: [
                {
                    type: "make", id: "make-selects", title: "Your first selects",
                    brief: "Film about ten short clips of one subject, such as a place you like. Import them, watch them all, and pick the few you would actually cut from. Arrange those into a rough order on the timeline.",
                    rules: [
                        "Put all the clips in one folder with names you will recognise next month",
                        "Watch every clip before you cut anything",
                        "Keep between 3 and 5 clips as your selects",
                        "Do not trim yet. Choose, then arrange"
                    ],
                    push: "Arrange the same selects in two different orders and decide which tells a better story.",
                    reflect: {
                        question: "How did you choose?",
                        options: [
                            { label: "The best looking shots", next: "Good start. Also look for shots that work together, because a great shot that fits nothing is hard to use." },
                            { label: "The ones that fit a story I imagined", next: "That is how editors usually work. Keep a loose idea of the story in mind while you watch and let the footage change it." },
                            { label: "I was not sure, so I kept my gut feeling", next: "Gut feeling is a real tool. Name what made you keep each one afterwards, so you can repeat it." }
                        ]
                    }
                }
            ]
        },
        {
            heading: "Habits that save you",
            blocks: [
                "Importing does not copy your footage into the project. The project links to the files, so if you move or rename the folder afterwards, the clips go missing. Choose a folder and a naming habit first, and keep the files where they are.",
                "Selects are the best takes you choose after watching everything. You cut from a short list instead of everything, which is faster and keeps the edit focused.",
                "Footage takes more room than you expect, and drives fail. Follow the 3-2-1 rule: three copies, on two kinds of storage, with one kept somewhere else. A phone clip that drifts out of sync is often a variable frame rate, so convert it to a steady one before editing.",
                {
                    type: "choice", id: "moved-folder",
                    question: "You move your footage folder after importing it. What usually happens?",
                    choices: [
                        "The project loses the link, and the clips show as missing",
                        "The project follows the folder automatically",
                        "The footage is deleted"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The project stores where the files were, not the files themselves.",
                        "Nothing is deleted. The project just cannot find them."
                    ],
                    explanation: "Importing links to files. Move them, and the link breaks."
                },
                {
                    type: "choice", id: "backup-rule",
                    question: "Which backup follows the 3-2-1 rule?",
                    choices: [
                        "Three copies, two kinds of storage, one kept elsewhere",
                        "One copy on a fast drive",
                        "Two copies on the same computer"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "One copy is one failure from losing everything.",
                        "Both copies can be lost together if the computer is."
                    ],
                    explanation: "Three copies, two kinds of storage, one somewhere else."
                }
            ]
        }
    ],
    recap: [
        "Importing links to your files. Choose a folder and names first, and do not move them afterwards.",
        "Watch everything and pick selects before you cut, so you work from a short list.",
        "Back up with the 3-2-1 rule: three copies, two kinds of storage, one somewhere else."
    ],
    quiz: [
        {
            question: "Does importing copy your footage into the project?",
            choices: ["No, the project links to the files", "Yes, it makes a copy", "It deletes the original"],
            answer: 0,
            explanation: "That is why moving the files breaks the link."
        },
        {
            question: "What are selects?",
            choices: ["The best takes you choose after watching everything", "The first clip you filmed", "A kind of transition"],
            answer: 0,
            explanation: "You cut from a short list instead of everything."
        },
        {
            question: "What does the 3-2-1 rule ask for?",
            choices: ["Three copies, two kinds of storage, one somewhere else", "Three folders, two names, one project", "Three clips, two tracks, one export"],
            answer: 0,
            explanation: "It protects your footage from a single failure."
        },
        {
            question: "A phone clip slowly drifts out of sync. What is the usual cause?",
            choices: ["A variable frame rate", "Too many folders", "A name that is too long"],
            answer: 0,
            explanation: "Convert it to a constant frame rate and check again."
        }
    ]
};
