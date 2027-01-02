// Advanced, unit 1, lesson 3 (practice last): keeping people watching. Pattern interrupts, open loops, and reading a retention graph.
export const retentionAndPatternInterrupts = {
    slug: "retention-and-pattern-interrupts",
    title: "Keeping people watching",
    summary: "Small changes that reset attention, a promise that pulls people to the end, and how to read where viewers leave.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Reset attention, then reward it",
            blocks: [
                "Attention fades when nothing changes. A pattern interrupt is any change that gives the viewer a fresh reason to look: a new angle, a closer shot, a cut to b-roll, a caption appearing, a sound effect, a change of music. You do not need one every second. You need one whenever the video has been doing the same thing for a while.",
                "An open loop is a question or promise you set up early and answer later: \"By the end I will show you the mistake almost everyone makes.\" The viewer stays to close the loop. It only works if you really do close it, and not too late. Piling loops on top of each other without answering them feels like stalling.",
                {
                    type: "choice", id: "interrupt-when",
                    question: "A talking shot has run for a long time with no change. What helps?",
                    choices: [
                        "Cut to a closer shot or b-roll",
                        "Make the shot a little darker",
                        "Add a longer intro first"
                    ],
                    answer: 0,
                    feedback: ["", "Dimming it does not give a fresh reason to look.", "A longer intro makes the problem worse."],
                    explanation: "A change, such as a new angle or b-roll, resets attention."
                },
                "Every platform shows creators where viewers leave, usually as a line that falls over the length of the video. A steep drop near the start means the hook did not hold. A dip in the middle means something dragged. A bump up means people rewatched a part, which is worth noticing too. You cannot see this before you publish, but you can learn from each video you post.",
                {
                    type: "choice", id: "retention-dip",
                    question: "Your retention graph falls sharply in the first few seconds. What is the likely cause?",
                    choices: [
                        "The ending ran too long",
                        "The opening gave no reason to stay",
                        "The video had too much colour"
                    ],
                    answer: 1,
                    feedback: ["The ending is where few people still are. The problem is earlier.", "", "Colour is not what makes viewers leave at the start."],
                    explanation: "A steep early drop means the hook did not hold, so work on the opening."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-keep-watching", title: "Add changes and a promise",
                    brief: "Take a video of about a minute where one person talks, or one thing happens for a long stretch. Re-edit it so that something changes every time the video would otherwise start to drag, and add one open loop that you close before the end.",
                    rules: [
                        "Start from a video with at least one long stretch where nothing changes",
                        "Add a change wherever the video drags: a new angle, a closer shot, b-roll or text",
                        "Add one open loop early, and close it before the end",
                        "Do not add a change where the video is already moving"
                    ],
                    lookFor: ["Does any stretch still feel like it drags when you watch it with fresh eyes?", "Did you close the open loop, and was it worth waiting for?"],
                    push: "Make a version with twice as many changes, then decide which feels better, and whether more is too much.",
                    reflect: {
                        question: "How did the extra changes feel?",
                        options: [
                            { label: "Livelier and easier to watch", next: "Changes help when they match what is being said. Try matching each change to a new point, so the picture supports the words." },
                            { label: "Busy and a bit much", next: "Too many changes can be tiring. Keep them for where the video drags, and let strong moments run without interruption." },
                            { label: "Fine when they matched the words", next: "That is the goal. A change works best when it is motivated by something: a new point, a joke, a result." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A pattern interrupt, such as a new angle, b-roll, text or a sound, gives a fresh reason to look when nothing has changed for a while.",
        "An open loop is a promise made early and kept later. It only works if you really close it.",
        "A retention graph shows where viewers leave. A steep early drop points at the hook, and a dip in the middle points at something that dragged."
    ],
    quiz: [
        {
            question: "Your retention graph dips in the middle of the video. What do you look at?",
            choices: ["The thumbnail image", "The shot at that moment", "The title of the video"],
            answer: 1,
            explanation: "A dip shows where people left, so check what was happening there."
        },
        {
            question: "You promise an answer at the start, then never give it. What happens?",
            choices: ["Viewers are more patient", "It works as a normal hook", "Viewers feel tricked and stay less"],
            answer: 2,
            explanation: "An open loop must be closed, or it feels like bait."
        },
        {
            question: "A video already moves quickly and has a change every second. Where would you add more?",
            choices: ["Nowhere, it does not need more", "Everywhere, as fast as possible", "On the strongest moment"],
            answer: 0,
            explanation: "Changes are for where attention would fade, not for a video that is already moving."
        },
        {
            question: "A tutorial's middle section has one long talking shot. What is a good fix?",
            choices: ["Cut to the screen at each new point", "Make the whole section slower", "Remove the captions"],
            answer: 0,
            explanation: "Cutting to what is being talked about resets attention and helps understanding."
        }
    ]
};
