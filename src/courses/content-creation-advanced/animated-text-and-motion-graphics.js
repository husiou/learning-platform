// Advanced, unit 3, lesson 2 (practice last): animated text and simple motion graphics, with restraint.
export const animatedTextAndMotionGraphics = {
    slug: "animated-text-and-motion-graphics",
    title: "Animated text and motion graphics",
    summary: "Bring titles and graphics on and off screen in a way that helps the viewer read and follow, and stop before it turns to noise.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Motion should help reading",
            blocks: [
                "Animated text and simple graphics can guide the eye: a word that pops as it is spoken, a title that slides in from the side, a bar that grows to show a result. Motion works because the eye follows it. That is also the risk, because anything that moves pulls attention, whether or not it deserves it.",
                "A few habits keep animated text useful. Let it arrive quickly and stay still long enough to read, and animate the arrival and the exit, not the time in between. Make it leave as it arrived, so the motion feels like a pair. Use the same movement for the same kind of thing, so titles always come in one way and captions another. Viewers then learn your pattern and stop noticing it.",
                {
                    type: "choice", id: "text-stay",
                    question: "A title spins in, and keeps wobbling while people try to read it. What is the problem?",
                    choices: [
                        "The motion is fighting the reading",
                        "The title is too short",
                        "The font is too plain"
                    ],
                    answer: 0,
                    feedback: ["", "Length is not the issue. Moving text is hard to read.", "A plain font is easier to read while it moves."],
                    explanation: "Motion should bring text on and off, and then let it sit still so it can be read."
                },
                "Restraint matters most. Each moving element should answer the question, \"what does this help the viewer see or understand?\" A number that grows to show the size of a result helps. A logo that bounces in every scene does not. If you cannot explain why something moves, leave it still.",
                {
                    type: "choice", id: "motion-everywhere",
                    question: "You animate every element in every shot. What is the likely effect?",
                    choices: [
                        "The video feels busy, and nothing stands out",
                        "The video feels more professional",
                        "Viewers read more carefully"
                    ],
                    answer: 0,
                    feedback: ["", "Constant motion usually reads as noisy and amateur.", "Viewers tend to read less when everything moves."],
                    explanation: "Motion draws attention. Used everywhere, it competes with itself and with the story."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-animated-text", title: "A title and a graphic that earn their motion",
                    brief: "Make a 15-second clip with an animated title, a number or bar graphic that shows a result, and one word emphasised as it is spoken. Each moving thing must have a reason, and everything else stays still.",
                    rules: [
                        "An animated title that comes in and goes out in the same style",
                        "One graphic that animates to show a result, such as a growing bar or a counting number",
                        "One word emphasised by motion as it is spoken",
                        "Everything else stays still, and each moving thing has a reason you can state"
                    ],
                    lookFor: ["Can you read everything while it is still?", "Can you say why each thing moves, and would the video be worse if it did not?"],
                    push: "Take away half the motion you made, and see whether the video gets better or worse.",
                    reflect: {
                        question: "What did you learn about motion?",
                        options: [
                            { label: "Less was better", next: "That is the usual finding. Keep your motion for the moments that matter, and make everything else calm so those moments land." },
                            { label: "Matching styles mattered", next: "Using one arrival and one exit style across a video makes it look designed. Try building a small set of moves you reuse." },
                            { label: "Timing mattered most", next: "Motion that lands on a word or a beat feels deliberate. Try nudging each animation a few frames until it lines up with the sound." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Motion pulls attention, so it should help the viewer see or understand something, and not just decorate.",
        "Animate the arrival and the exit, let the text sit still long enough to read, and use the same moves for the same kinds of thing.",
        "If you cannot say why something moves, leave it still."
    ],
    quiz: [
        {
            question: "A lower third flies in with a bounce every time. What do you do?",
            choices: ["Use one consistent move", "Make the bounce bigger", "Remove all titles"],
            answer: 0,
            explanation: "A consistent, simple move looks designed and does not pull attention from the content."
        },
        {
            question: "You want to show that sales doubled. Which graphic helps?",
            choices: ["A bar that doubles in height", "A spinning, bouncing logo", "A word that shakes a lot"],
            answer: 0,
            explanation: "Motion that shows the result helps the viewer understand it."
        },
        {
            question: "A word wobbles the whole time it is on screen. What is the issue?",
            choices: ["Moving text is hard to read", "The word is too long", "The font is too large"],
            answer: 0,
            explanation: "Text should come in, then stay still long enough to read."
        },
        {
            question: "Your video has motion on every element, and it feels chaotic. What is a fix?",
            choices: ["Save motion for key moments", "Speed up all the motion", "Add several more effects"],
            answer: 0,
            explanation: "Fewer moving things means the ones that move get noticed."
        }
    ]
};
