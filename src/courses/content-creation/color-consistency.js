// Basics, unit 6, lesson 3: matching shots so a sequence looks like one film. Brightness gain = target / current is a
// simplified model (real editors work in nonlinear colour spaces), and the lesson says so. Checked in
// tests/content-creation-unit6-facts.test.js.
export const colorConsistency = {
    slug: "color-consistency",
    title: "Colour consistency",
    summary: "How to match clips shot at different times, so a sequence looks like one film: a reference clip, scopes, adjustment layers and skin tones.",
    minutes: 26,
    sections: [
        {
            heading: "Why shots drift",
            blocks: [
                {
                    type: "choice", id: "pretest-match", pretest: true,
                    question: "Before we explain it: two clips of the same person were shot an hour apart, and the second looks cooler and darker. What most likely happened?",
                    choices: [
                        "The editing app changed the file",
                        "The viewer's eyes are tired",
                        "The light changed, or the camera chose different settings"
                    ],
                    answer: 2,
                    feedback: [
                        "The file does not change by itself between clips.",
                        "The difference is in the pictures, not the viewer.",
                        ""
                    ],
                    explanation: "Daylight shifts through the day, and automatic camera settings can change from shot to shot."
                },
                "Shots from the same scene often differ in brightness and colour. Daylight moves, clouds pass, and a camera on automatic can pick different exposure or white balance from one take to the next. Cut those shots together and the picture seems to jump, even when the cut itself is perfect.",
                "Consistency does not mean every clip must be the same. It means the differences should not distract. Viewers forgive a change of place, but not one skin tone that flips between orange and grey.",
                {
                    type: "choice", id: "drift-cause",
                    question: "Which is the most likely cause of a visible brightness jump between two neighbouring shots?",
                    choices: [
                        "The timeline track was renamed",
                        "The camera exposed each take differently",
                        "The project frame rate changed"
                    ],
                    answer: 1,
                    feedback: [
                        "Track names are only labels.",
                        "",
                        "Frame rate affects motion, not brightness."
                    ],
                    explanation: "Automatic exposure or changing light is the usual reason."
                }
            ]
        },
        {
            heading: "Match to a reference",
            blocks: [
                "Pick one good clip as the reference, and match the others to it. Put two clips side by side, or flip between them, and compare brightness, colour and skin. A scope is more reliable than your eyes for brightness, because the eye adapts quickly.",
                "A simple way to think of a brightness match is as a gain: gain = target / current. If the reference averages 0.5 and another clip averages 0.4, multiplying by 0.5 / 0.4 = 1.25 brings it into line. Real editors work in more complicated colour spaces and have more controls, so treat this as a model of the idea, then adjust by eye and by scope.",
                {
                    type: "trace", id: "gain-trace",
                    question: "Your reference clip averages 0.5 brightness. Work out the gain that would bring each of the other clips to 0.5, to two decimal places. The first row is done.",
                    columns: ["Clip", "Average", "Gain"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["A", "0.5", "1"],
                        ["B", "0.4", { answer: "1.25" }],
                        ["C", "0.625", { answer: "0.8" }],
                        ["D", "0.25", { answer: "2" }]
                    ],
                    hint: "gain = 0.5 / average.",
                    explanation: "0.5 / 0.4 = 1.25, 0.5 / 0.625 = 0.8, and 0.5 / 0.25 = 2. A gain above 1 brightens the clip, and a gain below 1 darkens it."
                },
                {
                    type: "fill", id: "gain-fill",
                    question: "The reference averages 0.6 and another clip averages 0.45. What gain matches it? Give it to two decimal places.",
                    answers: ["1.33"],
                    hint: "0.6 / 0.45.",
                    explanation: "0.6 / 0.45 = 1.333, so about 1.33. A big gain, such as 2, can bring up noise, so reshoot or pick another clip if you can."
                }
            ]
        },
        {
            heading: "Tools for keeping it together",
            blocks: [
                "Correct each clip on its own first, then apply the look to all of them at once. Many editors have an adjustment layer: a clip-like layer that sits above the footage and applies its effects to everything below it. Put your look on one adjustment layer, and every clip under it gets the same treatment, which is faster and keeps them consistent.",
                "Skin tone is the best check. Flick through the clips and watch the faces. If skin shifts, fix that before anything else. Then check the whole sequence once on a phone, because the colour and brightness there can differ from your editing screen.",
                {
                    type: "choice", id: "adjust-layer",
                    question: "You want one look applied evenly to all 30 clips in a sequence. What is the easiest way?",
                    choices: [
                        "Copy the look onto each clip, one at a time",
                        "An adjustment layer above all the clips",
                        "Apply it to the first clip only"
                    ],
                    answer: 1,
                    feedback: [
                        "That works, but it is slow, and changing it later means 30 edits.",
                        "",
                        "Only the first clip would change."
                    ],
                    explanation: "One adjustment layer can be changed in one place later."
                },
                {
                    type: "choice", id: "skin-first",
                    question: "When matching shots, what should you check first?",
                    choices: [
                        "Whether skin tones stay steady across clips",
                        "That every clip has the same file name pattern",
                        "That the audio is the same level"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "File names matter for organizing, but not for picture matching.",
                        "Audio levels are a separate task."
                    ],
                    explanation: "Viewers notice changes in skin tone more than almost anything else."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Matching by eye on a screen that is too bright. Applying a look before correcting each clip. Fixing a very dark clip with a huge gain, which brings up noise. Letting skin tone drift. Forgetting to check on a phone. Making every clip identical when some difference is natural."
                }
            ]
        }
    ],
    recap: [
        "Shots drift because daylight moves and automatic cameras choose different settings.",
        "Match clips to one good reference, using scopes as well as your eyes.",
        "As a model, brightness gain = target / current. 0.5 / 0.4 = 1.25. Large gains bring up noise.",
        "Correct each clip, then put the look on an adjustment layer above them all.",
        "Skin tone is the best consistency check. Check the whole thing on a phone."
    ],
    quiz: [
        {
            question: "Why do neighbouring shots sometimes look different in brightness?",
            choices: ["The editor chooses a random brightness", "Clips fade over time", "Changing light or automatic camera settings"],
            answer: 2,
            explanation: "Automatic exposure and daylight both shift."
        },
        {
            question: "What is a reference clip?",
            choices: ["The first clip on the timeline", "The clip with the most audio", "A good clip the others are matched to"],
            answer: 2,
            explanation: "It sets the target for the rest."
        },
        {
            question: "The reference averages 0.5 and a clip averages 0.4. What gain matches it?",
            choices: ["0.8", "1.25", "0.1"],
            answer: 1,
            explanation: "0.5 / 0.4 = 1.25."
        },
        {
            question: "The reference averages 0.5 and a clip averages 0.8. What gain matches it?",
            choices: ["0.625", "1.6", "0.3"],
            answer: 0,
            explanation: "0.5 / 0.8 = 0.625."
        },
        {
            question: "What does a gain above 1 do?",
            choices: ["Brightens the clip", "Darkens the clip", "Leaves it unchanged"],
            answer: 0,
            explanation: "It multiplies each value by more than 1."
        },
        {
            question: "Why can a big gain, such as 2, cause problems?",
            choices: ["It always changes the frame rate", "It deletes audio", "It brings up noise in dark footage"],
            answer: 2,
            explanation: "Noise in dark areas is amplified along with the picture."
        },
        {
            question: "What is an adjustment layer?",
            choices: ["A new audio track", "A layer whose effects apply to all clips below it", "A file format"],
            answer: 1,
            explanation: "One look on one layer covers many clips."
        },
        {
            question: "Why check skin tones across clips?",
            choices: ["Skin tones decide the frame rate", "Viewers notice skin colour changes quickly", "They decide the export format"],
            answer: 1,
            explanation: "A shift between orange and grey stands out."
        },
        {
            question: "Why check the sequence on a phone?",
            choices: ["Colour and brightness there can differ from your screen", "Phones show the project settings", "Phones fix the colour for you"],
            answer: 0,
            explanation: "Most viewers watch on a phone."
        }
    ]
};
