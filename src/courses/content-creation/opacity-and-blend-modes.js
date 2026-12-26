// Basics, unit 5, lesson 2: opacity as a weighted average, and the Multiply, Screen and Overlay blend modes.
// Formulas follow standard references (Multiply a*b, Screen 1-(1-a)(1-b)); implementations of Overlay vary.
// All values are 0 to 1 brightness. Checked in tests/content-creation-unit5-facts.test.js.
export const opacityAndBlendModes = {
    slug: "opacity-and-blend-modes",
    title: "Opacity and blend modes",
    summary: "What opacity really does to each pixel, and how Multiply, Screen and Overlay combine two layers, with the numbers.",
    minutes: 28,
    sections: [
        {
            heading: "Opacity is a weighted average",
            blocks: [
                {
                    type: "choice", id: "pretest-opacity", pretest: true,
                    question: "Before we explain it: a white overlay at 50 percent opacity sits over a black background. What do you expect to see?",
                    choices: [
                        "Pure white",
                        "Pure black",
                        "Mid grey"
                    ],
                    answer: 2,
                    feedback: [
                        "White would show only at 100 percent opacity.",
                        "Black would show only if the overlay were fully transparent.",
                        ""
                    ],
                    explanation: "At 50 percent, half of the colour comes from the overlay and half from the background, so white and black average to grey."
                },
                "Brightness can be written as a number from 0, black, to 1, white. When a layer has opacity alpha, shown as a number from 0 to 1, each pixel of the result is a mix: result = alpha x top + (1 - alpha) x bottom. At alpha 1 you see only the top, at alpha 0 only the bottom, and at 0.5 an even average.",
                {
                    type: "trace", id: "alpha-trace",
                    question: "Work out the brightness of the result from the formula. The first row is done.",
                    columns: ["Top", "Bottom", "Opacity", "Result"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", "0", "0.5", "0.5"],
                        ["1", "0.2", "0.25", { answer: "0.4" }],
                        ["0.8", "0.2", "0.5", { answer: "0.5" }],
                        ["0.6", "0.4", "1", { answer: "0.6" }]
                    ],
                    hint: "result = opacity x top + (1 - opacity) x bottom.",
                    explanation: "Row 2: 0.25 x 1 + 0.75 x 0.2 = 0.25 + 0.15 = 0.4. Row 3: 0.5 x 0.8 + 0.5 x 0.2 = 0.5. Row 4: at full opacity you see only the top, 0.6."
                },
                {
                    type: "fill", id: "alpha-fill",
                    question: "A layer with brightness 0.9 sits at 0.1 opacity over a background of brightness 0.3. What is the brightness of the result? Give it to two decimal places.",
                    answers: ["0.36"],
                    hint: "0.1 x 0.9 + 0.9 x 0.3.",
                    explanation: "0.1 x 0.9 = 0.09 and 0.9 x 0.3 = 0.27. The sum is 0.36, much closer to the background."
                }
            ]
        },
        {
            heading: "Blend modes",
            blocks: [
                "Opacity always averages the two layers. A blend mode changes the rule for combining them. The two basic ones, in the same 0 to 1 scale, are Multiply and Screen.",
                "Multiply gives top x bottom. Because both are at most 1, the result is never brighter than either layer, so it darkens. White (1) leaves the other layer unchanged, and black (0) gives black. Screen gives 1 - (1 - top) x (1 - bottom). It is the opposite: it never darkens, black leaves the other layer unchanged, and white gives white.",
                {
                    type: "trace", id: "blend-trace",
                    question: "Work out Multiply and Screen for each pair of brightness values. The first row is done.",
                    columns: ["Top", "Bottom", "Multiply", "Screen"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["0.5", "0.5", "0.25", "0.75"],
                        ["0.5", "0.6", { answer: "0.3" }, { answer: "0.8" }],
                        ["1", "0.3", { answer: "0.3" }, { answer: "1" }],
                        ["0", "0.7", { answer: "0" }, { answer: "0.7" }]
                    ],
                    hint: "Multiply: top x bottom. Screen: 1 - (1 - top) x (1 - bottom).",
                    explanation: "Row 2: 0.5 x 0.6 = 0.3, and 1 - 0.5 x 0.4 = 0.8. Row 3: white multiplied leaves 0.3, but screening with white gives 1. Row 4: multiplying by black gives 0, and screening with black leaves 0.7."
                },
                {
                    type: "choice", id: "which-mode",
                    question: "You have a light-leak clip shot on a black background and want only its glow added to your footage. Which blend mode fits?",
                    choices: [
                        "Multiply",
                        "Screen",
                        "A lower opacity only"
                    ],
                    answer: 1,
                    feedback: [
                        "Multiply would darken the footage, and the black background would turn the picture black.",
                        "",
                        "Lower opacity fades the black background in too, and dims the whole picture."
                    ],
                    explanation: "Screen leaves the picture unchanged where the overlay is black and brightens it where the overlay glows."
                }
            ]
        },
        {
            heading: "Overlay, and using these well",
            blocks: [
                "Overlay combines the two: it multiplies where the bottom layer is dark and screens where it is light, which boosts contrast while keeping mid-grey about neutral. Apps implement the exact curve slightly differently, so the same mode can look a little different in two editors.",
                "Use Multiply for shadows, vignettes and textures, Screen for light effects such as flares and smoke on black, and Overlay for contrast and grain. Then control the strength with opacity. Check the result on the whole clip, because the effect depends on what is behind it, which changes from shot to shot.",
                {
                    type: "choice", id: "darken-pick",
                    question: "You want a dark texture, such as paper grain, to darken your footage without brightening anything. Which mode makes sense?",
                    choices: [
                        "Screen",
                        "Multiply",
                        "It does not matter"
                    ],
                    answer: 1,
                    feedback: [
                        "Screen can only brighten or leave things unchanged.",
                        "",
                        "The two modes behave in opposite directions."
                    ],
                    explanation: "Multiply never makes a pixel brighter."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Using Screen with an overlay that is not on black. Using Multiply on a layer that is mostly white and expecting an effect. Judging a blend on one frame. Using the same mode and strength across very different shots. Assuming two editors give the same Overlay."
                }
            ]
        }
    ],
    recap: [
        "Opacity is a weighted average: result = opacity x top + (1 - opacity) x bottom, on a 0 to 1 brightness scale.",
        "Multiply = top x bottom and never brightens. White leaves the other layer alone, and black gives black.",
        "Screen = 1 - (1 - top) x (1 - bottom) and never darkens. Black leaves the other layer alone, and white gives white.",
        "Overlay multiplies in the dark and screens in the light, and varies slightly between apps.",
        "Use Screen for light effects on black, Multiply for shadows and textures, and opacity for strength."
    ],
    quiz: [
        {
            question: "What is the result of a white layer at 50 percent opacity over black, on a 0 to 1 scale?",
            choices: ["0.5", "1", "0"],
            answer: 0,
            explanation: "0.5 x 1 + 0.5 x 0 = 0.5."
        },
        {
            question: "A layer with brightness 0.8 at 0.25 opacity sits over a background of 0.4. What is the result?",
            choices: ["0.6", "0.45", "0.5"],
            answer: 2,
            explanation: "0.25 x 0.8 + 0.75 x 0.4 = 0.2 + 0.3 = 0.5."
        },
        {
            question: "What does Multiply do to a pixel?",
            choices: ["Never darkens it", "Always turns it grey", "Never brightens it"],
            answer: 2,
            explanation: "Both values are at most 1, so their product is at most either one."
        },
        {
            question: "What is Multiply of 0.5 and 0.8?",
            choices: ["0.9", "0.4", "0.65"],
            answer: 1,
            explanation: "0.5 x 0.8 = 0.4."
        },
        {
            question: "What is Screen of 0.5 and 0.8?",
            choices: ["0.9", "0.4", "1.3"],
            answer: 0,
            explanation: "1 - (0.5 x 0.2) = 1 - 0.1 = 0.9."
        },
        {
            question: "What does Screen do with a black layer?",
            choices: ["Leaves the other layer unchanged", "Turns everything black", "Turns everything white"],
            answer: 0,
            explanation: "1 - (1 - 0) x (1 - b) = b."
        },
        {
            question: "Which blend mode suits a flare shot on a black background?",
            choices: ["Multiply", "Normal at 100 percent", "Screen"],
            answer: 2,
            explanation: "The black drops out, and only the bright parts add light."
        },
        {
            question: "How does Overlay behave?",
            choices: ["It always screens", "It multiplies darks and screens lights", "It always multiplies"],
            answer: 1,
            explanation: "That boosts contrast, and mid-grey stays about neutral."
        },
        {
            question: "Why might Overlay look different in two editors?",
            choices: ["Overlay is only in one editor", "The exact formula varies by implementation", "Editors disable it on export"],
            answer: 1,
            explanation: "Check the result in the app you export from."
        }
    ]
};
