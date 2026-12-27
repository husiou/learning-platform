// Basics, unit 4, lesson 4 (practice last): captions, subtitles, SDH, open and closed captions, and who benefits.
export const captionsAndAccessibility = {
    slug: "captions-and-accessibility",
    title: "Captions and accessibility",
    summary: "Captions, subtitles and SDH, open and closed captions, and what a good caption includes, then make a clip that works on mute.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "The kinds of text",
            blocks: [
                "In the United States, captions and subtitles mean different things, though other countries often use the words interchangeably. Captions are a text version of the dialogue for viewers who cannot hear, and they include sound effects, music and who is speaking. Subtitles assume the viewer can hear, so they usually carry only the words, often as a translation. SDH, subtitles for the deaf and hard of hearing, sits in the middle: subtitle-style with sounds and speaker names added. Platforms label these inconsistently, so check what a file actually contains.",
                "Closed captions are a separate track the viewer can switch on or off. Open captions are burned into the picture, so everyone sees them and no one can turn them off. Short-video apps often use open captions, because many people watch with the sound off and a burned-in style looks the same everywhere. Closed captions can be restyled or switched to another language, while open ones look the same on every device but cannot be changed and can clash with the app's interface.",
                {
                    type: "choice", id: "open-closed",
                    question: "A viewer wants to switch the captions off. Which kind lets them?",
                    choices: [
                        "Open captions",
                        "Neither can be switched",
                        "Closed captions"
                    ],
                    answer: 2,
                    feedback: [
                        "Open captions are burned into the picture, so no one can turn them off.",
                        "Closed captions are a separate track that can be switched.",
                        ""
                    ],
                    explanation: "Closed captions are a separate track. Open captions are part of the picture."
                },
                "A good caption includes every sound that matters to understanding, like [applause] or [tense music], and names the speaker when it is not clear on screen. It captions the words that were said, not a tidied-up version, and keeps spelling and punctuation correct. Do not rely on colour alone to show who is speaking, because some viewers cannot tell the colours apart. Use a label or position as well.",
                {
                    type: "choice", id: "good-caption",
                    question: "Which should a caption for deaf and hard-of-hearing viewers include?",
                    choices: [
                        "Only the spoken words",
                        "Meaningful sounds, like [applause], and who is speaking",
                        "Only a description of what the picture shows"
                    ],
                    answer: 1,
                    feedback: [
                        "Words alone leave out sounds that matter.",
                        "",
                        "The viewer can already see the picture."
                    ],
                    explanation: "Captions carry sounds and speakers as well as words."
                },
                "Captions are essential for people who are deaf or hard of hearing, and useful for anyone watching with the sound off, in a noisy place, or in a second language. A transcript, plain text of the words, helps but is not a replacement on its own, because accessibility guidance says the text needs to be synchronised with the video.",
                {
                    type: "choice", id: "transcript-enough",
                    question: "You provide a plain transcript but no captions. Is that enough for accessibility?",
                    choices: [
                        "Yes, a transcript is the same as captions",
                        "No, the text should be synchronised with the video",
                        "Yes, as long as it is long"
                    ],
                    answer: 1,
                    feedback: [
                        "A transcript is not timed to the video, so it is not the same.",
                        "",
                        "Length does not decide it. Being timed with the video does."
                    ],
                    explanation: "A transcript helps, but captions are timed to the video."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-works-on-mute", title: "A clip that works on mute",
                    brief: "Make a 15 second clip with speech and at least two sounds that matter, like a laugh, a door or music. Add captions so someone watching with the sound off understands everything. Then watch it muted, start to finish.",
                    rules: [
                        "Speech plus at least two meaningful sounds",
                        "Captions with sound labels like [laughs] where they matter",
                        "Name the speaker if there is more than one",
                        "Watch the whole thing muted and fix anything unclear"
                    ],
                    lookFor: ["Do you understand the whole clip with the sound off?", "Does every sound that matters have a label?"],
                    push: "Try open captions burned in, then closed captions, and decide which suits where you post.",
                    reflect: {
                        question: "What did watching on mute teach you?",
                        options: [
                            { label: "Some sounds mattered more than I thought", next: "That is the point. List the sounds in your clip and ask of each whether a viewer would miss it." },
                            { label: "My captions covered something in the picture", next: "Check the safe zone from the last lesson and move captions clear of what matters." },
                            { label: "It worked well already", next: "Try a clip with much more going on, and see which sounds you need to label." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Captions carry sounds and speakers as well as words. Subtitles assume the viewer can hear, and SDH sits between.",
        "Closed captions can be switched off. Open captions are burned into the picture.",
        "A transcript alone is not enough. The text should be synchronised with the video."
    ],
    quiz: [
        {
            question: "A viewer is deaf. What should captions add besides words?",
            choices: ["Sounds and who is speaking", "A translation", "A transcript"],
            answer: 0,
            explanation: "Captions are for viewers who cannot hear."
        },
        {
            question: "You burn captions into the picture. What are they called?",
            choices: ["Closed captions", "A transcript", "Open captions"],
            answer: 2,
            explanation: "Everyone sees them and no one can turn them off."
        },
        {
            question: "You use only colour to show who is speaking. What goes wrong?",
            choices: ["Colours cost extra", "Captions cannot have colour", "Some viewers cannot tell the colours apart"],
            answer: 2,
            explanation: "Use a label or position as well."
        },
        {
            question: "A viewer is in a noisy place with the sound off. What helps them most?",
            choices: ["A transcript only", "Captions", "Higher volume"],
            answer: 1,
            explanation: "Accessibility guidance says the text needs to be synchronised."
        }
    ]
};
