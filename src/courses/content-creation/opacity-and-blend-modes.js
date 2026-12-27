// Basics, unit 5, lesson 2 (practice last): opacity and blend modes by what they do to the picture, not the formulas.
export const opacityAndBlendModes = {
    slug: "opacity-and-blend-modes",
    title: "Opacity and blend modes",
    summary: "What opacity does, and how Multiply, Screen and Overlay change how two layers combine, then try them on your own footage.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "Opacity and blend modes",
            blocks: [
                "Opacity mixes two layers like a dimmer. At full opacity you see only the top layer, at zero only the one below, and in between an even mix. It always averages the two layers.",
                "A blend mode changes the rule for combining them. Multiply darkens: it can never be brighter than either layer, white leaves the other layer alone, and black gives black. Screen is the opposite and only lightens: black leaves the other layer alone, and white gives white. Overlay combines the two: it darkens dark areas and lightens light ones, which boosts contrast.",
                {
                    type: "choice", id: "multiply-effect",
                    question: "You lay a texture over your clip and want it to only darken the picture. Which mode?",
                    choices: [
                        "Screen",
                        "Normal at full opacity",
                        "Multiply"
                    ],
                    answer: 2,
                    feedback: [
                        "Screen only lightens.",
                        "That just covers the clip.",
                        ""
                    ],
                    explanation: "Multiply never gets brighter than either layer, so it darkens."
                },
                "Use Multiply for shadows, vignettes and textures. Use Screen for light effects like flares and smoke filmed on black. Use Overlay for contrast and grain. Then control how strong it is with opacity. The effect depends on what is behind it, which changes from shot to shot, so check it across the whole clip. Apps draw the exact curves a little differently, so the same mode can look different in two editors.",
                {
                    type: "choice", id: "screen-use",
                    question: "You have a light-leak clip filmed on a black background. Which mode makes the black disappear and keeps only the light?",
                    choices: [
                        "Multiply",
                        "Screen",
                        "Overlay"
                    ],
                    answer: 1,
                    feedback: [
                        "Multiply would darken everything, including the picture.",
                        "",
                        "Overlay boosts contrast. It does not remove the black."
                    ],
                    explanation: "Screen leaves the other layer alone wherever the top layer is black."
                },
                {
                    type: "choice", id: "strength-control",
                    question: "A blend mode looks right but far too strong. What do you adjust?",
                    choices: [
                        "The layer's opacity",
                        "The track order",
                        "The clip length"
                    ],
                    answer: 1,
                    feedback: [
                        "Track order changes which layer is on top, not how strong the effect is.",
                        "",
                        "Length changes how long it lasts, not how strong."
                    ],
                    explanation: "Opacity is the strength control for any layer or blend."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-dim-mix", title: "Dim and mix",
                    brief: "Put one clip over another and slowly raise the top one from invisible to solid. Stop where it feels most natural, and note where that was.",
                    rules: ["Two clips on two tracks", "Move opacity from zero to full, slowly", "Find the setting you would actually use"],
                    lookFor: ["Can you point to the opacity you would actually use?", "Did you see both clips at some point, not just one?"]
                },
                {
                    type: "make", id: "make-blend-modes", title: "One overlay, three looks",
                    brief: "Take a clip and put a second layer on top, like a light leak, a texture, smoke or even a photo of a wall. Try the same overlay in Multiply, Screen and Overlay, change the opacity on each, and pick the one that looks best for the clip.",
                    rules: [
                        "One main clip, one overlay layer on top",
                        "Try Multiply, Screen and Overlay",
                        "Adjust opacity on each so none is too strong",
                        "Check the result across the whole clip, not just one frame"
                    ],
                    lookFor: ["Do you prefer one mode for this clip, and can you say why?", "Does it still look right across the whole clip?"],
                    push: "Stack two overlays in different modes and see whether the clip still looks natural.",
                    reflect: {
                        question: "Which mode suited your clip?",
                        options: [
                            { label: "Multiply", next: "Multiply is great for moody, darker looks and textures. Try a slightly lower opacity to keep detail." },
                            { label: "Screen", next: "Screen adds glow and light. Check it is not blowing out the brightest parts." },
                            { label: "Overlay", next: "Overlay adds punch and contrast. Check the skin tones or the sky still look natural." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Opacity mixes two layers like a dimmer. A blend mode changes the rule for combining them.",
        "Multiply darkens, Screen lightens, and Overlay boosts contrast.",
        "Use opacity to control strength, and check across the whole clip."
    ],
    quiz: [
        {
            question: "You want a vignette that only darkens the edges. Which mode?",
            choices: ["Multiply", "Screen", "Overlay"],
            answer: 0,
            explanation: "It never gets brighter than either layer."
        },
        {
            question: "You want smoke filmed on black to glow over your clip. Which mode?",
            choices: ["Multiply", "Normal", "Screen"],
            answer: 2,
            explanation: "Black leaves the other layer alone, and white gives white."
        },
        {
            question: "You want more punch from a grain layer. Which mode?",
            choices: ["Multiply", "Normal", "Overlay"],
            answer: 2,
            explanation: "It darkens dark areas and lightens light ones."
        },
        {
            question: "You stack two overlays and the clip looks muddy. What do you try first?",
            choices: ["Add a third overlay", "Lower their opacity", "Raise the volume"],
            answer: 1,
            explanation: "Opacity is the strength control."
        }
    ]
};
