// Growth, unit 5, lesson 1 (practice last): the main ways creators earn, in concept only, with no income numbers.
export const waysAChannelCanEarn = {
    slug: "ways-a-channel-can-earn",
    title: "Ways a channel can earn",
    summary: "The main ways creators earn, what each one asks of you, and how to choose ones that fit your audience and keep their trust.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Different paths, different trade-offs",
            blocks: [
                "Money is not the only reason to create, but earning something can let you do more of it. There are a handful of common routes, and each asks something different of you. None is guaranteed, and many channels earn little for a long time, so treat income as a possible result of a good audience and not the starting goal.",
                "Platform programmes may share advertising income once you meet their conditions, which change, so check the current ones. Sponsorships pay you to feature a brand, and need disclosure and an audience that matches the sponsor. Affiliate links earn a commission when viewers buy, and also need disclosure. Selling your own things, such as a course, a template pack or a service, lets you earn from a smaller audience, because you keep more of each sale. Memberships or tips let your most loyal viewers support you directly.",
                {
                    type: "choice", id: "earn-fit",
                    question: "You have a small but very loyal audience that trusts your editing advice. Which route suits best?",
                    choices: [
                        "Selling your own template pack or lessons",
                        "Waiting for advertising income alone",
                        "Promoting anything that pays"
                    ],
                    answer: 0,
                    feedback: ["", "That usually needs a large audience to matter.", "Promoting things you do not believe in costs the trust that makes a small audience valuable."],
                    explanation: "A loyal audience will pay for something that helps them, so your own product fits."
                },
                "Choose routes that fit your audience, and that you would be happy to explain openly. Protect trust first: promote only what you would recommend without payment, and disclose every time. Be realistic about the time too, because selling and sponsorship are extra work on top of making videos. Start with one route, learn it, and add others later.",
                {
                    type: "choice", id: "earn-trust",
                    question: "A sponsor offers good money for a product you think is poor. What do you do?",
                    choices: [
                        "Decline, and protect your audience's trust",
                        "Accept, and praise it",
                        "Accept, and hide the payment"
                    ],
                    answer: 0,
                    feedback: ["", "Praising something you do not believe in misleads your audience.", "Hiding payment is dishonest, and it may break the rules where you live."],
                    explanation: "Trust is worth more over time than one payment."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-earning", title: "Choose one route and plan it",
                    brief: "List the four or five ways a channel like yours could earn. For each, write what it needs from you and from your audience. Choose one that fits, and plan a small first step, such as a free template to test interest, without promising income.",
                    rules: [
                        "A list of the routes that could fit your channel",
                        "For each one, what it needs: audience size or trust, your time, and disclosure",
                        "Choose one route, and say why it fits your audience",
                        "A small first step that tests interest before you spend much time"
                    ],
                    lookFor: ["Does your route match what your audience already asks you for?", "Could you explain it openly to your viewers without discomfort?"],
                    push: "Ask five viewers what they would pay for, and compare it with your choice.",
                    reflect: {
                        question: "Which route seems the best fit?",
                        options: [
                            { label: "Selling my own product", next: "It suits a loyal audience. Start small, with something you can make in a weekend, and see if anyone wants it." },
                            { label: "Sponsorships or affiliate links", next: "These depend on trust. Choose only what you would recommend without payment, and disclose every time." },
                            { label: "Support from viewers", next: "It works best with a close community. Make it optional, and keep the free videos as good as ever." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Common routes are platform programmes, sponsorships, affiliate links, selling your own things, and support from viewers. None is guaranteed.",
        "Choose routes that fit your audience and that you can explain openly. Protect trust first, and disclose every time.",
        "Start with one route and a small test, and check current platform conditions, which change."
    ],
    quiz: [
        {
            question: "You want to earn, but your audience is small. What is a good first step?",
            choices: ["Test a small product with loyal viewers", "Promote anything that pays you", "Wait for a much bigger audience"],
            answer: 0,
            explanation: "A small test shows whether your audience wants it, at little cost."
        },
        {
            question: "Viewers ask often for your templates. What does that suggest?",
            choices: ["A product you could sell", "Nothing at all", "They are asking for the wrong thing"],
            answer: 0,
            explanation: "Repeated requests show demand."
        },
        {
            question: "A link earns you commission. What do you do each time you use it?",
            choices: ["Tell viewers clearly", "Hide it in the description", "Only mention it once a year"],
            answer: 0,
            explanation: "Disclosure is needed every time, and not just once."
        },
        {
            question: "Where do you find the current conditions for a platform's programme?",
            choices: ["The platform's own current pages", "A video from two years ago", "A friend's memory"],
            answer: 0,
            explanation: "Conditions change, so use the current official source."
        }
    ]
};
