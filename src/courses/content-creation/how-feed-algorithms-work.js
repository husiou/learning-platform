export const howFeedAlgorithmsWork = {
    slug: "how-feed-algorithms-work",
    title: "How feed algorithms work",
    summary: "What recommendation systems tend to measure, and how to design your first seconds around it.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "What a feed notices",
            blocks: [
                "A feed algorithm is a recommendation system. It predicts which videos a person is likely to enjoy and shows them those. Platforms do not publish exactly how theirs work and they change it, so treat everything here as a pattern, not a rule.",
                "What they generally learn from is how people behave: whether they keep watching, finish, replay, like, share, comment or swipe away. A video that holds people tends to get shown to more of them. That is why the first seconds matter so much, since a swipe in the first second is the clearest signal there is.",
                {
                    type: "choice", id: "feed-signal",
                    question: "Which of these can a feed learn from?",
                    choices: [
                        "The font on your title card",
                        "How long you edited it",
                        "Whether people keep watching"
                    ],
                    answer: 2,
                    feedback: [
                        "Viewers react to the video, not to a font choice on its own.",
                        "Nobody sees how long it took you.",
                        ""
                    ],
                    explanation: "Watching, finishing and swiping away are behaviour a feed can measure."
                },
                "This shapes what creators make: a clear hook, a clear topic and a good pace all help. It can also push many creators toward the same kinds of video, so decide what you want to make, not only what is being shown.",
                {
                    type: "choice", id: "feed-hook",
                    question: "People keep swiping away in your first second. What do you change?",
                    choices: [
                        "Make the video longer",
                        "Make the opening clearer and faster",
                        "Add more music at the end"
                    ],
                    answer: 1,
                    feedback: [
                        "A longer video does not fix a weak start.",
                        "",
                        "People who left in the first second never hear the end."
                    ],
                    explanation: "The first seconds decide whether the rest is seen."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-three-openings", title: "Three openings, one video",
                    brief: "Take a video you have made, or the capstone, and write or edit three different first two seconds for it: one that starts with the result, one that asks a question, and one that starts in the middle of the action. Watch each one cold, as a stranger would, and choose the one you would not swipe past.",
                    rules: [
                        "Same video, three different openings of about two seconds",
                        "One opening shows the end result first",
                        "Watch each with fresh eyes, without sound as well",
                        "Pick one and say why in a single sentence"
                    ],
                    lookFor: ["Is it clear what the video is about by the end of two seconds?", "Can you say why the one you picked beats the others?"],
                    push: "Show the three openings to someone and ask which one they would keep watching.",
                    reflect: {
                        question: "Which opening won?",
                        options: [
                            { label: "The result first", next: "Showing the payoff early gives a reason to stay. Check the rest of the video still delivers what the opening promised." },
                            { label: "The question", next: "A question works if the viewer cares about the answer. Check you answer it, and not too late." },
                            { label: "Starting mid-action", next: "Action pulls people in fast. Check a new viewer can still follow what is happening." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A feed learns from how people behave: keep watching, finish, share, or swipe away.",
        "Platforms keep their methods private and change them, so these are patterns, not rules.",
        "The first seconds decide whether the rest is seen, so design them on purpose."
    ],
    quiz: [
        {
            question: "Your video is good but people swipe away early. What is the most likely fix?",
            choices: ["Make the ending longer", "Make the first seconds clearer and quicker", "Change the thumbnail font"],
            answer: 1,
            explanation: "A swipe in the first second is the clearest signal a feed gets."
        },
        {
            question: "A friend says the algorithm works exactly one way. What is a fair reply?",
            choices: ["Platforms do not publish it and change it, so treat it as a pattern", "That is right, it is fixed", "It only counts likes"],
            answer: 0,
            explanation: "Nobody outside the platform knows the exact rules."
        }
    ]
};
