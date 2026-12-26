// Basics, unit 4, lesson 1: making on-screen text readable. Contrast ratio follows the WCAG definition
// (L1 + 0.05) / (L2 + 0.05). Thresholds 4.5:1 and 3:1 are WCAG AA for normal and large text. WCAG has no
// caption-specific contrast rule, so the lesson applies them as a sensible target. Checked in
// tests/content-creation-unit4-facts.test.js.
export const textStylingAndLegibility = {
    slug: "text-styling-and-legibility",
    title: "Text styling and legibility",
    summary: "How to choose size, font, colour and an outline or box so text stays readable on any background, including the contrast numbers.",
    minutes: 28,
    sections: [
        {
            heading: "Text has to be read in a moment",
            blocks: [
                {
                    type: "choice", id: "pretest-text", pretest: true,
                    question: "Before we explain it: you put white text over a video that has a bright sky in some shots. What is the most likely problem?",
                    choices: [
                        "White text always looks too small on screen",
                        "The text will slow the video's frame rate",
                        "The text is hard to read when the sky is behind it"
                    ],
                    answer: 2,
                    feedback: [
                        "Size is a separate choice. The issue here is the background.",
                        "Text does not change the frame rate.",
                        ""
                    ],
                    explanation: "Text is only as readable as the difference between it and whatever sits behind it, and video backgrounds keep changing."
                },
                "On-screen text gets a moment, not a minute. Viewers glance at it while also watching the picture, often on a small phone screen. So it must be large enough, clearly different from the background, short, and on screen long enough to read.",
                "Pick one or two fonts for the whole video. Plain, thick letterforms read faster than thin or decorative ones. Use capitals sparingly, because a long line of capitals is slower to read than normal text.",
                {
                    type: "choice", id: "font-pick",
                    question: "Which choice is best for a short headline that must be read in a glance on a phone?",
                    choices: [
                        "A thin script font in a medium size",
                        "A thick, plain font in a large size",
                        "A decorative font that matches the theme"
                    ],
                    answer: 1,
                    feedback: [
                        "Thin strokes disappear on a small screen and over moving video.",
                        "",
                        "Decorative letters slow the reader down, whatever the theme."
                    ],
                    explanation: "Thick, plain letters are the quickest to recognise at a glance."
                }
            ]
        },
        {
            heading: "Contrast is a number",
            blocks: [
                "Contrast is how different the text is from the background in brightness. It can be measured. The web accessibility standard (WCAG) defines the contrast ratio as (L1 + 0.05) divided by (L2 + 0.05), where L1 is the relative luminance, a 0 to 1 brightness, of the lighter colour and L2 of the darker one. Black on white is 21 to 1, and identical colours are 1 to 1.",
                "WCAG asks for at least 4.5 to 1 for normal text and 3 to 1 for large text, which it defines as 18 point or bigger, or 14 point and bold. It is written for web pages and has no separate rule for video captions, but it is a sensible target for text over video too.",
                {
                    type: "trace", id: "contrast-trace",
                    question: "Work out each contrast ratio from the two luminances. The first row is done.",
                    columns: ["Lighter L", "Darker L", "Ratio"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", "0", "21"],
                        ["1", "0.2", { answer: "4.2" }],
                        ["0.5", "0", { answer: "11" }],
                        ["1", "0.1", { answer: "7" }]
                    ],
                    hint: "Add 0.05 to both luminances, then divide the lighter by the darker.",
                    explanation: "(1 + 0.05) / (0.2 + 0.05) = 1.05 / 0.25 = 4.2. (0.5 + 0.05) / (0 + 0.05) = 11. (1 + 0.05) / (0.1 + 0.05) = 7. Row 2 is just under the 4.5 target."
                },
                {
                    type: "fill", id: "pass-ratio",
                    question: "Three of the ratios above are 4.2, 11 and 7. How many of those three meet the 4.5 to 1 target?",
                    answers: ["2"],
                    hint: "Compare each one with 4.5.",
                    explanation: "11 and 7 pass. Only 4.2 falls short of 4.5."
                }
            ]
        },
        {
            heading: "Make it work on any background",
            blocks: [
                "Video backgrounds change, so a colour that passes on one shot can fail on the next. White text over a bright sky has a contrast near 1 to 1. Three fixes make text readable wherever it sits: an outline, a soft shadow, or a solid or semi-transparent box behind the text. A black outline on white text gives 21 to 1 right at the letter edges, whatever is behind.",
                "A box is the most reliable, because it controls the background completely. An outline or shadow keeps the picture visible, but a thin one can still fail over a busy, bright area. Keep outlines modest, because a very thick one makes letters blobby.",
                {
                    type: "choice", id: "fix-pick",
                    question: "White text sits over footage that goes from dark to bright. Which fix helps the most?",
                    choices: [
                        "Make the white a little whiter",
                        "Add a dark outline or a box behind the text",
                        "Move the text a few pixels to the left"
                    ],
                    answer: 1,
                    feedback: [
                        "The text is already as light as it can be. The background is the problem.",
                        "",
                        "A small move does not change what sits behind the letters."
                    ],
                    explanation: "An outline or box makes the contrast independent of the footage."
                },
                {
                    type: "choice", id: "colour-only",
                    question: "Red text and green text on the same grey background look different to you. Is that enough to make both readable?",
                    choices: [
                        "No, brightness difference is what counts, not hue",
                        "Yes, any two different colours are readable",
                        "Yes, red and green always have high contrast"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Two colours of similar brightness can be hard to separate, especially for colour-blind viewers.",
                        "Red and green can have very similar brightness, so the contrast can be low."
                    ],
                    explanation: "Contrast ratio is about brightness. A difference in hue alone can be hard to read."
                }
            ]
        },
        {
            heading: "Size, length and time",
            blocks: [
                "Keep lines short and break them at natural pauses, not in the middle of a phrase. Two short lines read faster than one long one. Leave a margin around the text and away from the edges, so it is not cut off. Vertical videos have extra rules about the platform's buttons, and the next lesson covers those.",
                "Leave enough time to read. A few words need about 1 to 2 seconds, and a longer line needs more. After you set the timing, read the text out loud once at a natural speed. If you finish only just as it disappears, it is too fast for a viewer who is also watching the picture.",
                {
                    type: "choice", id: "read-aloud",
                    question: "How can you quickly check whether a title stays on screen long enough?",
                    choices: [
                        "Check it is exactly 3 seconds long",
                        "Make it match the length of the music phrase",
                        "Read it aloud once; it should stay a bit longer"
                    ],
                    answer: 2,
                    feedback: [
                        "The right time depends on how much text there is, not a fixed number.",
                        "Music timing can suit the style, but it does not guarantee enough time to read.",
                        ""
                    ],
                    explanation: "If you only just finish reading as it vanishes, a viewer glancing at the picture will miss it."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Judging contrast on one frame and not the whole clip. Using thin or decorative fonts at small sizes. Putting a long line of capitals on screen. Relying on hue alone, such as red on green. Making the outline so thick that letters blur. Leaving text up for too short a time. Using five different fonts in one video."
                }
            ]
        }
    ],
    recap: [
        "On-screen text gets a glance. Use a thick, plain font, a large size and few words.",
        "Contrast ratio = (L1 + 0.05) / (L2 + 0.05). Black on white is 21 to 1. Target 4.5 to 1 for normal text and 3 to 1 for large text. WCAG was written for web pages, and it is a sensible target for video text too.",
        "Video backgrounds change. An outline, shadow or box behind the text keeps contrast high wherever it sits. A box is the most reliable.",
        "Contrast is about brightness, not hue. Red on green can fail.",
        "Leave time to read: read the text aloud once, and it should stay a little longer."
    ],
    quiz: [
        {
            question: "What is the WCAG contrast ratio of black text on a white background?",
            choices: ["1 to 1", "4.5 to 1", "21 to 1"],
            answer: 2,
            explanation: "(1 + 0.05) / (0 + 0.05) = 21."
        },
        {
            question: "What does a contrast ratio of 1 to 1 mean?",
            choices: ["The text is large", "The text and background look the same brightness", "The text is exactly white"],
            answer: 1,
            explanation: "Identical brightness gives no separation, so the text disappears."
        },
        {
            question: "What does WCAG AA ask for with normal-size text?",
            choices: ["4.5 to 1", "3 to 1", "7 to 1"],
            answer: 0,
            explanation: "3 to 1 is for large text, and 7 to 1 is the stricter AAA level."
        },
        {
            question: "A lighter luminance of 1 and a darker one of 0.2: what is the ratio?",
            choices: ["4.2 to 1", "5 to 1", "1.2 to 1"],
            answer: 0,
            explanation: "1.05 / 0.25 = 4.2, which is just under the 4.5 target."
        },
        {
            question: "Why can white text pass on one shot and fail on the next?",
            choices: ["White changes colour on a different shot", "Text size changes with each cut", "The background brightness changes"],
            answer: 2,
            explanation: "Contrast depends on what sits behind the letters."
        },
        {
            question: "Which fix gives contrast that does not depend on the footage?",
            choices: ["A bigger font size", "A box behind the text", "A lighter shade of text"],
            answer: 1,
            explanation: "A box controls the background completely."
        },
        {
            question: "Why can red text on a green background be hard to read?",
            choices: ["Red is always too dark", "Their brightness can be very similar", "Green text cannot be outlined"],
            answer: 1,
            explanation: "Contrast is mostly about brightness, not hue."
        },
        {
            question: "Which font is usually the quickest to read at a glance?",
            choices: ["A thick, plain one", "A decorative script", "A thin condensed one"],
            answer: 0,
            explanation: "Thick, plain letters are the quickest to recognise on a small screen."
        },
        {
            question: "How should you break a long caption into two lines?",
            choices: ["At exactly half the characters", "In the middle of a word", "At a natural pause in the phrase"],
            answer: 2,
            explanation: "A break at a natural pause reads faster than an even split."
        }
    ]
};
