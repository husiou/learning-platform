// Basics, unit 6, lesson 2 (practice last): basic colour correction in a sensible order. By eye and by scope; no formulas.
export const basicColorCorrection = {
    slug: "basic-color-correction",
    title: "Basic colour correction",
    summary: "Fix exposure, contrast, white balance and saturation in a sensible order, and use a scope to check, then fix a real clip.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "Correction comes before style",
            blocks: [
                "Colour correction means making footage look the way the scene did: correctly bright, with neutral whites and natural skin. Grading is the creative step after, where you give it a mood. Correct first, because a grade on top of a wrong picture only hides the problem.",
                "A common order is exposure, then contrast, then white balance, then saturation last. Exposure and contrast set the foundation, and changing them later disturbs everything after.",
                "A video scope draws the picture's brightness. If everything sits low, the clip is underexposed. If it presses against the top, it is overexposed. If it is a thin band in the middle, the picture looks flat and milky and needs more contrast, which you can add by setting the darkest and brightest points you want.",
                {
                    type: "choice", id: "correct-order",
                    question: "What do you do first when correcting a clip?",
                    choices: [
                        "Add saturation",
                        "Apply a style",
                        "Fix exposure and contrast"
                    ],
                    answer: 2,
                    feedback: [
                        "Saturation goes last, and gently.",
                        "A style on a wrong picture only hides the problem.",
                        ""
                    ],
                    explanation: "Exposure and contrast set the foundation."
                },
                "White balance makes things that should be neutral look neutral. A white wall should have equal red, green and blue. If it leans red, the picture is too warm. Many editors have an eyedropper: click something that should be white or grey, and the editor corrects to match. Saturation comes last and gently, since too little looks washed out and too much makes skin look sunburned.",
                {
                    type: "choice", id: "eyedropper",
                    question: "How do you quickly set white balance in most editors?",
                    choices: [
                        "Raise saturation until it looks right",
                        "Click something that should be neutral with the eyedropper",
                        "Lower the exposure"
                    ],
                    answer: 1,
                    feedback: [
                        "Saturation changes how strong colours are, not whether whites are neutral.",
                        "",
                        "Exposure changes brightness, not colour cast."
                    ],
                    explanation: "The eyedropper tells the editor what should be neutral."
                },
                {
                    type: "choice", id: "flat-scope",
                    question: "On a scope, the picture is a thin band in the middle. What does it need?",
                    choices: [
                        "More saturation",
                        "More contrast",
                        "A preset"
                    ],
                    answer: 1,
                    feedback: [
                        "Saturation changes colour strength, not how flat the brightness is.",
                        "",
                        "A preset is a style, not a repair."
                    ],
                    explanation: "A thin band means little difference between dark and light, so the picture looks flat."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-eyedropper", title: "Click to neutral",
                    brief: "Find a clip with a colour cast, like a warm indoor scene. Use the white balance eyedropper on something that should be white or grey, and compare before and after.",
                    rules: ["A clip with something white or grey in it", "Use the eyedropper once", "Toggle before and after a few times"],
                    lookFor: ["Does the white thing now look white?", "Does it look better than before, not just different?"]
                },
                {
                    type: "make", id: "make-correct-clip", title: "Correct a flat clip",
                    brief: "Take a clip that looks dark, milky or tinted. Correct it in order: exposure, contrast, white balance, then a touch of saturation. Compare before and after at each step.",
                    rules: [
                        "A clip that needs correcting, not a perfect one",
                        "Work in the order: exposure, contrast, white balance, saturation",
                        "Keep each step modest, and compare with the original",
                        "Check a face, if there is one, stays natural"
                    ],
                    lookFor: ["Is the picture clearly better than the original?", "Do the skin tones still look natural?"],
                    push: "Use a scope to check your result, and see whether it agrees with what your eyes said.",
                    reflect: {
                        question: "Which step changed the clip the most?",
                        options: [
                            { label: "Exposure", next: "That often sets the whole picture. Check the brightest parts have not blown out." },
                            { label: "Contrast", next: "Contrast gives punch. Check the darkest parts still hold detail." },
                            { label: "White balance", next: "Colour cast is easy to miss until it is fixed. Check skin looks natural." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Correct first, then grade. Order: exposure, contrast, white balance, saturation last.",
        "A scope shows brightness better than your eyes, and the eyedropper sets white balance.",
        "Keep each step modest, and compare with the original."
    ],
    quiz: [
        {
            question: "Why correct before grading?",
            choices: ["A grade on a wrong picture only hides the problem", "Grading is not allowed first", "It saves file space"],
            answer: 0,
            explanation: "Correction makes the footage look right, grading gives it a mood."
        },
        {
            question: "What does white balance fix?",
            choices: ["How loud the clip is", "How long it is", "A colour cast, so whites look neutral"],
            answer: 2,
            explanation: "Something white should have equal red, green and blue."
        },
        {
            question: "When do you adjust saturation?",
            choices: ["First", "Never", "Last, and gently"],
            answer: 2,
            explanation: "Too much makes skin look sunburned."
        }
    ]
};
