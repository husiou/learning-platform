// Basics, unit 4, lesson 2 (practice last): safe zones for vertical video. The idea and how to check, with no pixel arithmetic.
// No official pixel spec exists from the platforms, so the lesson teaches checking on a real phone.
export const safeZonesForVerticalVideo = {
    slug: "safe-zones-for-vertical-video",
    title: "Safe zones for vertical video",
    summary: "Why apps cover parts of your frame and how to place text so nothing important is hidden, then check one on a real phone.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "The app draws on top of your video",
            blocks: [
                "Vertical video is 9:16. When people watch it in a short-video app, the app draws its own interface over your picture: a description and username near the bottom, buttons down the right side, and a bar along the top. Anything of yours under those is hidden or crowded.",
                "A safe zone is the part of the frame where your text and faces are not covered. Its edges depend on the app and device, and they change when the apps update. Guides disagree on exact sizes and the platforms publish no official spec, so treat any guide as an estimate and check on a real phone.",
                "So keep your main text, any face and the key action well inside the frame. Keep captions above the very bottom, where the description sits, and away from the right edge, where the buttons stack. Background pictures and colour can run to the edges, because it does not matter if the app covers those.",
                {
                    type: "choice", id: "caption-where",
                    question: "Where is the riskiest place for a caption in a vertical video?",
                    choices: [
                        "In the middle of the frame",
                        "Slightly above the bottom, away from the buttons",
                        "At the very bottom, under the app's description"
                    ],
                    answer: 2,
                    feedback: [
                        "The middle is usually clear of the interface.",
                        "That is closer to a safe place than the very bottom.",
                        ""
                    ],
                    explanation: "The description and username sit at the bottom, so the app covers anything of yours there."
                },
                "Your editor may include a safe-zone overlay. If not, put a guide on the timeline at the margins you chose. Then export, upload as a private or draft post if the app allows it, and look at the result on a phone. The app is the final judge, because its layout can change.",
                {
                    type: "choice", id: "final-judge",
                    question: "Who or what is the final judge of whether your text is safe?",
                    choices: [
                        "A guide you found online",
                        "The app, seen on a real phone",
                        "Your editor's preview"
                    ],
                    answer: 1,
                    feedback: [
                        "Guides disagree and go out of date.",
                        "",
                        "The editor does not draw the app's interface."
                    ],
                    explanation: "Only the real app shows what is covered, and it can change."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-safe-check", title: "Find your own safe area",
                    brief: "Make a short vertical video with a title, a caption and a key face or object. Upload it as a private or draft post in the app you use, or use your editor's safe-zone overlay. Look at where the app covers your picture, then move everything that matters out of the way.",
                    rules: [
                        "9:16 vertical, 5 to 15 seconds",
                        "A title, a caption and a key subject, all placed on purpose",
                        "Look at it in the real app on a phone, or with an overlay",
                        "Move anything covered, and look again"
                    ],
                    lookFor: ["Is everything that matters clear of the app's buttons and text?", "Did you look again after moving things, not just once?"],
                    push: "Write down where you ended up putting each thing so you have your own safe area for next time.",
                    reflect: {
                        question: "What was covered the most?",
                        options: [
                            { label: "The bottom caption", next: "That is the most common. Move captions up a little from the bottom and check again." },
                            { label: "Something at the right edge", next: "The buttons stack on the right, so keep important things off that edge." },
                            { label: "Nothing, I stayed safely in the middle", next: "A safe middle works, but try using more of the frame deliberately and see where the limits are." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Apps draw a description, buttons and bars over your vertical video, and hide what is under them.",
        "Keep text, faces and key action inside the safe zone. Background can run to the edges.",
        "No official spec exists, so check on a real phone."
    ],
    quiz: [
        {
            question: "You put a caption on the right edge of a vertical video. What is the risk?",
            choices: ["None", "App buttons cover it", "It turns black"],
            answer: 1,
            explanation: "So keep important things off that edge."
        },
        {
            question: "A guide gives exact safe-zone numbers. Do you trust them fully?",
            choices: ["No, they are estimates", "Yes, they are official", "Only for one app"],
            answer: 0,
            explanation: "The apps change, and no official spec exists."
        },
        {
            question: "You think your layout is safe. How do you confirm?",
            choices: ["Trust the editor preview", "Ask a friend to guess", "Look at it in the app on a phone"],
            answer: 2,
            explanation: "The app is the final judge."
        }
    ]
};
