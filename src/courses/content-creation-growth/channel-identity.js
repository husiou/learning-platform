// Growth, unit 1, lesson 4 (practice last): identity. A name, profile and consistent look that make a channel recognisable.
export const channelIdentity = {
    slug: "channel-identity",
    title: "Channel identity",
    summary: "A name, a profile and a consistent look that make your videos recognisable at a glance and tell a new visitor what you do.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Be recognisable",
            blocks: [
                "A feed is a blur of faces and thumbnails. To be remembered, your work has to be recognisable before the name is read: a familiar colour, a style of cover, a way of opening, a voice. That is your identity, and it is built by repeating a few choices until people associate them with you.",
                "Start with the practical parts. A name that is easy to say, spell and remember, and that fits what you make. A profile picture that is clear at a very small size. A short bio that says who it is for and what to expect, using your promise. A link, if the platform allows one, to where people can go next. These are the first things a new visitor sees, and they decide if they follow.",
                {
                    type: "choice", id: "bio-job",
                    question: "What is the main job of a short bio?",
                    choices: [
                        "Tell a visitor who it is for and what to expect",
                        "List everything you have ever done",
                        "Explain your editing software"
                    ],
                    answer: 0,
                    feedback: ["", "A long list does not help a visitor decide to follow.", "Viewers care about what they get, not which tool you used."],
                    explanation: "A bio turns your promise into a reason to follow."
                },
                "Then make the look consistent. Use the same fonts, the same colours and the same kind of cover across videos. Use the same opening and the same end. Consistency does not mean every video is the same, it means every video feels like yours. Change things on purpose, and gradually, so people follow the change.",
                {
                    type: "choice", id: "consistent-look",
                    question: "You change your cover style, colours and fonts every video. What is the likely effect?",
                    choices: [
                        "Viewers do not recognise your videos",
                        "Viewers find it fresh every time",
                        "Nothing changes"
                    ],
                    answer: 0,
                    feedback: ["", "Constant change makes it hard to recognise you in a feed.", "Recognition is what identity gives, so it changes a lot."],
                    explanation: "Repeating a few choices is what makes you recognisable."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-identity", title: "A small identity kit",
                    brief: "Build a small identity kit for your channel: a name and a profile picture that is clear at a tiny size, a bio of a sentence or two, and a style sheet of colours, fonts and a cover layout. Make three covers with it and check they look like a family.",
                    rules: [
                        "A name that is easy to say and spell, and a profile picture that reads at a tiny size",
                        "A bio that says who it is for and what to expect",
                        "A style sheet with two or three colours, one or two fonts and a cover layout",
                        "Three covers made with it that look like they belong together"
                    ],
                    lookFor: ["Could someone recognise your three covers as the same channel without the name?", "Is your profile picture still clear when it is shown very small?"],
                    push: "Show the three covers mixed in with other channels' covers and ask someone to find yours.",
                    reflect: {
                        question: "What makes your identity recognisable?",
                        options: [
                            { label: "A colour and a layout", next: "Colour and layout are the fastest signals in a feed. Keep them steady, and change one at a time when you want to refresh." },
                            { label: "My face or my voice", next: "A person is the strongest identity. Make sure your face or voice is in the same place each time, so it becomes familiar." },
                            { label: "A repeating opening", next: "A familiar opening builds a habit. Keep it short, so it signals who you are without delaying the hook." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Be recognisable before your name is read: a familiar colour, cover style, opening or voice, built by repeating a few choices.",
        "Get the basics right: an easy name, a profile picture that reads small, and a bio that says who it is for and what to expect.",
        "Keep the look consistent, and change things on purpose and gradually."
    ],
    quiz: [
        {
            question: "A visitor lands on your profile. What do they need to see quickly?",
            choices: ["Who it is for and what to expect", "Your full history", "A list of your equipment"],
            answer: 0,
            explanation: "They decide whether to follow within seconds."
        },
        {
            question: "Your profile picture is a detailed photo and looks like a smudge when small. What do you do?",
            choices: ["Use a simpler image", "Make it larger on the page", "Remove it from the profile"],
            answer: 0,
            explanation: "Profile pictures are shown tiny, so keep them simple and clear."
        },
        {
            question: "You want to refresh your look. What is a good approach?",
            choices: ["Change one thing at a time, gradually", "Change everything at once", "Never change anything"],
            answer: 0,
            explanation: "Gradual changes keep you recognisable while you update."
        },
        {
            question: "A name is hard to spell. What is the likely effect?",
            choices: ["People struggle to find you", "It helps you really stand out", "Nothing changes for anyone"],
            answer: 0,
            explanation: "A name people can say and spell is easier to share and search."
        }
    ]
};
