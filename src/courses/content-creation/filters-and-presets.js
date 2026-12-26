// Basics, unit 6, lesson 1: filters and presets as a mix between the original and a graded version, and when they fail.
// The strength slider is the same weighted average as opacity (see unit 5). Checked in
// tests/content-creation-unit6-facts.test.js.
export const filtersAndPresets = {
    slug: "filters-and-presets",
    title: "Filters and presets",
    summary: "What a filter or preset actually does to your clips, how strength works as a mix, and when one fixes a shot and when it makes it worse.",
    minutes: 26,
    sections: [
        {
            heading: "What a preset is",
            blocks: [
                {
                    type: "choice", id: "pretest-preset", pretest: true,
                    question: "Before we explain it: you apply the same filter at full strength to a bright clip and a very dark clip. What is most likely?",
                    choices: [
                        "They will look identical, because the filter is the same",
                        "Both will look exactly like the original",
                        "They will not look equally good, since it suits one more"
                    ],
                    answer: 2,
                    feedback: [
                        "The filter applies the same change, but each clip starts from a different place.",
                        "A filter at full strength does change the picture.",
                        ""
                    ],
                    explanation: "A filter applies the same adjustments to every clip, so its result depends on what each clip looked like before."
                },
                "A filter, preset or look is a saved set of adjustments: some mix of brightness, contrast, colour and sometimes grain, applied together with one click. It saves time because you do not rebuild the same look from scratch each time. Many editors implement it as a lookup table, called a LUT, which maps each input colour to an output colour.",
                "The catch is that a preset does not look at your clip. It applies the same recipe to whatever you give it. A preset made for sunny, well-exposed footage can crush a dark clip to black or blow out a bright one. So presets are best treated as a starting point, applied to footage that is already corrected, not as a fix.",
                {
                    type: "choice", id: "preset-order",
                    question: "Which order gives the most reliable result?",
                    choices: [
                        "Apply the look first, then try to correct the damage",
                        "Correct each clip's exposure and colour first, then apply the look",
                        "Skip correction, because the preset handles it"
                    ],
                    answer: 1,
                    feedback: [
                        "The look will have already pushed values around, so correcting afterwards is harder.",
                        "",
                        "A preset applies one recipe. It does not repair different exposures."
                    ],
                    explanation: "Correct first so the look starts from the same place on every clip."
                }
            ]
        },
        {
            heading: "Strength is a mix",
            blocks: [
                "Most editors give a preset a strength or intensity slider, from 0 to 100 percent. It works exactly like opacity from the overlays unit: the result is a weighted average of the original and the fully graded version. In symbols, result = strength x graded + (1 - strength) x original, on a 0 to 1 brightness scale.",
                "Lowering the strength is usually the quickest way to make a look feel natural. A look at 40 or 50 percent often keeps its character without looking heavy-handed.",
                {
                    type: "trace", id: "strength-trace",
                    question: "A pixel has brightness 0.4 in the original and 0.8 after the preset at full strength. Work out the result at each strength. The first row is done.",
                    columns: ["Strength (%)", "Result"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["0", "0.4"],
                        ["25", { answer: "0.5" }],
                        ["50", { answer: "0.6" }],
                        ["100", { answer: "0.8" }]
                    ],
                    hint: "strength x 0.8 + (1 - strength) x 0.4, with strength as a fraction.",
                    explanation: "At 25 percent: 0.25 x 0.8 + 0.75 x 0.4 = 0.2 + 0.3 = 0.5. At 50 percent it is exactly halfway, 0.6."
                },
                {
                    type: "fill", id: "strength-fill",
                    question: "A pixel is 0.5 in the original and 0.8 with the preset at full strength. What is its brightness at 60 percent strength? Give it to two decimal places.",
                    answers: ["0.68"],
                    hint: "0.6 x 0.8 + 0.4 x 0.5.",
                    explanation: "0.48 + 0.2 = 0.68."
                }
            ]
        },
        {
            heading: "Using them well",
            blocks: [
                "Pick one look for the whole video and keep it. A different filter on every clip makes the video feel stitched together. Check the look at the start, middle and end of each clip, because a preset can behave differently as the lighting changes inside a shot.",
                "Know what a filter can do to faces. Strong colour shifts push skin towards orange, green or grey, and viewers notice that quickly. If skin looks wrong, lower the strength or fix the white balance, the topic of the next lesson.",
                {
                    type: "choice", id: "skin-check",
                    question: "After applying a look, a person's skin has turned a strong orange. What should you do first?",
                    choices: [
                        "Add a second, stronger preset on top",
                        "Lower the strength, or fix the colour first",
                        "Leave it, since the look is consistent"
                    ],
                    answer: 1,
                    feedback: [
                        "Stacking looks piles up colour shifts and makes skin harder to fix.",
                        "",
                        "Consistent is not the same as natural. Viewers notice wrong skin tones quickly."
                    ],
                    explanation: "Skin is the colour viewers judge most easily, so protect it."
                },
                {
                    type: "choice", id: "one-look",
                    question: "A video uses five different filters on five clips from one event. What is the likely effect?",
                    choices: [
                        "It looks stitched together, not like one film",
                        "It looks more professional because of the variety",
                        "It loads more quickly on phones"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Variety without a plan reads as inconsistency, not polish.",
                        "Filters do not change loading speed in a way viewers notice."
                    ],
                    explanation: "A single look ties clips together."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Applying a preset at 100 percent without checking. Using it to fix bad exposure. Different filters on neighbouring clips. Pushing skin tones to orange or green. Stacking several presets. Judging the look on one frame, or on one screen only."
                }
            ]
        }
    ],
    recap: [
        "A preset is a saved set of adjustments. Many are lookup tables (LUTs) that map input colours to output colours.",
        "A preset applies the same recipe to every clip, so correct exposure and colour first, then apply the look.",
        "Strength is a mix: result = strength x graded + (1 - strength) x original.",
        "A lower strength often looks more natural. 25 percent between 0.4 and 0.8 gives 0.5.",
        "Use one look per video, and watch skin tones."
    ],
    quiz: [
        {
            question: "What is a preset or filter?",
            choices: ["A new clip added to the timeline", "A change to the frame rate", "A saved set of adjustments applied together"],
            answer: 2,
            explanation: "It bundles brightness, contrast, colour and more."
        },
        {
            question: "Why can one preset look good on one clip and bad on another?",
            choices: ["Presets only work on the first clip", "Presets change each time you play", "It applies one recipe to different starting points"],
            answer: 2,
            explanation: "It does not look at the footage."
        },
        {
            question: "What is the best order?",
            choices: ["Apply the look first, then correct", "Correct first, then apply the look", "Apply the look twice"],
            answer: 1,
            explanation: "Then the look starts from the same place on every clip."
        },
        {
            question: "An original pixel is 0.2 and the graded one is 0.6. What is it at 50 percent strength?",
            choices: ["0.4", "0.5", "0.3"],
            answer: 0,
            explanation: "0.5 x 0.6 + 0.5 x 0.2 = 0.4."
        },
        {
            question: "An original pixel is 0.4 and the graded one is 0.9. What is it at 20 percent strength?",
            choices: ["0.5", "0.58", "0.18"],
            answer: 0,
            explanation: "0.2 x 0.9 + 0.8 x 0.4 = 0.18 + 0.32 = 0.5."
        },
        {
            question: "What does a strength of 0 percent give?",
            choices: ["The fully graded clip", "A black frame", "The original clip"],
            answer: 2,
            explanation: "All of the weight is on the original."
        },
        {
            question: "What does a LUT do?",
            choices: ["Cuts a clip in two", "Maps input colours to output colours", "Adds captions"],
            answer: 1,
            explanation: "A lookup table stores the colour changes."
        },
        {
            question: "Why watch skin tones when you apply a look?",
            choices: ["Skin cannot be graded", "Viewers notice wrong skin colour quickly", "Looks only change the background"],
            answer: 1,
            explanation: "A strong shift toward orange or green looks wrong."
        },
        {
            question: "What is a good way to keep a video cohesive?",
            choices: ["Use one look for the whole video", "Use a new filter on each clip", "Apply the look at 200 percent"],
            answer: 0,
            explanation: "One look ties the clips together."
        }
    ]
};
