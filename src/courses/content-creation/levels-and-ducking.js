// Basics, unit 7, lesson 2 (practice last): balancing voice and music, ducking, and loudness. By ear; no decibel ratios.
export const levelsAndDucking = {
    slug: "levels-and-ducking",
    title: "Levels, balance and ducking",
    summary: "Where voice and music should sit, how ducking lowers music under speech, and why platforms turn loud audio down.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Balance and ducking",
            blocks: [
                "In most videos the voice is the main thing and the music supports it. Set the voice so it is clear and comfortable, with room to spare below the ceiling, and set background music well below it, so it is clearly behind the speaker. Guides give different exact numbers, so use them as a starting point and then trust your ears on headphones and a phone speaker.",
                "Ducking lowers the music while someone speaks and raises it again in the pauses. Most editors can do it automatically, using the voice track to control the music. The important setting is how far the music drops. A small drop keeps the music present, and a bigger one makes the voice stand out more but is more noticeable.",
                {
                    type: "choice", id: "duck-purpose",
                    question: "What does ducking do?",
                    choices: [
                        "Makes the voice louder than the ceiling",
                        "Removes the music for good",
                        "Lowers the music while someone speaks, and raises it again after"
                    ],
                    answer: 2,
                    feedback: [
                        "Nothing can go above the ceiling without clipping.",
                        "Ducking only lowers it for a while.",
                        ""
                    ],
                    explanation: "The music comes back in the pauses, so it stays part of the video."
                },
                "Peak level only tells you how high the loudest instant goes. It does not tell you how loud a video feels overall. Many platforms measure overall loudness and turn anything louder than their target down. So making your video louder than the platform expects gains nothing, and you may lose the natural ups and downs for no reason.",
                {
                    type: "choice", id: "loud-platform",
                    question: "You make your video as loud as possible. What often happens on a platform?",
                    choices: [
                        "It plays louder than every other video",
                        "The platform turns it down, so the extra loudness gains nothing",
                        "It is rejected"
                    ],
                    answer: 1,
                    feedback: [
                        "Many platforms level everything to a target.",
                        "",
                        "A loud video is not rejected, just turned down."
                    ],
                    explanation: "Aim for a clear mix, not the loudest one."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-duck-music", title: "Duck the music under your voice",
                    brief: "Record or take a clip of yourself speaking for 15 to 20 seconds with pauses. Lay a music track under it, set the voice and music so the voice is clearly on top, then duck the music while you speak so it rises in the pauses.",
                    rules: [
                        "A voice clip with real pauses, and a music track under it",
                        "Voice clear, music clearly behind it",
                        "Duck the music while you speak, by hand or automatically",
                        "Listen on headphones and a phone speaker"
                    ],
                    lookFor: ["Can you follow every word, even on a phone speaker?", "Does the music come back smoothly in the pauses?"],
                    push: "Try a deeper duck and a lighter one, and pick the one that keeps the music present without fighting the voice.",
                    reflect: {
                        question: "What did you notice about the duck?",
                        options: [
                            { label: "A small duck was enough", next: "A subtle duck keeps the music alive. Check you can still follow every word on a phone speaker." },
                            { label: "I needed a deeper duck", next: "A bigger duck helps busy music. Try a quieter or simpler track too, so you need less." },
                            { label: "The music jumped in the pauses", next: "Slow the raise-up so it eases back in, instead of popping up." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "The voice leads and the music supports it. Use ears on a phone speaker as well as headphones.",
        "Ducking lowers the music while someone speaks and raises it again in the pauses.",
        "Louder than the platform's target gains nothing, because it gets turned down."
    ],
    quiz: [
        {
            question: "Which should be clearer in a talking video?",
            choices: ["The music", "The voice", "They should be equal"],
            answer: 1,
            explanation: "The music supports the voice."
        },
        {
            question: "When does ducked music come back up?",
            choices: ["In the pauses", "Never", "Only at the end"],
            answer: 0,
            explanation: "It rises again when the voice stops."
        },
        {
            question: "Why not make a video as loud as possible?",
            choices: ["Loud videos are rejected", "It makes the file bigger", "Many platforms turn loud audio down"],
            answer: 2,
            explanation: "The extra loudness gains nothing."
        }
    ]
};
