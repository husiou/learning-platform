// Growth, unit 4, lesson 3 (practice last): honesty with an audience, including disclosing sponsorship and gifts. General guidance, and the rules depend on place.
export const trustAndDisclosure = {
    slug: "trust-and-disclosure",
    title: "Trust and disclosure",
    summary: "Be honest with your audience about anything you were paid or given, and learn why that protects both them and you.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Tell people what they need to know",
            blocks: [
                "Trust is the most valuable thing a channel has, and the slowest to build. People follow you because they believe what you say. If you recommend something because you were paid, or because it was a free gift, and hide that, you are misleading them, and it damages the trust your whole channel depends on.",
                "Be open about it. If a company paid you, gave you a product, gave you a discount, or you earn money when someone buys through your link, tell your viewers clearly. Say it in the video itself, early enough to be seen, and in words people understand, and also use the platform's own label for paid promotion if it has one. A tiny note hidden among other text is not enough.",
                {
                    type: "choice", id: "disclose-gift",
                    question: "A company sends you a free product and you review it. What should you do?",
                    choices: [
                        "Say clearly that you were given it",
                        "Say nothing, because it was a gift",
                        "Only mention it in the small print"
                    ],
                    answer: 0,
                    feedback: ["", "A gift can still influence your opinion, and viewers should know.", "Hidden notes do not count as being open."],
                    explanation: "Viewers are entitled to know about anything that might influence what you say."
                },
                "Many places have rules about this, and they differ by country and platform, and can change. Advertising regulators in several countries expect clear disclosure. Check the current guidance where you live and the rules of the platform you use, and ask if unsure. This course gives general ideas, not legal advice. The safe habit is simple: if in doubt, say it.",
                "Honesty goes beyond sponsors. Do not fake results, invent reviews, or pretend to have tried something you have not. If you make a mistake, correct it openly. Viewers forgive an honest mistake far more readily than a cover-up.",
                {
                    type: "choice", id: "correct-mistake",
                    question: "You realise a fact in your video was wrong. What is best?",
                    choices: [
                        "Correct it openly",
                        "Hope nobody notices",
                        "Delete comments that mention it"
                    ],
                    answer: 0,
                    feedback: ["", "Someone usually does, and it looks worse later.", "Removing them hides it, and it harms trust more."],
                    explanation: "An open correction builds trust."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-disclosure", title: "Write your honesty policy",
                    brief: "Write a short honesty policy for your channel: what you will always disclose, how you will word it, where it will appear, and how you will correct mistakes. Then make a short video that uses it, such as a review of something you were given, with the disclosure built in.",
                    rules: [
                        "A list of what you will always disclose: payment, gifts, discounts, affiliate links",
                        "The exact words you will use, in plain language",
                        "Where it appears: spoken early, shown on screen, and in the description",
                        "A line on how you will correct a mistake"
                    ],
                    lookFor: ["Would a viewer understand the disclosure the first time they hear it?", "Is it placed where most viewers will notice it?"],
                    push: "Check the current rules for your country and platform, and note anything that is different from your policy.",
                    reflect: {
                        question: "How did it feel to write it?",
                        options: [
                            { label: "Straightforward", next: "Good. Keep the wording ready to reuse, so that disclosing is never a chore you skip." },
                            { label: "Awkward to say out loud", next: "That is common at first. A simple, calm line said early sounds fine, and viewers appreciate it." },
                            { label: "I was unsure what counts", next: "When in doubt, disclose. Check your platform's guidance and your country's rules, and ask if needed." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Trust is a channel's most valuable asset. Be open about anything that might influence what you say: payment, gifts, discounts and affiliate links.",
        "Disclose clearly and early, in plain words, and use the platform's label if there is one. Rules differ by place and change, so check current guidance.",
        "Be honest beyond sponsors: do not fake results, and correct mistakes openly."
    ],
    quiz: [
        {
            question: "You earn a commission if viewers buy through your link. What do you tell them?",
            choices: ["That you earn from purchases through it", "Nothing at all", "Only that it is a good deal"],
            answer: 0,
            explanation: "Viewers should know about a financial interest."
        },
        {
            question: "You are unsure whether something needs disclosing. What is the safe habit?",
            choices: ["Say it anyway", "Leave it out", "Hide it in the description"],
            answer: 0,
            explanation: "If in doubt, say it. It costs little."
        },
        {
            question: "Where should a disclosure appear?",
            choices: ["Early, where it is noticed", "Only at the very end of it", "In tiny text below it"],
            answer: 0,
            explanation: "It has to be noticed, not buried."
        },
        {
            question: "Where do you check the rules that apply to you?",
            choices: ["Current guidance for your place", "A friend's memory of the rules", "A video you watched last year"],
            answer: 0,
            explanation: "Rules differ by place and change, so use current sources."
        }
    ]
};
