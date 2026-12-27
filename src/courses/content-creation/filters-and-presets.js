// Basics, unit 6, lesson 1 (practice last): filters and presets. What a preset does and how to use it with judgement; no formulas.
export const filtersAndPresets = {
    slug: "filters-and-presets",
    title: "Filters and presets",
    summary: "What a filter or preset really does to your clips, how strength works, and when one helps and when it makes a shot worse.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "What a preset is",
            blocks: [
                "A filter, preset or look is a saved set of adjustments, some mix of brightness, contrast, colour and sometimes grain, applied together with one click. It saves you rebuilding the same look every time.",
                "The catch is that a preset does not look at your clip. It applies the same recipe to whatever you give it. A preset made for sunny, well-lit footage can crush a dark clip to black or blow out a bright one. So treat a preset as a starting point on footage that is already corrected, not as a fix.",
                "Most editors give a preset a strength slider. It works like opacity: it mixes the original with the fully graded version. Lowering the strength is usually the quickest way to make a look feel natural, and a look at around half strength often keeps its character without looking heavy-handed.",
                {
                    type: "choice", id: "preset-fix",
                    question: "A clip is badly underexposed. Will a preset fix it?",
                    choices: [
                        "Yes, any preset fixes exposure",
                        "Yes, at full strength",
                        "No, a preset is a style, not a repair"
                    ],
                    answer: 2,
                    feedback: [
                        "A preset applies the same recipe to every clip and does not look at yours.",
                        "A stronger preset on a dark clip usually crushes it further.",
                        ""
                    ],
                    explanation: "Correct the clip first, then apply a look on top."
                },
                "Pick one look for the whole video and keep it, because a different filter on every clip makes it feel stitched together. Check the look at the start, middle and end of each clip, since lighting changes inside a shot. Watch faces: strong colour shifts push skin towards orange, green or grey, and viewers notice. If skin looks wrong, lower the strength or fix the white balance first.",
                {
                    type: "choice", id: "preset-consistent",
                    question: "You use a different preset on every clip. What is the likely result?",
                    choices: [
                        "The video feels more professional",
                        "The video feels stitched together",
                        "Nothing changes"
                    ],
                    answer: 1,
                    feedback: [
                        "A consistent look is what feels professional.",
                        "",
                        "Viewers notice the look changing from shot to shot."
                    ],
                    explanation: "Pick one look and keep it."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-strength-sweep", title: "Sweep the strength",
                    brief: "Apply a preset to a clip and slowly raise its strength from zero to full. Stop where it looks best, and note where that was.",
                    rules: ["One clip, one preset", "Move strength from zero to full, slowly", "Note the strength you would actually use"],
                    lookFor: ["Did you find a strength that feels natural?", "Is that lower than full strength?"]
                },
                {
                    type: "make", id: "make-one-look", title: "One look, three clips",
                    brief: "Take three clips shot in different light. Apply the same preset to all three, then adjust each one's strength so the three still look like they belong together. Check the faces in each.",
                    rules: [
                        "Three clips in different light, one preset",
                        "Adjust strength per clip, not the preset itself",
                        "Check skin tone in every clip",
                        "Watch the three cut together"
                    ],
                    lookFor: ["Do the three clips look like they belong together?", "Do the faces still look natural in each?"],
                    push: "Try a look that is almost invisible, and see whether you still notice it is there.",
                    reflect: {
                        question: "What needed the most adjusting?",
                        options: [
                            { label: "The darkest clip", next: "Dark clips take presets badly. Try lowering the strength there, or brighten it a little first." },
                            { label: "Skin tones", next: "Faces are the best check. Lower strength, or fix the white balance, before anything else." },
                            { label: "Nothing, it all matched", next: "Try footage from a very different time of day, and see how far one preset can stretch." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A preset is a saved recipe. It does not look at your clip, so it is a style, not a fix.",
        "Strength mixes the original with the look. Lower it to feel natural.",
        "Pick one look for the whole video, and check faces."
    ],
    quiz: [
        {
            question: "What is a preset?",
            choices: ["A kind of transition", "A saved set of adjustments applied in one click", "A camera setting"],
            answer: 1,
            explanation: "It applies the same recipe to whatever you give it."
        },
        {
            question: "What does a lower strength do?",
            choices: ["Mixes more of the original back in", "Makes the clip shorter", "Removes the audio"],
            answer: 0,
            explanation: "It is like opacity for the look."
        },
        {
            question: "Why check faces after applying a look?",
            choices: ["Faces change shape", "Presets only affect faces", "Strong colour shifts push skin to odd colours"],
            answer: 2,
            explanation: "Viewers notice wrong skin tones quickly."
        }
    ]
};
