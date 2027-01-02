// Growth, unit 2, lesson 2 (practice last): a posting rhythm you can keep, and why steady beats bursts.
export const postingRhythmAndConsistency = {
    slug: "posting-rhythm-and-consistency",
    title: "A posting rhythm you can keep",
    summary: "Choose a schedule that you can actually sustain, so your audience knows when to expect you, and your quality does not collapse.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Steady beats bursts",
            blocks: [
                "Consistency matters, but not for the reason people often think. There is no magic number of videos a week. What matters is that viewers can rely on you, and that you are still making videos a year from now. A channel that posts daily for a month and then vanishes teaches its audience not to wait.",
                "So choose a rhythm you can keep on an ordinary week, not your best one. Count the real hours a video takes from idea to export, and compare that with the time you truly have. If a video takes six hours and you have six hours a week, one video a week is the honest answer. Posting less often with good work usually beats posting often with work you are not proud of.",
                {
                    type: "choice", id: "rhythm-choose",
                    question: "A video takes you six hours, and you have about six free hours a week. What rhythm is sustainable?",
                    choices: [
                        "About one video a week",
                        "A new video every day",
                        "Three a week, rushed"
                    ],
                    answer: 0,
                    feedback: ["", "That needs far more time than you have, and it would not last.", "Rushing lowers quality, and burning out ends the channel."],
                    explanation: "Match the schedule to the hours you really have, so you can keep going."
                },
                "Make the rhythm visible. Post at about the same time, and say when the next one is coming. Keep a small buffer of finished videos so a busy or sick week does not break the schedule. And when you must miss one, say so simply and carry on. A short honest note builds more trust than silence.",
                {
                    type: "choice", id: "rhythm-buffer",
                    question: "Why keep a buffer of finished videos?",
                    choices: [
                        "A bad week does not break the schedule",
                        "It lets you post more than planned",
                        "It replaces making new ones"
                    ],
                    answer: 0,
                    feedback: ["", "A buffer is for protecting the schedule, not adding to it.", "New videos are still needed, or the buffer runs out."],
                    explanation: "A buffer absorbs the weeks when life or work gets in the way."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-rhythm", title: "Plan a month you can keep",
                    brief: "Time yourself making one video from idea to export, and write down the real hours. Plan a four-week schedule that fits the time you actually have, with a buffer of one finished video, and a line to post if you miss a week.",
                    rules: [
                        "Time one video from idea to export, and write down the honest hours",
                        "A four-week plan that fits the time you really have, with no overtime",
                        "One finished video held back as a buffer",
                        "A short note you would post if you missed a week"
                    ],
                    lookFor: ["Would this plan still work in a busy week?", "Could you keep it up for a year, and not only a month?"],
                    push: "Follow the plan for four weeks, and write down what you would change.",
                    reflect: {
                        question: "What was the hardest part of planning it?",
                        options: [
                            { label: "Being honest about the time", next: "Most people underestimate editing time. Add a little to your measured hours, and plan around that longer number." },
                            { label: "Choosing a slower rhythm", next: "A slower rhythm you keep beats a fast one you drop. You can speed up later, once it feels easy." },
                            { label: "Building a buffer", next: "A buffer needs one extra video to start with. Make that first, and keep it back until you really need it." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "What matters is that viewers can rely on you, and that you are still posting a year from now, not a magic number of videos.",
        "Choose a rhythm you can keep in an ordinary week, based on the real hours a video takes.",
        "Keep a buffer of finished videos, post at a steady time, and if you miss one, say so simply."
    ],
    quiz: [
        {
            question: "You posted every day for a month and now feel burned out. What is the lesson?",
            choices: ["Pick a rhythm you can keep", "Post twice as much as before", "Stop making videos for good"],
            answer: 0,
            explanation: "A sustainable pace matters more than a burst."
        },
        {
            question: "You will miss this week's video. What do you do?",
            choices: ["Post a short note and carry on", "Stay silent", "Post something rushed"],
            answer: 0,
            explanation: "A short honest note keeps trust."
        },
        {
            question: "You want to know how often to post. Where do you start?",
            choices: ["With the real hours a video takes you", "With what the biggest channels do", "With a round number"],
            answer: 0,
            explanation: "Your own time is the limit, so plan from that."
        },
        {
            question: "Which gives viewers a reason to come back regularly?",
            choices: ["A schedule they can rely on", "Surprise bursts of posting", "Long gaps, then many videos"],
            answer: 0,
            explanation: "Reliability lets viewers form a habit."
        }
    ]
};
