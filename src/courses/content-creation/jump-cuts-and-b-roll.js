// Basics, unit 2, lesson 3 (practice last): jump cuts, punch-ins and B-roll. The ideas and the tradeoff; no percentages.
export const jumpCutsAndBRoll = {
    slug: "jump-cuts-and-b-roll",
    title: "Jump cuts and B-roll",
    summary: "What a jump cut is, how a punch-in or B-roll can hide one, and what each costs, then rescue a boring take yourself.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "Three ways to handle a cut",
            blocks: [
                "A jump cut is a cut within one shot, or between two shots from almost the same angle, so the subject seems to skip. It happens whenever you remove a mistake from a single locked-off camera. Jump cuts are not wrong: many online videos use them on purpose to cut dead time and keep the pace up. They only hurt when they look accidental.",
                "A punch-in hides one by scaling the picture up a little on every other clip, so the cut reads as a change from a wide to a closer shot. It costs picture: scale too far and the image goes soft, because you are stretching a smaller piece of the original.",
                "B-roll hides one another way. Your main footage, like someone talking to the camera, is A-roll, and anything you lay over it is B-roll. A cutaway to something related covers the cut while the voice carries on underneath. Leave the A-roll's audio untouched, and make the B-roll show what is being said.",
                {
                    type: "choice", id: "jump-cut-when",
                    question: "When is a jump cut a problem?",
                    choices: [
                        "Whenever you use one",
                        "Only in long videos",
                        "When it looks accidental"
                    ],
                    answer: 2,
                    feedback: [
                        "Many videos use them on purpose to keep the pace high.",
                        "Length does not decide it. Whether it looks intended does.",
                        ""
                    ],
                    explanation: "A deliberate jump cut is a style. An unexpected one feels sloppy."
                },
                {
                    type: "choice", id: "b-roll-good",
                    question: "Which B-roll cutaway works best over someone talking about making coffee?",
                    choices: [
                        "A nice sunset",
                        "Coffee pouring into a cup",
                        "A random pretty view"
                    ],
                    answer: 1,
                    feedback: [
                        "It might be pretty, but it has nothing to do with what is being said.",
                        "",
                        "B-roll that does not support the words only distracts."
                    ],
                    explanation: "B-roll should show or support what is being said."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-rescue-take", title: "Rescue a boring take",
                    brief: "Film yourself talking to a locked-off camera for about 30 seconds on anything, with your natural pauses and mistakes. Cut it down to the good parts, then hide your cuts with punch-ins and at least one B-roll cutaway.",
                    rules: [
                        "One camera that does not move",
                        "At least four cuts",
                        "Punch in on some clips, and leave at least one jump cut showing on purpose",
                        "At least one B-roll cutaway that relates to what you say, with your voice carrying on underneath"
                    ],
                    lookFor: ["Do your cuts feel intentional rather than accidental?", "Does the B-roll show what you are saying at that moment?", "Is your voice smooth, with no clicks at the cuts?"],
                    push: "Try a version with no hiding at all, only jump cuts, and decide which one you would post.",
                    reflect: {
                        question: "Which worked best for you?",
                        options: [
                            { label: "The punch-ins", next: "Punch-ins keep the person on screen. Try scaling a little less and see how little change is enough to read as a new shot." },
                            { label: "The B-roll", next: "B-roll gives the viewer something to see. Try cutting to it a moment before the line it supports." },
                            { label: "The plain jump cuts", next: "That is a valid style. Check the pace is strong enough that the skips feel intended." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A jump cut is a skip in one shot. It is fine on purpose and a problem when it looks accidental.",
        "A punch-in hides one by scaling up every other clip, and costs sharpness if you go too far.",
        "B-roll covers a cut with something related, while the A-roll's voice carries on."
    ],
    quiz: [
        {
            question: "You removed a mistake and the picture jumps. How does a punch-in help?",
            choices: ["It adds a sound effect", "It makes the cut read as a new shot", "It slows the clip"],
            answer: 1,
            explanation: "It fakes a second camera angle from one shot."
        },
        {
            question: "You want to cover a cut while someone talks. What do you lay over it?",
            choices: ["B-roll that shows what they say", "Another copy of the talking", "A black frame"],
            answer: 0,
            explanation: "The main footage is A-roll, and B-roll covers it."
        },
        {
            question: "You lay B-roll over someone talking. What happens to their voice?",
            choices: ["It is muted", "It is cut at the same point", "It carries on untouched"],
            answer: 2,
            explanation: "The voice continues while the picture changes."
        }
    ]
};
