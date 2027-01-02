// Growth, unit 1, lesson 2 (practice last): finding ideas from what the audience already wants, and building a repeatable series.
export const findingIdeasWorthMaking = {
    slug: "finding-ideas-worth-making",
    title: "Finding ideas worth making",
    summary: "Get ideas from what your audience already asks and searches for, and turn the best into a series so each video is easier than the last.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Start from what people want",
            blocks: [
                "Running out of ideas is usually a sign you are looking in the wrong place. The best ideas come from people who are already interested. Read the comments on your own videos and on similar ones, and note what people ask, what confuses them and what they complain about. Look at what the search box suggests when you type the start of a topic. Each of those is a question someone wants answered.",
                "Look at what already works, and learn from it without copying it. When a video in your niche does very well, ask why. Was it the topic, the angle, the opening, or the title? Then make your own take, with your own experience and your own example. Copying someone's video is not an idea, and it rarely works as well as the original.",
                {
                    type: "choice", id: "idea-source",
                    question: "Where is a good place to find ideas your audience wants?",
                    choices: [
                        "Questions in comments and search suggestions",
                        "Whatever you feel like that day",
                        "Copying a popular video exactly"
                    ],
                    answer: 0,
                    feedback: ["", "Your taste matters, but it does not tell you what people are asking for.", "A copy adds nothing, and it rarely does as well."],
                    explanation: "Questions people already ask show you demand."
                },
                "Once you find an idea that works, make it a series. A series is a repeatable format: the same structure and the same kind of subject with something new in it. It is easier to make because the format is decided. It is easier to follow because viewers know what they get. And each episode gives you data on what works, so the next one improves.",
                {
                    type: "choice", id: "series-why",
                    question: "A format you made did well. What is the best next step?",
                    choices: [
                        "Make more in the same format",
                        "Never make it again",
                        "Change everything about it"
                    ],
                    answer: 0,
                    feedback: ["", "Dropping what works wastes what you learned.", "Changing everything throws away what made it work."],
                    explanation: "A repeatable format is faster to make and easier for viewers to return to."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-ideas", title: "Ten ideas, one series",
                    brief: "Collect ten video ideas for your audience using only real questions: comments, search suggestions and things people ask you. Pick the best three, and turn the strongest into a series with a repeating format. Make the first episode.",
                    rules: [
                        "Ten ideas, each taken from a real question or a real search suggestion",
                        "Note where each idea came from",
                        "Pick the best three and say why",
                        "Turn one into a series with a repeating format, and make episode one"
                    ],
                    lookFor: ["Could each idea be answered in a single video?", "Could you make the second episode of your series quickly, because the format is set?"],
                    push: "Write the titles of the next five episodes of your series, so you know where it is going.",
                    reflect: {
                        question: "Where did your best ideas come from?",
                        options: [
                            { label: "Comments and questions", next: "Real questions are the best source, because the demand is already shown. Keep a running list, and add to it every time someone asks something." },
                            { label: "Search suggestions", next: "Search suggestions show what many people type. Try typing your topic followed by each letter of the alphabet, and see what appears." },
                            { label: "My own experience", next: "Your experience gives an idea a fresh angle. Combine it with a real question, so your angle answers something people want." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Find ideas in real questions: comments, search suggestions and what people ask you.",
        "Learn from what works in your niche, but make your own take with your own example and experience.",
        "Turn an idea that works into a series with a repeating format. It is faster to make and easier to follow."
    ],
    quiz: [
        {
            question: "You have no ideas for your next video. What is a good first step?",
            choices: ["Read comments for questions", "Wait for inspiration to strike", "Copy a big channel closely"],
            answer: 0,
            explanation: "Real questions show what people already want."
        },
        {
            question: "A competitor's video did very well. What do you do?",
            choices: ["Work out why, and make your own take", "Copy it frame by frame", "Ignore it"],
            answer: 0,
            explanation: "Learn the reason it worked, and add your own angle."
        },
        {
            question: "You want a steady supply of ideas. What helps?",
            choices: ["A running list of questions", "Relying on your memory alone", "Asking a few friends once"],
            answer: 0,
            explanation: "A list that grows as questions come up means you never start from blank."
        },
        {
            question: "Why make a series instead of separate videos?",
            choices: ["The format is set and familiar", "It is always much shorter to make", "Platforms require you to do it"],
            answer: 0,
            explanation: "A repeatable format is faster to make and easier for viewers to return to."
        }
    ]
};
