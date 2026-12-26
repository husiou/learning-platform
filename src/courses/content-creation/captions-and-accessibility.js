// Basics, unit 4, lesson 4: captions vs subtitles, open vs closed, what to include, and why. Definitions follow
// university and vendor accessibility guides (USU, Stanford, 3Play). "WCAG requires captions, not subtitles" is a
// vendor claim and is not repeated as fact. Checked in tests/content-creation-unit4-facts.test.js.
export const captionsAndAccessibility = {
    slug: "captions-and-accessibility",
    title: "Captions and accessibility",
    summary: "Captions, subtitles and SDH, open and closed captions, what a good caption includes beyond speech, and who benefits.",
    minutes: 26,
    sections: [
        {
            heading: "Captions and subtitles are not the same",
            blocks: [
                {
                    type: "choice", id: "pretest-cc", pretest: true,
                    question: "Before we explain it: a viewer cannot hear the audio at all. Which text would help them most?",
                    choices: [
                        "Subtitles that carry only the spoken words",
                        "A description in the video's caption box",
                        "Captions that include sounds, not only speech"
                    ],
                    answer: 2,
                    feedback: [
                        "Subtitles usually leave out non-speech sound, because they assume the viewer can hear.",
                        "A description helps with context, but it is not synchronised to what is happening.",
                        ""
                    ],
                    explanation: "Captions are written for people who cannot hear the audio, so they include meaningful sounds too."
                },
                "In the United States, captions and subtitles mean different things, although other countries often use the words interchangeably. Captions are a text version of the dialogue for viewers who cannot hear the audio. They also include sound effects, music and who is speaking. Subtitles assume the viewer can hear, so they usually carry only the words, often as a translation.",
                "There is a middle kind, called SDH, subtitles for the deaf and hard of hearing. It is written like subtitles, with a language translation if needed, but also includes sounds and speaker names. Platforms sometimes label these files inconsistently, so check what a file actually contains.",
                {
                    type: "choice", id: "which-is-which",
                    question: "A text track includes \"[door slams]\" and \"MAYA:\" before a line. What is it?",
                    choices: [
                        "Plain subtitles",
                        "Captions, since it has sounds and speaker names",
                        "A transcript with no timing"
                    ],
                    answer: 1,
                    feedback: [
                        "Plain subtitles would not include the sound or speaker label.",
                        "",
                        "A transcript is not synchronised to the video, and this track is."
                    ],
                    explanation: "Sound descriptions and speaker names are what separate captions from subtitles."
                }
            ]
        },
        {
            heading: "Open and closed",
            blocks: [
                "Closed captions are a separate track that the viewer can switch on or off. Open captions are burned into the picture, so everyone sees them and no one can turn them off. Short-video apps often use open captions, because many people watch with the sound off and a burned-in style looks the same everywhere.",
                "Each has a trade-off. Closed captions can be restyled or switched to another language by the viewer, and the text can be searched. Open captions look the same on every device, but they cannot be changed, and they can clash with the app's interface, so check the safe zone from the last lesson.",
                {
                    type: "choice", id: "open-closed",
                    question: "You post to an app where videos autoplay without sound. Which option makes sure everyone sees the words?",
                    choices: [
                        "Upload a separate caption file only",
                        "Burn the captions into the picture",
                        "Put the words in the description"
                    ],
                    answer: 1,
                    feedback: [
                        "A separate track only helps if the viewer turns it on, and some apps do not offer that.",
                        "",
                        "The description is easy to miss and is not timed to the speech."
                    ],
                    explanation: "Open captions are part of the picture, so they cannot be missed or turned off."
                },
                {
                    type: "fill", id: "closed-word",
                    question: "Captions that a viewer can switch on or off are called what kind of captions? (one word)",
                    answers: ["closed"],
                    hint: "The opposite of open.",
                    explanation: "Closed captions are a separate track the viewer controls."
                }
            ]
        },
        {
            heading: "What a good caption includes",
            blocks: [
                "Include every sound that matters to understanding: [applause], [phone buzzing], [tense music]. Name the speaker when it is not clear on screen. Do not describe sounds the viewer can see, and do not add so many that the speech is crowded out. Keep spelling and punctuation correct, and caption the words that were said, not a tidied-up version.",
                "Do not rely on colour alone to show who is speaking. A viewer who cannot tell the colours apart loses the information, and a label or position works better. Make sure the text is high enough in contrast, as in the first lesson of this unit.",
                {
                    type: "choice", id: "include-sound",
                    question: "In a scene, a loud crash is heard off screen and the characters react. What should the captions show?",
                    choices: [
                        "[loud crash]",
                        "Nothing, because it is not speech",
                        "A long description of the crashing object"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A deaf viewer would not know why everyone reacts.",
                        "Keep it short. A brief label gives the information without crowding the speech."
                    ],
                    explanation: "Include sounds that explain what happens, in a few words."
                }
            ]
        },
        {
            heading: "Who benefits, and what a transcript is not",
            blocks: [
                "Captions are essential for people who are deaf or hard of hearing, and useful for anyone watching with the sound off, in a noisy place, or in a second language. A transcript, which is plain text of the words, helps too, but on its own it is not a replacement: accessibility guidance says the text needs to be synchronised with the video.",
                {
                    type: "choice", id: "transcript-enough",
                    question: "You provide a text transcript below a video, but no captions. Is that a full replacement for captions?",
                    choices: [
                        "Yes, the words are all there",
                        "Yes, as long as it is correct",
                        "No, a transcript is not synchronised with the video"
                    ],
                    answer: 2,
                    feedback: [
                        "The words are there, but viewers cannot follow them in time with the picture.",
                        "Accuracy is not the point here. Timing is missing.",
                        ""
                    ],
                    explanation: "Captions are timed to the video, which a plain transcript is not."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Using subtitles where captions are needed. Leaving out meaningful sounds. Using colour alone for speaker names. Burning in captions that sit under the app's buttons. Relying on a transcript alone. Assuming a platform's auto-captions meet an accessibility requirement."
                }
            ]
        }
    ],
    recap: [
        "Captions give dialogue plus meaningful sounds and speaker names, for viewers who cannot hear. Subtitles usually carry only the words, often as a translation. SDH sits between them.",
        "Closed captions can be switched on or off. Open captions are burned into the picture.",
        "Open captions suit silent autoplay. Closed captions can be restyled and searched.",
        "Include sounds that matter, in a few words, and name speakers when unclear. Do not rely on colour alone.",
        "A transcript is not a full replacement for captions, because it is not synchronised with the video."
    ],
    quiz: [
        {
            question: "What extra information do captions include compared with subtitles?",
            choices: ["A translation into another language", "The video's title and date", "Sound effects, music and speaker names"],
            answer: 2,
            explanation: "They are written for viewers who cannot hear the audio."
        },
        {
            question: "What does SDH stand for?",
            choices: ["Standard definition high-contrast", "Subtitles for the deaf and hard of hearing", "Synchronised dialogue handling"],
            answer: 1,
            explanation: "It adds sounds and speaker names to subtitles."
        },
        {
            question: "What are open captions?",
            choices: ["Captions burned into the picture", "Captions the viewer can switch off", "Captions that appear only in the description"],
            answer: 0,
            explanation: "Everyone sees them, and no one can turn them off."
        },
        {
            question: "Which is a benefit of closed captions?",
            choices: ["The viewer can restyle them or change the language", "They look identical on every device", "They can never overlap the app's buttons"],
            answer: 0,
            explanation: "A separate track gives the viewer control."
        },
        {
            question: "Why do short-video creators often burn in captions?",
            choices: ["Apps forbid caption files", "Burned-in text uses less storage", "Many viewers watch with the sound off"],
            answer: 2,
            explanation: "Burned-in words are visible even when the audio is muted."
        },
        {
            question: "Which caption is best for an off-screen doorbell the characters react to?",
            choices: ["(no caption)", "[doorbell rings]", "[a bell with a chime that sounds twice, quite shrill]"],
            answer: 1,
            explanation: "A short label gives the information without crowding the speech."
        },
        {
            question: "Why avoid using colour alone to show who is speaking?",
            choices: ["Colour makes captions load slowly", "Some viewers cannot tell the colours apart", "Colour is not allowed on captions"],
            answer: 1,
            explanation: "A label or position works for everyone."
        },
        {
            question: "Why is a plain transcript not a full replacement for captions?",
            choices: ["It is not synchronised with the video", "It has fewer words than captions", "It is always wrong"],
            answer: 0,
            explanation: "Captions are timed to the picture."
        },
        {
            question: "Who benefits from captions?",
            choices: ["Only viewers who are deaf", "Only viewers who speak another language", "Deaf viewers, and anyone watching without sound"],
            answer: 2,
            explanation: "Many hearing viewers use them too."
        }
    ]
};
