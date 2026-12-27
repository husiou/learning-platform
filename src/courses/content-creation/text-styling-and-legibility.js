// Basics, unit 4, lesson 1 (practice last): keeping text readable on any background. The ideas, not the contrast formula.
export const textStylingAndLegibility = {
    slug: "text-styling-and-legibility",
    title: "Text styling and legibility",
    summary: "Choose size, font, colour and an outline or box so text stays readable on any background, then test it on three different shots.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "Text has to be read in a moment",
            blocks: [
                "On-screen text gets a moment, not a minute. People glance at it while watching the picture, often on a small phone. So it needs to be large, clearly different from the background, short, and on screen long enough to read. Pick one or two plain, thick fonts for the whole video, and use capitals sparingly, because a long line of capitals reads slowly.",
                "The key is contrast: how different the text is from what is behind it. Backgrounds in video keep changing, so a colour that works on one shot can disappear on the next. White text over a bright sky is nearly invisible.",
                "Three fixes make text readable wherever it lands: an outline, a soft shadow, or a solid or semi-transparent box behind it. A box is the most reliable because it controls the background completely. An outline or shadow keeps the picture visible, but a thin one can still fail over a busy bright area, and a very thick outline makes letters blobby.",
                {
                    type: "choice", id: "bright-sky",
                    question: "White text sits over a bright sky and you cannot read it. What is the most reliable fix?",
                    choices: [
                        "Make the text a little bigger",
                        "A different font",
                        "A box behind the text"
                    ],
                    answer: 2,
                    feedback: [
                        "Size does not fix low contrast. White on a bright sky is still hard to read.",
                        "A different font will still be white on a bright sky.",
                        ""
                    ],
                    explanation: "A box controls the background completely, so the text is readable whatever is behind it."
                },
                "Keep lines short and break them at natural pauses, not mid-phrase. Leave a margin so nothing is cut off at the edges. Give people time to read, and after you set the timing, read it aloud once at a natural speed. If you only just finish as it disappears, it is too fast.",
                {
                    type: "choice", id: "judge-all-frames",
                    question: "Your text looks fine on the frame you are editing. What else should you check?",
                    choices: [
                        "Nothing, one frame is enough",
                        "How it looks over the whole clip, as the picture changes",
                        "Only the first frame"
                    ],
                    answer: 1,
                    feedback: [
                        "The background changes through the clip, so a good frame can hide a bad one.",
                        "",
                        "The first frame is just one of many."
                    ],
                    explanation: "A colour that works on one shot can fail on the next, so check the whole clip."
                },
                {
                    type: "choice", id: "read-aloud",
                    question: "How do you check that text stays up long enough?",
                    choices: [
                        "Make every title the same length",
                        "Read it aloud at a natural speed and see if you finish with time to spare",
                        "Count the letters"
                    ],
                    answer: 1,
                    feedback: [
                        "Different text needs different time, so one length fits none.",
                        "",
                        "Counting does not tell you how it feels to read."
                    ],
                    explanation: "If you only just finish as it goes, it is too fast for a viewer who is also watching the picture."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-text-three-shots", title: "One line, three backgrounds",
                    brief: "Write one short line, like a hook or a title. Put it over three very different shots: a bright one, a dark one, and a busy one. Style it so it reads clearly on all three without changing the wording.",
                    rules: [
                        "One line of text, 3 to 6 words",
                        "Three shots: bright, dark and busy",
                        "Use at least two different fixes (outline, shadow or box)",
                        "Check each on a phone screen, not only your editor"
                    ],
                    lookFor: ["Can you read the line on all three shots without squinting?", "Did you check at least one on a real phone screen?"],
                    push: "Use the same style on all three, so the text looks like one design that works everywhere.",
                    reflect: {
                        question: "What worked best for you?",
                        options: [
                            { label: "A box behind the text", next: "Boxes are the most reliable. Try making the box semi-transparent so the picture still shows through." },
                            { label: "An outline", next: "Outlines keep the picture visible. Try a slightly thicker outline on the busy shot, but not so thick the letters blob." },
                            { label: "A soft shadow", next: "Shadows are subtle. Check it holds up on the brightest shot, which is where shadows tend to fail." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "On-screen text gets a moment. It needs to be big, plain, short and well contrasted.",
        "Backgrounds change, so use an outline, a shadow or a box. A box is the most reliable.",
        "Check the whole clip, leave time to read, and test by reading aloud."
    ],
    quiz: [
        {
            question: "White text vanishes over a bright sky. What is the problem?",
            choices: ["Low contrast with the background", "The text is too long", "The font is too thick"],
            answer: 0,
            explanation: "Low contrast is why white text vanishes over a bright sky."
        },
        {
            question: "Your text must read on any shot. What is the most reliable fix?",
            choices: ["A thin outline", "A bigger font", "A box behind it"],
            answer: 2,
            explanation: "A box makes the background the same wherever the text sits."
        },
        {
            question: "Your text reads well on the first shot. What else do you check?",
            choices: ["Nothing", "Only the last shot", "The whole clip, since backgrounds change"],
            answer: 2,
            explanation: "A colour that works on one shot can fail on the next."
        },
        {
            question: "You choose a font for phone viewers. Which?",
            choices: ["Thin and decorative", "Plain and thick", "Long capitals"],
            answer: 1,
            explanation: "Plain, thick letters read faster."
        }
    ]
};
