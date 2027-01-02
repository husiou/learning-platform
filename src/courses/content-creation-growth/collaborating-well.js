// Growth, unit 4, lesson 2 (practice last): collaborating with other creators, fairly and with a clear benefit for both.
export const collaboratingWell = {
    slug: "collaborating-well",
    title: "Collaborating well",
    summary: "Make something with another creator so that both audiences gain, and agree the details before you start.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Both sides gain",
            blocks: [
                "A collaboration puts your work in front of another creator's audience, and theirs in front of yours. Done well, both audiences get something they could not get alone, and both creators grow. Done badly, it is a favour in one direction, or a video neither audience cares about.",
                "Choose partners whose audience overlaps with yours but is not the same, and whose work you respect. Someone much bigger will rarely say yes to an unknown channel, so start with creators at about your own size, and be specific about what is in it for them. Offer an idea, not just a request: \"I would like to swap a tip video each. Here is my idea, and here is what your audience gets.\"",
                {
                    type: "choice", id: "collab-ask",
                    question: "Which message to a possible partner is more likely to get a yes?",
                    choices: [
                        "A specific idea with a benefit for both",
                        "Please feature me",
                        "Can you share my channel"
                    ],
                    answer: 0,
                    feedback: ["", "It asks for a favour and offers nothing.", "It asks for a favour and gives no reason."],
                    explanation: "A clear idea that helps both sides is easy to say yes to."
                },
                "Agree the details before you film: who does what, who publishes where, when, what each may edit, how each is credited, and what happens if someone drops out. Write it down, even informally. Most collaborations that go wrong fail on unspoken expectations, not on bad intentions. Credit people clearly, and keep your word on dates.",
                {
                    type: "choice", id: "collab-details",
                    question: "Why agree who does what and when before you film?",
                    choices: [
                        "Unspoken hopes cause most problems",
                        "It makes the video much longer",
                        "It is a strict platform rule"
                    ],
                    answer: 0,
                    feedback: ["", "Agreeing details does not change the video's length.", "Platforms do not require it. It is a good habit."],
                    explanation: "A short written agreement prevents arguments later."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-collab", title: "Plan a collaboration",
                    brief: "Find a creator of about your size whose audience overlaps with yours. Write a short, specific proposal, and a short agreement covering roles, dates, publishing and credit. If they say yes, make the piece. If not, make it with a friend as practice.",
                    rules: [
                        "Choose someone of about your size, whose work you respect",
                        "A proposal with one idea and a clear benefit for both audiences",
                        "A short written agreement: roles, dates, where each publishes, credit",
                        "Make the piece, credit each other clearly, and keep to the dates"
                    ],
                    lookFor: ["Does the proposal say what their audience gets?", "Could either of you point to the agreement if something went wrong?"],
                    push: "After it is published, swap what each of you learned about the other's audience.",
                    reflect: {
                        question: "What was the hardest part?",
                        options: [
                            { label: "Finding the right partner", next: "Look at who your viewers also watch. Those creators already share your audience, so the fit is natural." },
                            { label: "Making an offer that helps them", next: "Think about what they would want for their own audience. Start from that, and not from what you need." },
                            { label: "Agreeing the details", next: "Write the details as a short list. It feels formal, but it keeps the friendship and the project safe." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A collaboration should give both audiences something new, and both creators something in return.",
        "Choose partners of about your size with an overlapping audience, and offer a specific idea with a clear benefit for them.",
        "Agree roles, dates, publishing and credit in writing before you start, and keep your word."
    ],
    quiz: [
        {
            question: "A much larger creator ignores your request. What is a sensible next step?",
            choices: ["Approach creators closer to your size", "Ask them again every day", "Give up on collaborating"],
            answer: 0,
            explanation: "Partners of a similar size are more likely to gain from working with you."
        },
        {
            question: "Your partner posts their version a week later than agreed. What would have helped?",
            choices: ["Agreeing the dates in writing", "A better camera", "A shorter video"],
            answer: 0,
            explanation: "Written dates make expectations clear."
        },
        {
            question: "Your collaboration video uses clips from your partner. What do you do?",
            choices: ["Credit them clearly", "Say nothing", "Crop out their name"],
            answer: 0,
            explanation: "Clear credit is fair, and it builds trust."
        },
        {
            question: "What makes a collaboration worth doing?",
            choices: ["Both audiences get something new", "It is one you are paid for", "It has the most views"],
            answer: 0,
            explanation: "Shared value for both audiences is what makes it work."
        }
    ]
};
