// Basics, unit 8, lesson 2 (practice last): the pre-posting audit as yes/no questions on the exported file. No numbers to calculate.
export const finalChecklist = {
    slug: "final-checklist",
    title: "The final checklist",
    summary: "A short audit to run before you post: sound that does not clip, text clear of the app buttons, music you may use, and one watch as a viewer.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Why a checklist",
            blocks: [
                "After hours of editing you stop seeing your own work. A typo in a caption, a peak that clips, a title under an app button, or a file the platform rejects all slip through. A checklist turns \"look it over\" into specific yes-or-no questions, so you actually check.",
                "Check the sound: does any part crackle or distort, and does the voice clearly sit above the music? Check the picture and text: is every caption inside the safe area, spelled right, with names and jargon correct, since auto-captions often get those wrong? Check the file: is it in a format and size the platform accepts? Check rights: do you have permission for every piece of music, sound effect and clip, and do you know what credit the licence needs?",
                {
                    type: "choice", id: "check-file",
                    question: "Which file should you check before posting?",
                    choices: [
                        "The project file",
                        "The raw footage",
                        "The exported file, not the timeline"
                    ],
                    answer: 2,
                    feedback: [
                        "The project is not what viewers get.",
                        "Raw footage is not your finished video.",
                        ""
                    ],
                    explanation: "Problems can appear only in the export, so check what viewers will actually see."
                },
                "Finish with one watch of the exported file on a phone, from start to end. Try it once with the sound on and once muted, since many people watch muted. In the first seconds, ask whether it is clear what the video is about. At the end, ask whether it stops cleanly.",
                {
                    type: "choice", id: "check-muted",
                    question: "Why watch once with the sound off?",
                    choices: [
                        "It tests the music",
                        "Many viewers watch muted",
                        "It makes the file smaller"
                    ],
                    answer: 1,
                    feedback: [
                        "Muting hides the music, so it tests nothing about it.",
                        "",
                        "Playback does not change the file."
                    ],
                    explanation: "If it only works with sound, you will lose muted viewers."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-audit", title: "Audit a video you made",
                    brief: "Take any video you have exported. Run the checklist on the exported file on a phone: sound, text and captions, file, rights, then one watch with sound and one muted. Write down everything that fails, fix it, and export again.",
                    rules: [
                        "Check the exported file, not the timeline",
                        "Watch it on a phone, once with sound and once muted",
                        "Write down at least one thing to fix, and fix it",
                        "Export again and check that the fix worked"
                    ],
                    lookFor: ["Did the checklist find something real?", "Did the fix work in the new export?"],
                    push: "Hand it to someone and ask only: what is this about? If they hesitate, rework the first two seconds.",
                    reflect: {
                        question: "What did the checklist catch?",
                        options: [
                            { label: "A caption or spelling mistake", next: "Auto-captions often miss names and jargon. Read every caption once, out loud, before you post." },
                            { label: "Sound that was off", next: "Listen on a phone speaker as well as headphones, and check the voice is clear over the music." },
                            { label: "Nothing, it was clean", next: "Try it on a video you made earlier in the course, and see whether the same checks still pass." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A checklist turns \"look it over\" into yes-or-no questions: sound, text, file, rights.",
        "Check the exported file, on a phone, rather than the timeline.",
        "Watch once with sound and once muted, and ask what the video is about in the first seconds."
    ],
    quiz: [
        {
            question: "You have watched your video many times. Why use a checklist?",
            choices: ["It makes the video shorter", "You stop seeing your own mistakes", "Platforms require one"],
            answer: 1,
            explanation: "Specific questions catch what a casual look misses."
        },
        {
            question: "You used a song. What do you check before posting?",
            choices: ["Permission and the credit needed", "That it is loud", "That it is long"],
            answer: 0,
            explanation: "A platform can mute or remove a video with music you cannot use."
        },
        {
            question: "A friend watches your first two seconds. What should they know?",
            choices: ["Who made it", "How long it is", "What the video is about"],
            answer: 2,
            explanation: "Viewers decide within moments whether to keep watching."
        }
    ]
};
