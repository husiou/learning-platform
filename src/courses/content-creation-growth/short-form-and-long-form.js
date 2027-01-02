// Growth, unit 2, lesson 1 (practice last): how platforms and formats differ, and why to fit each.
export const shortFormAndLongForm = {
    slug: "short-form-and-long-form",
    title: "Short-form, long-form and feeds",
    summary: "Why the same idea needs a different shape on a swipe feed and on a search-led video site, and how to choose where to start.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Where people are and what they want",
            blocks: [
                "Platforms are not interchangeable. On a swipe feed, a viewer did not come looking for you. The app puts videos in front of them, and each one has a moment to earn their attention. On a video site with search, many viewers arrive with a question, and they will sit through more if you answer it. Different intent means a different shape.",
                "Short-form feeds reward videos that hold attention from the first second, that are easy to watch with sound off, and that fit a tall frame. They are good for reaching new people quickly. Longer videos and search-led sites reward depth, clear answers and trust. They are good for building a relationship, because a viewer who watches ten minutes knows you far better than one who swiped past a clip.",
                {
                    type: "choice", id: "platform-intent",
                    question: "Someone searches for \"how to fix a flat bike tyre\" and wants an answer. Which suits them?",
                    choices: [
                        "A clear video that answers the question",
                        "A ten-second clip with no explanation",
                        "A trailer for a future video"
                    ],
                    answer: 0,
                    feedback: ["", "They came with a question, so a clip that explains nothing does not help.", "A trailer does not answer what they asked."],
                    explanation: "A searcher wants an answer, so depth and clarity serve them best."
                },
                "Posting the same file everywhere without thought usually works badly. A tall video squeezed into a wide frame has black bars. A long intro that suits one place loses a swipe feed in two seconds. Adapt the opening, the length, the framing and the text for where it will be seen. Start where your audience already is, and learn that place well before adding another.",
                {
                    type: "choice", id: "cross-post",
                    question: "You post the same file to every platform without changes. What is the likely result?",
                    choices: [
                        "It fits some places badly",
                        "It works equally well everywhere",
                        "It saves no time at all"
                    ],
                    answer: 0,
                    feedback: ["", "Each platform has its own shape and viewer habits, so one file rarely suits all.", "It does save time, but the result often suffers."],
                    explanation: "Different frames and viewer habits mean each place needs its own fit."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-two-shapes", title: "One idea, two shapes",
                    brief: "Take one idea and make it twice: a short tall version that hooks fast for a swipe feed, and a longer wide version that answers the question in depth for a search-led site. Compare how the opening, pace and text differ.",
                    rules: [
                        "One idea, made as a short tall version and a longer wide version",
                        "The short version hooks in the first second and works with sound off",
                        "The longer version answers the question clearly and gives a reason to stay",
                        "Note three things you changed between the two, beyond the length"
                    ],
                    lookFor: ["Does the short version work without sound and without context?", "Does the longer version reward someone who came with a question?"],
                    push: "Write down which audience each version is for, and what you would want a viewer to do after watching it.",
                    reflect: {
                        question: "What changed the most between the two?",
                        options: [
                            { label: "The opening", next: "A feed needs the hook at once, and a searcher tolerates a calmer start. Match the opening to how the viewer arrived." },
                            { label: "The pace", next: "Short-form runs faster because each moment has to earn the next. A longer video can slow down where depth helps." },
                            { label: "The text and framing", next: "Tall and wide frames have different safe areas. Rebuild the text for each, and do not simply crop." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "On a swipe feed, viewers did not come looking for you, so each video must earn attention fast. On search-led sites, people come with a question and stay for depth.",
        "Short-form is good for reaching new people quickly. Long-form builds trust and a stronger relationship.",
        "Adapt the opening, length, framing and text for each place, and learn one platform well before adding another."
    ],
    quiz: [
        {
            question: "A viewer on a swipe feed has never heard of you. What does your video need first?",
            choices: ["A hook that earns the next few seconds", "A long introduction", "A full explanation of who you are"],
            answer: 0,
            explanation: "Nobody searched for you, so the opening has to earn their attention."
        },
        {
            question: "You are building trust with people who already like your work. What format helps?",
            choices: ["Longer videos that go deeper", "Only very short clips", "Re-posting old clips"],
            answer: 0,
            explanation: "A longer watch shows your depth and builds a relationship."
        },
        {
            question: "You have a great wide video and want a tall version. What do you do?",
            choices: ["Reframe it and redo the text", "Crop the middle and post it as is", "Post it with black bars on top"],
            answer: 0,
            explanation: "A crop can cut off the subject and text, so reframe for the shape."
        },
        {
            question: "Where should you put your effort first?",
            choices: ["Where your audience already is", "Every platform all at once", "Whichever platform is newest"],
            answer: 0,
            explanation: "Learn one place well before you spread out."
        }
    ]
};
