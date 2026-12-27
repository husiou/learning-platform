// Basics, unit 8, lesson 4 (capstone): one open-ended project that uses the whole course. Structured brief and rules, no right answer, no arithmetic.
export const basicsProject = {
    slug: "basics-project",
    title: "Basics project: your 30-second video",
    summary: "Put the whole course to work: make a short vertical video about something you know, then check it against the final checklist.",
    minutes: 12,
    format: "task",
    sections: [
        {
            heading: "The brief",
            blocks: [
                "The project is a short vertical video, around 30 seconds, about something you know: a skill, a place, or how to do a small task. It uses a 9:16 frame, cuts that land on the beat of some music you may use, a voiceover, captions, and an export you could post. There is no right answer. The point is to practise the whole chain once, start to finish, and finish it.",
                "Work in this order, which follows the course. Set up the vertical project and import and label your footage. Cut to the beat, with a hook at the start. Add captions inside the safe area. Apply one look and balance the shots. Record the voiceover and mix the sound with the music ducked under it. Export a short test and then the final file. Then run the final checklist on the exported file, on a phone, with sound on and off.",
                {
                    type: "choice", id: "capstone-first",
                    question: "You are about to start. What comes first?",
                    choices: [
                        "Add the music",
                        "Export the final file",
                        "Set up the vertical project and label your footage"
                    ],
                    answer: 2,
                    feedback: [
                        "Music goes in after the picture is shaped.",
                        "Export comes last, after the checklist.",
                        ""
                    ],
                    explanation: "Set the frame and organise footage first, so every later step is easier."
                },
                {
                    type: "choice", id: "capstone-finish",
                    question: "You export the final video. What comes next?",
                    choices: [
                        "Post it straight away",
                        "Run the checklist on the exported file",
                        "Delete the project"
                    ],
                    answer: 1,
                    feedback: [
                        "Check first. A caption typo is much easier to fix now.",
                        "",
                        "Keep it, in case the checklist finds something to fix."
                    ],
                    explanation: "Check the file viewers will actually see, fix anything, and export again."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-capstone", title: "Your 30-second video",
                    brief: "Make a vertical video of about 30 seconds about something you know well. Use the whole course: a hook in the first two seconds, cuts that land on the music, captions inside the safe area, one consistent look, a clear voiceover with the music ducked under it, and a clean export. Then run the final checklist on it.",
                    rules: [
                        "About 30 seconds, vertical 9:16",
                        "Cuts that land on the beat, and a hook in the first two seconds",
                        "Captions inside the safe area, read once for mistakes",
                        "A clear voiceover with ducked music you are allowed to use, in one consistent look",
                        "Run the final checklist on the exported file, on a phone"
                    ],
                    lookFor: ["Would a stranger know what it is about within two seconds?", "Did you run every checklist item on the exported file?"],
                    push: "Show it to one person without explaining it, and ask what they thought it was about.",
                    reflect: {
                        question: "Which part of the course mattered most for this video?",
                        options: [
                            { label: "Pacing and cutting on the beat", next: "Pace is most of the feel. Try the same video with slower cuts and see what changes." },
                            { label: "Sound and the voiceover", next: "Clear sound keeps viewers. Listen once on a phone speaker, and fix anything you cannot follow." },
                            { label: "Captions and text", next: "Many people watch muted, so text carries the video. Check every caption once more on a phone." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Work through the course in order: set up, cut, caption, look, sound, export.",
        "Run the final checklist on the exported file, on a phone, with sound on and off.",
        "There is no right answer. Finishing the chain once is the point."
    ],
    quiz: [
        {
            question: "You finished exporting. What do you check it against?",
            choices: ["Your first draft", "The final checklist", "Another creator's video"],
            answer: 1,
            explanation: "Check the exported file, on a phone, with sound on and off."
        },
        {
            question: "You plan the first two seconds. What should they do?",
            choices: ["Hook the viewer, show the topic", "Show the credits", "Stay black"],
            answer: 0,
            explanation: "Viewers decide quickly whether to keep watching."
        },
        {
            question: "You place captions. Where do they go?",
            choices: ["Under the app buttons", "Anywhere", "Inside the safe area"],
            answer: 2,
            explanation: "Keep them clear of the app's interface."
        }
    ]
};
