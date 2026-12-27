// Basics, unit 3, lesson 3 (practice last): reading a waveform to cut on a sound. No millisecond arithmetic.
export const readingAWaveform = {
    slug: "reading-a-waveform",
    title: "Reading a waveform",
    summary: "See where sounds start so you can land a cut on a hit, then try it on a clap.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "What the shape shows",
            blocks: [
                "A waveform draws sound as a shape along the timeline. Left to right is time, and the height is how loud the sound is at that moment. A drum hit or a clap shows as a sudden tall spike, called a transient. Quiet passages look flat and thin. Because it lines up with your clips, you can see where a sound happens without playing it.",
                "To make a cut feel caused by a hit, land it on the very start of the spike, not its peak. The ear notices the start of a sound. A cut a few frames after it feels late, and a cut slightly before can feel like anticipation, which is sometimes what you want.",
                "A zoomed-out waveform hides detail, and a zoomed-in one can tempt you to over-fix. Zoom in to place the cut, then zoom out and play it. The waveform is a guide. The final judge is how it sounds at normal speed.",
                {
                    type: "choice", id: "spike-where",
                    question: "Where do you land a cut so it feels caused by a drum hit?",
                    choices: [
                        "On its tallest point",
                        "Well after it ends",
                        "On the start of the spike"
                    ],
                    answer: 2,
                    feedback: [
                        "The ear notices where the sound begins, not where it peaks.",
                        "That feels late and disconnected from the hit.",
                        ""
                    ],
                    explanation: "The start of the sound is what the ear catches."
                },
                {
                    type: "choice", id: "wave-height",
                    question: "On a waveform, what does the height of the shape show?",
                    choices: [
                        "How high the pitch is",
                        "How loud the sound is",
                        "How long the clip is"
                    ],
                    answer: 1,
                    feedback: [
                        "Height is loudness, not pitch. A high note and a low note can look equally tall.",
                        "",
                        "Length is the horizontal direction, not the height."
                    ],
                    explanation: "Taller means louder. Left to right is time."
                },
                {
                    type: "choice", id: "trust-ears",
                    question: "The waveform looks right but the cut sounds late when you play it. What do you trust?",
                    choices: [
                        "The shape of the waveform",
                        "Your ears at normal speed",
                        "Neither, and leave it"
                    ],
                    answer: 1,
                    feedback: [
                        "The waveform is a guide, not the final judge.",
                        "",
                        "If it sounds late, it is late."
                    ],
                    explanation: "A viewer hears it playing, so judge it playing."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-cut-on-clap", title: "Cut on the clap",
                    brief: "Film yourself doing something with a clear sound, like a clap, a door shut or a cup set down. Put the clip on a timeline with the waveform showing and cut to a second shot exactly on the start of the sound. Then move the cut a few frames late and compare.",
                    rules: [
                        "A clear, sharp sound in the clip",
                        "Zoom the timeline in to place the cut",
                        "Version one: cut at the very start of the spike. Version two: a few frames later",
                        "Judge both by playing at normal speed"
                    ],
                    push: "Try cutting a tiny bit before the sound and decide when that feels right, as anticipation.",
                    reflect: {
                        question: "What did you notice?",
                        options: [
                            { label: "The late cut felt wrong straight away", next: "That is how sharp your ear is for sync. Try it with a softer sound, like a hand wipe, and see what you can tolerate." },
                            { label: "I could barely tell the difference", next: "Quick sounds hide small shifts, but try it with a drum hit, which is sharper." },
                            { label: "The early cut felt better", next: "Anticipation can feel punchy, especially for impacts. Try just a frame or two early." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A waveform shows loudness over time. A hit is a tall spike called a transient.",
        "Land a cut on the start of the spike, not its peak, and zoom in to place it.",
        "The waveform is a guide. Play it at normal speed and trust your ears."
    ],
    quiz: [
        {
            question: "What does a drum hit look like on a waveform?",
            choices: ["A sudden tall spike", "A flat line", "A smooth curve"],
            answer: 0,
            explanation: "This is called a transient."
        },
        {
            question: "Where should a cut land to feel caused by a hit?",
            choices: ["On the peak", "After the sound fades", "On the start of the spike"],
            answer: 2,
            explanation: "The ear notices the start of a sound."
        },
        {
            question: "What does height on a waveform show?",
            choices: ["Pitch", "Length", "Loudness"],
            answer: 2,
            explanation: "Taller is louder."
        },
        {
            question: "Why zoom out and play after placing a cut zoomed in?",
            choices: ["The waveform changes shape", "The final judge is how it sounds at normal speed", "To make the file smaller"],
            answer: 1,
            explanation: "Zoom to place the cut, then judge it playing."
        }
    ]
};
