// Basics, unit 6, lesson 3 (practice last): matching clips so a sequence looks like one film. Reference clip, scopes, adjustment layers.
export const colorConsistency = {
    slug: "color-consistency",
    title: "Colour consistency",
    summary: "Match clips shot at different times so a sequence looks like one film, using a reference clip, scopes and an adjustment layer.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "Why shots drift",
            blocks: [
                "Shots from the same scene often differ in brightness and colour. Daylight moves, clouds pass, and a camera on automatic picks different exposure or white balance from one take to the next. Cut those together and the picture seems to jump, even when the cut itself is perfect.",
                "Consistency does not mean every clip must be identical. It means differences should not distract. Viewers forgive a change of place, but not a skin tone that flips between orange and grey.",
                "Pick one good clip as the reference clip and match the others to it. Put two clips side by side or flip between them and compare brightness, colour and skin. A scope is more reliable than your eyes for brightness, because the eye adapts quickly.",
                {
                    type: "choice", id: "match-reference",
                    question: "Your clips look different from each other. How do you start matching them?",
                    choices: [
                        "Make every clip as bright as possible",
                        "Apply a different look to each",
                        "Pick one good clip as the reference and match the rest to it"
                    ],
                    answer: 2,
                    feedback: [
                        "That will wash them all out and not make them match.",
                        "That makes them less alike, not more.",
                        ""
                    ],
                    explanation: "A reference gives you something to match against."
                },
                "Correct each clip on its own first, then apply the look to all of them at once. An adjustment layer is a layer that sits above your footage and applies its effects to everything below it. Put your look on one adjustment layer and every clip under it gets the same treatment, which is faster and keeps them consistent.",
                "Skin tone is the best check. Flick through the clips and watch the faces. If skin shifts, fix that first. Then check the whole sequence once on a phone, because colour and brightness there can differ from your editing screen.",
                {
                    type: "choice", id: "adjustment-layer",
                    question: "Why put your look on an adjustment layer?",
                    choices: [
                        "It makes the video shorter",
                        "Every clip under it gets the same treatment at once",
                        "It removes the need to correct clips"
                    ],
                    answer: 1,
                    feedback: [
                        "It does not change length.",
                        "",
                        "Correct each clip first. The layer is for the shared look."
                    ],
                    explanation: "One layer, applied to everything below it, keeps the look consistent and saves time."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-flick-test", title: "The flick test",
                    brief: "Put two clips of the same person next to each other and flip between them. Watch only the skin. Note which clip needs the fix.",
                    rules: ["Two clips with the same face", "Flip between them quickly", "Name which one is off and in what way"],
                    lookFor: ["Can you name which clip is off?", "Can you say in what way: brighter, warmer, greener?"]
                },
                {
                    type: "make", id: "make-one-scene", title: "Make three clips look like one scene",
                    brief: "Take three clips from the same scene shot at slightly different moments. Pick one as the reference, correct the others to match it, then put one look on an adjustment layer above all three.",
                    rules: [
                        "Three clips, one chosen as the reference",
                        "Correct each on its own first",
                        "One adjustment layer for the shared look",
                        "Check faces, then check on a phone"
                    ],
                    lookFor: ["Do the clips look like one scene when played together?", "Does it still hold on a phone?"],
                    push: "Cut them together in a different order and see if the match still holds.",
                    reflect: {
                        question: "What was hardest to match?",
                        options: [
                            { label: "Brightness", next: "Use a scope for brightness, since your eye adapts. Match the average, then check by eye." },
                            { label: "Colour cast", next: "Use the white balance eyedropper on something neutral in each clip first." },
                            { label: "Skin tone", next: "Skin is the best check, so fix it first, then the rest of the picture." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Shots drift in brightness and colour. Differences should not distract.",
        "Pick a reference clip, correct each clip, then put the shared look on an adjustment layer.",
        "Skin tone is the best check, and look at the whole sequence on a phone."
    ],
    quiz: [
        {
            question: "What does consistency mean?",
            choices: ["Every clip is identical", "Differences should not distract", "Every clip is black and white"],
            answer: 1,
            explanation: "Viewers forgive a change of place, not a jumping skin tone."
        },
        {
            question: "What is an adjustment layer?",
            choices: ["A layer that applies its effects to everything below it", "A kind of transition", "A sound track"],
            answer: 0,
            explanation: "One look on one layer keeps every clip consistent."
        },
        {
            question: "What is the best check for a colour match?",
            choices: ["The file size", "The clip length", "Skin tone"],
            answer: 2,
            explanation: "Viewers notice skin that shifts between clips."
        }
    ]
};
