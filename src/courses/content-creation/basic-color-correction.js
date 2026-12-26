// Basics, unit 6, lesson 2: exposure, contrast, white balance and saturation, in a sensible order, with the numbers
// behind a levels stretch and a white-balance gain. Workflow order follows common colour-correction guides (exposure
// and contrast first, saturation last); scope advice is from Frame.io-style guides. Checked in
// tests/content-creation-unit6-facts.test.js.
export const basicColorCorrection = {
    slug: "basic-color-correction",
    title: "Basic colour correction",
    summary: "How to fix exposure, contrast, white balance and saturation in a sensible order, and how a histogram or waveform helps.",
    minutes: 30,
    sections: [
        {
            heading: "Correction comes before style",
            blocks: [
                {
                    type: "choice", id: "pretest-correct", pretest: true,
                    question: "Before we explain it: a clip looks dull and slightly blue. Which task is colour correction, as opposed to grading?",
                    choices: [
                        "Giving it a warm, golden evening mood",
                        "Adding a heavy film-grain texture",
                        "Making it look neutral and properly exposed"
                    ],
                    answer: 2,
                    feedback: [
                        "That is a creative choice, usually called grading.",
                        "Grain is a stylistic effect, not a fix.",
                        ""
                    ],
                    explanation: "Correction makes the picture accurate. Grading then gives it a look."
                },
                "Colour correction means making footage look the way the scene did: correctly bright, with neutral whites and natural skin. Colour grading is the creative step after, where you give it a mood. Do correction first, since a grade on top of a wrong picture only hides the problem.",
                "A common order is exposure, then contrast, then white balance, then saturation last. Exposure and contrast come first because they set the foundation, and changing them later disturbs everything you did after.",
                {
                    type: "choice", id: "correct-order",
                    question: "Which order is the usual one for basic correction?",
                    choices: [
                        "Saturation, white balance, contrast, then exposure",
                        "Exposure, contrast, white balance, then saturation",
                        "Any order, since each is independent"
                    ],
                    answer: 1,
                    feedback: [
                        "That is back to front. Saturation depends on everything before it.",
                        "",
                        "The controls interact, so changing an early one disturbs the rest."
                    ],
                    explanation: "Start with the biggest, most global change and finish with the finest."
                }
            ]
        },
        {
            heading: "Exposure and contrast: black and white points",
            blocks: [
                "A video scope draws the picture's brightness. In a waveform, left to right matches the frame, and height is brightness. If everything sits low, the clip is underexposed. If it presses against the top, it is overexposed. If it is a thin band in the middle, the picture looks flat and milky and needs more contrast.",
                "One way to add contrast is to set the black point and the white point: the darkest and brightest values you want to use. The editor then stretches everything between them to fill the whole range. On a 0 to 1 scale, with black point b and white point w, a value v becomes (v - b) / (w - b), and anything below 0 or above 1 is clipped.",
                {
                    type: "trace", id: "levels-trace",
                    question: "A flat clip has darkest value 0.1 and brightest 0.9. You set the black point to 0.1 and the white point to 0.9. Work out the new value for each pixel. The first row is done.",
                    columns: ["Original", "New value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["0.1", "0"],
                        ["0.5", { answer: "0.5" }],
                        ["0.7", { answer: "0.75" }],
                        ["0.9", { answer: "1" }]
                    ],
                    hint: "(v - 0.1) / (0.9 - 0.1).",
                    explanation: "(0.7 - 0.1) / 0.8 = 0.75. The darkest value becomes black, the brightest becomes white, and the middle stays in the middle."
                },
                {
                    type: "fill", id: "levels-fill",
                    question: "Black point 0.2 and white point 0.8. What is the new value of a pixel at 0.35? Give it to two decimal places.",
                    answers: ["0.25"],
                    hint: "(0.35 - 0.2) / (0.8 - 0.2).",
                    explanation: "0.15 / 0.6 = 0.25."
                },
                {
                    type: "choice", id: "clip-warning",
                    question: "You push the white point so far down that part of the sky turns pure white and loses all detail. What has happened?",
                    choices: [
                        "The clip gained extra resolution",
                        "The highlights clipped, so that detail is lost",
                        "The black point moved up on its own"
                    ],
                    answer: 1,
                    feedback: [
                        "Resolution does not change with brightness.",
                        "",
                        "The black point stays where you set it."
                    ],
                    explanation: "Values past the white point are all set to 1, so the differences between them are gone."
                }
            ]
        },
        {
            heading: "White balance and saturation",
            blocks: [
                "White balance makes things that should be neutral look neutral. A white wall or grey card should have equal red, green and blue. If it reads more red than blue, the picture is too warm. Many editors have an eyedropper: click something that should be neutral grey or white, and the editor adjusts the colours to match.",
                "Under the hood this scales each colour channel. If a grey card reads red 0.6, green 0.5 and blue 0.4, you multiply red by 0.5 / 0.6 and blue by 0.5 / 0.4 so that all three become 0.5. Those multipliers are the channel gains.",
                {
                    type: "trace", id: "wb-trace",
                    question: "A grey card reads red 0.6, green 0.5 and blue 0.4. Use green as the reference and find the gain for each channel (target / reading) to two decimal places, then the corrected value. The first row is done.",
                    columns: ["Channel", "Reading", "Gain", "Corrected"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["Green", "0.5", "1", "0.5"],
                        ["Red", "0.6", { answer: "0.83" }, { answer: "0.5" }],
                        ["Blue", "0.4", { answer: "1.25" }, { answer: "0.5" }]
                    ],
                    hint: "Gain = 0.5 / reading. Corrected = reading x gain, rounded.",
                    explanation: "0.5 / 0.6 = 0.83 and 0.5 / 0.4 = 1.25. After the gains, the card is neutral at 0.5 in all three channels."
                },
                "Saturation is last, and gently. It sets how strong the colours are. Too little looks washed out, and too much makes skin look sunburned and clips colours.",
                {
                    type: "choice", id: "sat-last",
                    question: "Why adjust saturation last?",
                    choices: [
                        "Earlier changes shift how strong the colours appear",
                        "Saturation cannot be changed before export",
                        "It has no effect on exposure"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It can be changed at any time. The order is about getting the best result.",
                        "That is true, but not the reason for doing it last."
                    ],
                    explanation: "Exposure, contrast and white balance all change the perceived colour strength."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Grading before correcting. Pushing the white point until highlights clip. Setting white balance from a surface that is not neutral. Over-saturating skin. Trusting a scope over your eyes, or the reverse. Judging on one monitor only."
                }
            ]
        }
    ],
    recap: [
        "Correction makes the picture accurate. Grading gives it a mood. Correct first.",
        "A usual order is exposure, contrast, white balance, then saturation last.",
        "Scopes help: a low waveform means underexposed, a high one means overexposed, and a thin band means flat.",
        "Black and white points stretch the range: new = (v - b) / (w - b). Values beyond the points clip.",
        "White balance scales each channel so neutral things have equal red, green and blue."
    ],
    quiz: [
        {
            question: "What is the difference between correction and grading?",
            choices: ["Grading is for photos only", "They are the same thing", "Correction makes it accurate, grading gives it a look"],
            answer: 2,
            explanation: "Correction comes first."
        },
        {
            question: "What does a waveform packed against the top suggest?",
            choices: ["Underexposure", "Perfect exposure", "Overexposure"],
            answer: 2,
            explanation: "Too many pixels are near maximum brightness."
        },
        {
            question: "What does a thin horizontal band in the middle of a waveform suggest?",
            choices: ["Too much saturation", "Flat, low contrast", "A clipped sky"],
            answer: 1,
            explanation: "The picture uses only a small range of brightness."
        },
        {
            question: "Black point 0.1, white point 0.9. What does a pixel of 0.5 become?",
            choices: ["0.5", "0.4", "0.6"],
            answer: 0,
            explanation: "(0.5 - 0.1) / 0.8 = 0.5."
        },
        {
            question: "Black point 0.2, white point 0.6. What does 0.4 become?",
            choices: ["0.5", "0.4", "0.67"],
            answer: 0,
            explanation: "(0.4 - 0.2) / 0.4 = 0.5."
        },
        {
            question: "What happens to values above the white point?",
            choices: ["They become black", "They are unchanged", "They clip to white and lose detail"],
            answer: 2,
            explanation: "All of them are set to the maximum, so their differences are lost."
        },
        {
            question: "A grey card reads red 0.8, green 0.5, blue 0.5. Using green as the reference, what is the red gain?",
            choices: ["1.6", "0.625", "0.3"],
            answer: 1,
            explanation: "0.5 / 0.8 = 0.625."
        },
        {
            question: "What does a neutral grey have equal amounts of?",
            choices: ["Only red", "Red, green and blue", "Only blue"],
            answer: 1,
            explanation: "That is what neutral means."
        },
        {
            question: "Why adjust saturation last?",
            choices: ["Earlier edits change how strong the colours look", "Saturation does nothing in video", "It is the quickest control"],
            answer: 0,
            explanation: "Set the foundation first, then fine-tune."
        }
    ]
};
