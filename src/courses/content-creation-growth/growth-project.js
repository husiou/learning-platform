// Growth, unit 5, lesson 3 (capstone): one open-ended project that uses the whole Growth course. Structured brief, no right answer.
export const growthProject = {
    slug: "growth-project",
    title: "Growth project: your channel plan and first test",
    summary: "Pull the whole course together: define your audience, package a video, run one fair test, and write the plan for your next ninety days.",
    minutes: 12,
    format: "task",
    sections: [
        {
            heading: "The brief",
            blocks: [
                "The project has four parts, in order. First, write your audience and promise. Second, take one video and package it carefully: a clear title with the right words, and a cover that reads at phone size. Third, run one fair test of a single change, and review the result. Fourth, write your ninety-day plan, with a rhythm you can keep, and one honest policy for anything you are paid or given.",
                "Keep it small and real. Use a video you have already made, or make a short one. The point is not to get big numbers, it is to practise the cycle that growth comes from: decide for whom you are making it, package it honestly, test one thing, learn, and plan the next block.",
                {
                    type: "choice", id: "growth-first",
                    question: "You are about to start the project. What comes first?",
                    choices: [
                        "Write your audience and promise",
                        "Design a cover",
                        "Plan the ninety days"
                    ],
                    answer: 0,
                    feedback: ["", "A cover needs to know who it is for.", "The plan comes last, after you have learned from the test."],
                    explanation: "Everything else depends on knowing who it is for and what you promise."
                },
                {
                    type: "choice", id: "growth-test",
                    question: "You test two covers, and one did better. What do you do next?",
                    choices: [
                        "Write it in your log, and test it again",
                        "Declare it proven for ever",
                        "Change everything else too"
                    ],
                    answer: 0,
                    feedback: ["", "One result is a hint, not proof.", "Changing more at once makes it harder to learn."],
                    explanation: "Log it, and see whether it repeats before you rely on it."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-growth-project", title: "Your channel plan and first test",
                    brief: "Write your audience and promise, package one video with a title and cover, run one fair test of a single change, and review it. Then write a one-page ninety-day plan with a rhythm you can keep and an honest disclosure policy.",
                    rules: [
                        "One sentence for the audience and one for the promise",
                        "A clear, honest title and a cover that reads at phone size",
                        "One fair test of a single change, with your expectation written first, and a short review",
                        "A one-page ninety-day plan with a sustainable rhythm and a disclosure policy"
                    ],
                    lookFor: ["Could a stranger tell who the video is for from the title and cover alone?", "Is your plan one you could keep in an ordinary busy week?"],
                    push: "Share your plan with one person, and ask them what they would expect to see in your next three videos.",
                    reflect: {
                        question: "Which part of the course mattered most here?",
                        options: [
                            { label: "Knowing who it is for", next: "A clear audience guides every other choice. Revisit it after each ninety-day block, and sharpen it." },
                            { label: "Packaging and testing", next: "Small honest tests add up. Keep your log going, and try one new test every video." },
                            { label: "The plan and the habits", next: "A plan you follow is the engine of growth. Put the review date in your calendar, and keep it." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Growth comes from a cycle: decide who it is for, package honestly, test one thing, learn, and plan the next block.",
        "Keep tests fair and small, and look for patterns before you trust a result.",
        "A sustainable rhythm, honest disclosure and a regular review are what let a channel last."
    ],
    quiz: [
        {
            question: "Your channel plan has grown into ten pages. What do you do?",
            choices: ["Shrink it to one page", "Add a lot more sections", "Stop planning for good"],
            answer: 0,
            explanation: "A short plan you follow beats a long one you do not."
        },
        {
            question: "A video did badly, and you are not sure why. What is the best next step?",
            choices: ["Review the four parts of it", "Delete your whole channel", "Post it again unchanged today"],
            answer: 0,
            explanation: "The four-part review points at the weakest part."
        },
        {
            question: "A brand offers you a free product to review. What do you do?",
            choices: ["Say clearly that you were given it", "Say nothing", "Mention it in the small print"],
            answer: 0,
            explanation: "Viewers should know about anything that might influence you."
        },
        {
            question: "You have a few weeks of steady posting behind you. What should you look at?",
            choices: ["Your own progress against your earlier self", "Only a famous creator's numbers", "Nothing, until a year has passed"],
            answer: 0,
            explanation: "Your own earlier results are the fairest comparison."
        }
    ]
};
