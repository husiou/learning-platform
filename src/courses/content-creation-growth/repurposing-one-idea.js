// Growth, unit 2, lesson 3 (practice last): repurposing. Getting several pieces from one idea, adapted and not just copied.
export const repurposingOneIdea = {
    slug: "repurposing-one-idea",
    title: "Repurposing one idea",
    summary: "Turn one piece of work into several, a clip, a tall cut, a photo, a post, by adapting it to each place and not just re-posting it.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "One idea, many pieces",
            blocks: [
                "Making something good takes time, and a single video usually contains more than one piece of content. A ten-minute video has a strongest minute, a surprising fact, a before and after, a useful tip. Each can become its own short piece for a different place, and reach people the original never would.",
                "Good repurposing is adapting, not copying. Pull the strongest moment out and give it its own hook, so it works on its own with no context. Reframe it for the shape of the place, and add captions for viewers watching with no sound. End it with a pointer to the full version, so interested people can go deeper. A clip lifted with no hook or explanation rarely works, because the viewer missed the part that made it make sense.",
                {
                    type: "choice", id: "repurpose-how",
                    question: "You cut a strong 40-second moment from a long video. What does it need to work alone?",
                    choices: [
                        "Its own hook and enough context",
                        "Nothing, it works as it is",
                        "The full video's intro first"
                    ],
                    answer: 0,
                    feedback: ["", "Without the setup it may make no sense to someone who missed it.", "That would defeat the point of a short piece."],
                    explanation: "A clip taken out of its video needs its own opening and enough context to stand alone."
                },
                "A few cautions. Keep the quality up, because a lazy clip reflects on you. Do not post the identical file everywhere, because adapting it for each place is what makes it work. And keep your source tidy, with clear timestamps of the strongest moments, so that picking clips later takes minutes and not hours.",
                {
                    type: "choice", id: "repurpose-plan",
                    question: "You know you will cut clips from a long video later. What makes that faster?",
                    choices: [
                        "Marking the strongest moments as you edit",
                        "Watching the whole video again later",
                        "Deleting the rest of the footage"
                    ],
                    answer: 0,
                    feedback: ["", "That is the slow way, and you may miss moments.", "You may need that footage for other pieces."],
                    explanation: "Markers turn a later search into a quick pick."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-repurpose", title: "Three pieces from one video",
                    brief: "Take a video of several minutes. Mark its strongest moments as you watch, then make three short pieces from it for different places, each with its own hook, framing and captions, and a pointer back to the full video.",
                    rules: [
                        "Mark the strongest moments in the source before cutting",
                        "Three pieces, each with its own hook that works without the rest",
                        "Reframe each for where it will be seen, with captions for sound-off viewing",
                        "Each piece points to the full video in some way"
                    ],
                    lookFor: ["Does each piece make sense to someone who has never seen the full video?", "Does each one look made for its place, and not lifted from somewhere else?"],
                    push: "Make a fourth piece that is not a clip, such as a still image, a quote or a checklist taken from the same video.",
                    reflect: {
                        question: "What was hardest about making the pieces?",
                        options: [
                            { label: "Giving each clip a hook", next: "A clip needs its own first second. Try starting on the most surprising frame, and cut anything that only made sense in the longer video." },
                            { label: "Finding the strongest moments", next: "Marking moments while you edit is much faster than searching later. Try dropping a marker whenever you smile, or a point lands." },
                            { label: "Adapting to each place", next: "Each place has its own frame and habits. Keep a short note of each one's shape, so adapting becomes routine." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "One video usually holds several pieces: a strongest moment, a surprising fact, a before and after, a tip.",
        "Repurpose by adapting: give each piece its own hook and enough context, reframe it for the place, add captions, and point to the full version.",
        "Mark the strongest moments while you edit, and keep the quality up."
    ],
    quiz: [
        {
            question: "A clip you cut makes no sense without the rest of the video. What do you do?",
            choices: ["Add a hook and a line of context", "Post it as it is", "Make it longer with random footage"],
            answer: 0,
            explanation: "A clip must stand on its own to a viewer who has seen nothing else."
        },
        {
            question: "You post the identical file to three platforms. Why might it underperform?",
            choices: ["It does not fit each place", "Three platforms is far too many", "Files cannot ever be reused"],
            answer: 0,
            explanation: "Each place has its own frame and viewer habits."
        },
        {
            question: "You want viewers of a short clip to find the full video. What helps?",
            choices: ["A clear pointer to the full version", "Hiding the source", "Posting it with no caption"],
            answer: 0,
            explanation: "A pointer lets interested people go deeper."
        },
        {
            question: "Why keep timestamps of strong moments?",
            choices: ["Picking clips later takes minutes", "It makes the video longer", "Platforms ask for them"],
            answer: 0,
            explanation: "Marking moments as you go saves searching later."
        }
    ]
};
