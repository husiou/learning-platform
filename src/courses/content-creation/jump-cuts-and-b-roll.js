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
                    type: "choice", id: "punch-cost",
                    question: "What is the cost of a big punch-in?",
                    choices: [
                        "The audio goes out of sync",
                        "The picture gets softer",
                        "The clip gets shorter"
                    ],
                    answer: 1,
                    feedback: [
                        "Scaling the picture does not touch the sound.",
                        "",
                        "The length does not change when you scale."
                    ],
                    explanation: "You stretch a smaller part of the picture back up to fill the frame, so it loses sharpness."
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
            question: "What is a jump cut?",
            choices: ["A cut in one shot that makes the subject seem to skip", "A cut between two very different angles", "A fade to black"],
            answer: 0,
            explanation: "It happens when the picture barely changes across the cut."
        },
        {
            question: "What does a punch-in do?",
            choices: ["Adds a sound effect", "Slows the clip down", "Scales up some clips so the cut reads as a new shot"],
            answer: 2,
            explanation: "It fakes a second camera angle from one shot."
        },
        {
            question: "What is B-roll?",
            choices: ["The main interview", "The audio track", "Footage laid over the main footage"],
            answer: 2,
            explanation: "The main footage is A-roll, and B-roll covers it."
        },
        {
            question: "What should happen to the A-roll's audio under B-roll?",
            choices: ["It is muted", "It carries on untouched", "It is cut at the same point"],
            answer: 1,
            explanation: "The voice continues while the picture changes."
        }
    ]
};
