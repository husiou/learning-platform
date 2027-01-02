// Advanced, unit 4, lesson 1 (practice last): grading as a creative step after correction, and trusting scopes over a screen.
export const colorGradingAndScopes = {
    slug: "color-grading-and-scopes",
    title: "Color grading and scopes",
    summary: "Correct first, then give the video a look on purpose, and use a scope to check what your eyes and screen can fool you about.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Correct, then grade",
            blocks: [
                "Colour correction makes footage look right: balanced exposure, neutral whites, natural skin. Colour grading gives it a look on purpose: warmer for a cosy feel, cooler and darker for tension, faded for a memory. The order matters. Grade on top of footage that is not corrected, and every shot fights you.",
                "Your eyes and your screen are not reliable judges. Your eyes adjust to what they have been looking at, and screens differ in brightness and colour, so a look that seems right on your laptop can be too dark on a phone. A scope is a graph of the picture that does not change with your screen. The most useful is the waveform, which plots the brightness of the picture from dark to bright across the frame.",
                {
                    type: "choice", id: "correct-first",
                    question: "You want a warm, faded look across a sequence of mismatched shots. What do you do first?",
                    choices: [
                        "Correct each shot, then add the look",
                        "Add the look, then correct each shot",
                        "Skip correction, because grading covers it"
                    ],
                    answer: 0,
                    feedback: ["", "A look on top of uncorrected shots gives different results on each one.", "Grading does not fix mismatched exposure, so the shots still will not match."],
                    explanation: "Correcting first gives a consistent base, so one look works on every shot."
                },
                "On a waveform, the bottom is black and the top is white. If the trace is squashed against the top, the highlights are blown out and have no detail left. If it is squashed against the bottom, the shadows are crushed. A healthy picture usually uses most of the range without piling against either end. Check it while you grade, and trust it when your eyes are unsure.",
                {
                    type: "choice", id: "scope-clipped",
                    question: "The waveform is flat against the top edge. What does that mean?",
                    choices: [
                        "The brightest parts are blown out",
                        "The shadows are crushed",
                        "The colours are too cool"
                    ],
                    answer: 0,
                    feedback: ["", "Crushed shadows would show against the bottom edge.", "A waveform of brightness says nothing about warm or cool."],
                    explanation: "The top is white, so a trace flat against it means no detail is left in the bright areas."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-grade", title: "Three looks from one clip",
                    brief: "Take one well-exposed clip. Correct it, then grade it three different ways for three different moods, such as cosy, tense and nostalgic. Check each on the waveform, and watch all three on your phone.",
                    rules: [
                        "Correct the clip first, so the base looks natural",
                        "Three different grades, each for a mood you can name",
                        "Check each on the waveform, with no blown highlights or crushed shadows",
                        "Watch all three on a phone as well as your computer"
                    ],
                    lookFor: ["Can someone guess the mood of each look without being told?", "Does each look hold up on your phone as well as your main screen?"],
                    push: "Grade one look for a scene you have filmed, and use the scope to match a second shot to it.",
                    reflect: {
                        question: "What changed the mood the most?",
                        options: [
                            { label: "Warm or cool colour", next: "Colour temperature is the fastest mood change. Try pushing it only slightly, because a subtle shift often feels more natural than a strong one." },
                            { label: "Brightness and contrast", next: "Darker and punchier reads as tension, and lighter and softer as calm. Use the waveform to keep it from crushing or blowing out." },
                            { label: "Faded or saturated colour", next: "Lower colour feels like memory, high colour like energy. Try lowering saturation slowly, and stop where the skin still looks alive." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Correct first, then grade. Correction makes footage look right, and grading gives it a look on purpose.",
        "Your eyes and your screen can mislead you. A waveform shows brightness from dark to bright, whatever screen you use.",
        "A trace flat against the top means blown highlights, and flat against the bottom means crushed shadows."
    ],
    quiz: [
        {
            question: "Your grade looks great on your laptop but dark on a friend's phone. What do you do?",
            choices: ["Check a scope and other screens", "Make it a lot darker", "Ignore what the phone shows"],
            answer: 0,
            explanation: "Screens differ, so check brightness on a scope and look on more than one device."
        },
        {
            question: "The waveform is piled against the bottom. What is the likely problem?",
            choices: ["Crushed shadows", "Blown highlights", "Too much blue"],
            answer: 0,
            explanation: "The bottom is black, so a trace squashed there means no shadow detail."
        },
        {
            question: "Your shots do not match, and you want one look across them. What is the best first step?",
            choices: ["Correct them to a consistent base", "Add the look to each and see", "Make them all black and white"],
            answer: 0,
            explanation: "A consistent base lets one look work on every shot."
        },
        {
            question: "Which is grading, not correcting?",
            choices: ["Making a scene look faded and nostalgic", "Fixing a blue tint on a white wall", "Brightening an underexposed face"],
            answer: 0,
            explanation: "Grading is a creative choice of look, and correcting fixes what looks wrong."
        }
    ]
};
