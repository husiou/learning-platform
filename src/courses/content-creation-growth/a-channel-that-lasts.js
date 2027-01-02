// Growth, unit 5, lesson 2 (practice last): a long-term view, with a simple plan for the next ninety days and habits for staying power.
export const aChannelThatLasts = {
    slug: "a-channel-that-lasts",
    title: "A channel that lasts",
    summary: "Look past single videos to the long game: a steady habit, a plan for the next ninety days, and ways of measuring progress you control.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Play the long game",
            blocks: [
                "Most creators who succeed did not have one great video. They kept making, learning and improving for a long time. Early videos are rarely seen by many, and that is normal. The ones who last treat the first stretch as practice, and keep going long enough for the skills, the audience and the catalogue of videos to build.",
                "Measure progress in things you control. You cannot control views, but you can control how many videos you finish, whether each one applies something you learned, and whether you review it. Celebrate finishing, and compare yourself with your earlier self. Comparing with creators who started years before you, or who were lucky, only discourages you.",
                {
                    type: "choice", id: "long-game",
                    question: "Which is the best measure of progress in your first months?",
                    choices: [
                        "Finished videos and lessons learned",
                        "Views compared with big channels",
                        "Followers gained on each day"
                    ],
                    answer: 0,
                    feedback: ["", "You cannot control that, and the comparison mostly discourages.", "Daily swings are mostly out of your control."],
                    explanation: "Finishing and learning are things you control, and they add up."
                },
                "Plan in small blocks, such as ninety days. Choose one audience and promise, a rhythm you can keep, one thing to test, and one habit, such as a weekly review. At the end, look back, keep what worked, and plan the next block. A plan that fits on a page and that you follow beats a perfect one that you do not.",
                {
                    type: "choice", id: "ninety-days",
                    question: "Why plan in blocks of about ninety days?",
                    choices: [
                        "Long enough to learn, short to adjust",
                        "Platforms require it of you",
                        "It guarantees steady growth"
                    ],
                    answer: 0,
                    feedback: ["", "There is no such rule. It is just a useful size.", "Nothing guarantees growth. A block simply helps you learn."],
                    explanation: "A block gives enough time to see patterns, and a regular moment to change course."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-ninety", title: "Your ninety-day plan",
                    brief: "Write a one-page plan for the next ninety days. Include your audience and promise, your rhythm, one thing to test, one habit, and how you will measure progress in things you control. Schedule the review at the end, and start the first week.",
                    rules: [
                        "Your audience and promise in one sentence each",
                        "A rhythm you can keep in an ordinary week, with a buffer",
                        "One thing to test and one habit, such as a weekly review",
                        "Measures you control, and a review date ninety days away"
                    ],
                    lookFor: ["Does the plan fit on one page and feel doable in a busy week?", "Are your measures things you control, and not just views?"],
                    push: "Put the review date in your calendar now, and tell someone so that you are accountable.",
                    reflect: {
                        question: "What is the riskiest part of your plan?",
                        options: [
                            { label: "Keeping the rhythm", next: "If it looks tight, make it lighter now. A rhythm you keep beats a bigger one you abandon." },
                            { label: "Staying motivated without big numbers", next: "Track finished videos and lessons learned where you can see them. Small visible progress keeps you going." },
                            { label: "Remembering the review", next: "Schedule it as an appointment with yourself. A plan that is never reviewed cannot teach you anything." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Most lasting creators kept making, learning and improving for a long time. The early stretch is practice.",
        "Measure progress in things you control: finished videos, lessons applied, and reviews done. Compare yourself with your earlier self.",
        "Plan in blocks of about ninety days with one promise, a rhythm you can keep, one test and one habit, and then review."
    ],
    quiz: [
        {
            question: "Your first ten videos got few views. What does that mean?",
            choices: ["It is normal early on", "You should quit right now", "You chose entirely the wrong topic"],
            answer: 0,
            explanation: "Skills and audience take time to build."
        },
        {
            question: "You feel discouraged comparing yourself with a big creator. What helps?",
            choices: ["Compare with your own earlier videos", "Compare with more big creators", "Stop looking at anything"],
            answer: 0,
            explanation: "Your own past is a fair comparison."
        },
        {
            question: "Your ninety days are up. What do you do?",
            choices: ["Review it and plan the next block", "Start over again from nothing", "Do nothing about it at all"],
            answer: 0,
            explanation: "The review turns the block into learning."
        },
        {
            question: "Your plan is long and complicated, and you do not follow it. What do you do?",
            choices: ["Shrink it to one page", "Add a lot more detail", "Drop planning for good"],
            answer: 0,
            explanation: "A plan you follow beats a perfect one you do not."
        }
    ]
};
