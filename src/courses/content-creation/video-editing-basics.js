// Basics, unit 1, lesson 1: the moves, then cut a clip yourself, then make something of your own.
// The ideas apply to any editor. Where apps differ (does a plain delete close the gap?), the lesson says so.
export const videoEditingBasics = {
    slug: "video-editing-basics",
    title: "Video editing basics",
    summary: "Cut a clip, then make something of your own: what an edit really is, and the moves that build most of one.",
    minutes: 10,
    format: "task",
    lesson: "/lessons/video-cut.html",
    sections: [
        {
            heading: "The moves",
            blocks: [
                "An edit is a list of instructions, not a new video. The editor remembers which clip, which part of it, and where it goes on the timeline, the strip that runs from earlier on the left to later on the right. Your original file is never changed, which is why you can undo almost anything.",
                "Splitting cuts a clip in two at the playhead. To trim is to drag an end inward so the clip starts later or ends earlier. The footage you trimmed away is still there, and dragging the edge back out brings it back.",
                "Ripple delete removes a clip and closes the gap, so everything after it moves earlier. A plain delete usually leaves a gap, though apps differ, so look at what yours does.",
                {
                    type: "choice", id: "original-file",
                    question: "You cut three seconds out of the middle of a clip. What happened to the original file on your phone?",
                    choices: [
                        "Nothing. Only your project changed",
                        "Three seconds were deleted from it",
                        "It was moved to a new folder"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The editor only reads your file. That is why an undo is always possible.",
                        "The editor does not touch your files while you cut."
                    ],
                    explanation: "Editing is non-destructive: the file stays as it was, and the project holds the instructions."
                },
                {
                    type: "choice", id: "ripple-gap",
                    question: "You want the clips after a mistake to slide earlier and close the hole. Which move?",
                    choices: [
                        "Ripple delete the mistake",
                        "Trim the mistake to zero and leave it",
                        "Split the mistake again"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That leaves a gap, and the clips after it stay where they were.",
                        "Splitting makes more pieces. It does not remove anything."
                    ],
                    explanation: "Ripple delete removes the clip and moves everything after it earlier."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-cut", title: "Cut out the dead air and the flub",
                    goal: "Trim the silence at the start, then cut out the mistake in the middle. Keep both highlights whole.",
                    page: "/lessons/video-cut.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-feeling", title: "Same footage, your feeling",
                    brief: "Film three short clips of anything: a walk, your desk, a meal. Then cut them into one short video that has a feeling you choose, like calm, chaotic, funny or tense. Use any editor you like, including the one on your phone.",
                    rules: [
                        "Use all three clips",
                        "Finish between 10 and 20 seconds long",
                        "Use at least one split and one trim",
                        "No music or effects yet. The cuts alone make the feeling"
                    ],
                    lookFor: ["Would a stranger name the feeling you chose without being told?", "Does every cut change something, such as the angle, the pace or the mood?"],
                    push: "Re-edit the same three clips to feel like the opposite, changing only the order and how long each stays.",
                    reflect: {
                        question: "What changed the feeling the most?",
                        options: [
                            { label: "The order of the clips", next: "Order tells the viewer what to expect. Try putting the clip you like least first and see what it does to the rest." },
                            { label: "How long each clip stayed", next: "Length is rhythm. Short shots feel urgent and long ones feel calm. Try making just one shot much longer than the others." },
                            { label: "Where I cut inside a clip", next: "Where you start and stop decides what the viewer sees. Try starting each clip a beat later than feels natural." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "An edit is a list of instructions. Your original files are never changed, so you can undo and try again.",
        "Split cuts a clip in two, trim hides the ends, and ripple delete removes a clip and closes the gap.",
        "The same footage can feel completely different depending on the order, the length and where you cut."
    ],
    quiz: [
        {
            question: "What is an edit, really?",
            choices: ["A list of instructions the editor follows", "A new copy of your video file", "A folder of clips"],
            answer: 0,
            explanation: "The editor stores instructions and follows them when you play or export."
        },
        {
            question: "What does trimming do to the footage you drag away?",
            choices: ["Hides it, and you can drag it back", "Deletes it from the file for good", "Moves it to a new track"],
            answer: 0,
            explanation: "The trimmed footage is still in the source file."
        },
        {
            question: "What does ripple delete do that a plain delete usually does not?",
            choices: ["Closes the gap the clip leaves", "Deletes the original file", "Splits the clip in two"],
            answer: 0,
            explanation: "Everything after the removed clip slides earlier."
        },
        {
            question: "What does the timeline's left-to-right direction show?",
            choices: ["Time, earlier to later", "How loud the clips are", "How sharp the picture is"],
            answer: 0,
            explanation: "The playhead moves along it as the video plays."
        }
    ]
};
