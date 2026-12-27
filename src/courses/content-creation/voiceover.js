// Basics, unit 7, lesson 3 (practice last): recording a clean voiceover. Habits that matter; no words-per-minute or distance arithmetic.
export const voiceover = {
    slug: "voiceover",
    title: "Voiceover",
    summary: "Write a script that fits, sit the right distance from the microphone, record room tone, and record takes you can cut.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "A clean voiceover",
            blocks: [
                "Write the script to fit the time you have. Read it aloud at a natural speed and time yourself, rather than guessing, because people speak at different speeds. Leave a little space for pauses, since a script that exactly fills the time feels rushed.",
                "Sound gets quieter with distance, but the room's noise does not care where you stand. Move back and the voice drops while the noise stays, so the recording gets noisier relative to the voice. Speaking close to the microphone is the cheapest way to get a clean recording. Do not go too close, though: breath and the popping sounds from letters like p and b cause thumps called plosives. A pop filter, or about a hand's width of distance and speaking slightly across the microphone, reduces them.",
                {
                    type: "choice", id: "mic-distance",
                    question: "Why speak close to the microphone?",
                    choices: [
                        "It makes the room quieter",
                        "It removes plosives",
                        "The voice beats the room noise"
                    ],
                    answer: 2,
                    feedback: [
                        "The room's noise stays the same wherever you stand.",
                        "Being very close makes plosives worse, not better.",
                        ""
                    ],
                    explanation: "The voice gets louder against the same noise, which is a cleaner recording."
                },
                "Every space has a sound of its own, called room tone: the hum and air that is there even when nobody speaks. Record around ten seconds of silence in the same place, because noise reduction tools learn from it, and you can use it to fill gaps after cutting.",
                "Record in short takes. Read a sentence or a phrase, pause, and do it again if it was wrong, instead of stopping mid-sentence. Start each take after a beat of silence so you can cut cleanly, and say it the way you would say it to a friend. If you stumble, stop and re-record from the start of that sentence.",
                {
                    type: "choice", id: "room-tone-use",
                    question: "What is room tone useful for?",
                    choices: [
                        "Making your voice louder",
                        "Filling gaps after cuts",
                        "Adding music"
                    ],
                    answer: 1,
                    feedback: [
                        "Room tone is silence, not volume.",
                        "",
                        "It is the sound of the empty room, not music."
                    ],
                    explanation: "It keeps gaps from going dead silent, and shows tools what to remove."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-voiceover", title: "Record a clean voiceover",
                    brief: "Write a short script for a 20 to 30 second video, and record it as a voiceover. Record room tone first, speak close but not too close, and record in short takes you can cut together.",
                    rules: [
                        "A short script, timed by reading it aloud",
                        "Ten seconds of room tone before you start",
                        "Short takes, each starting after a beat of silence",
                        "Cut the best takes together, and listen on a phone speaker"
                    ],
                    lookFor: ["Does the voice sound the same all the way through?", "Are your cuts between takes hard to hear?"],
                    push: "Record it again the way you would tell a friend, and compare the two.",
                    reflect: {
                        question: "What was hardest to get right?",
                        options: [
                            { label: "Sounding natural", next: "Record as if talking to a friend. Short takes help, since each one is a fresh start." },
                            { label: "Avoiding pops and thumps", next: "Try speaking slightly across the microphone, or add a pop filter, and move a hand's width back." },
                            { label: "Cutting the takes together", next: "Starting each take after a beat of silence makes the cuts clean. Fill any gap with room tone." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Time your script by reading it aloud, and leave room for pauses.",
        "Speak close to the microphone, but not so close that plosives thump.",
        "Record room tone, and record in short takes you can cut."
    ],
    quiz: [
        {
            question: "Your script may be too long for the video. How do you check?",
            choices: ["Count the letters", "Read it aloud and time it", "Assume it fits"],
            answer: 1,
            explanation: "People speak at different speeds."
        },
        {
            question: "Your voiceover has thumps on p and b. What are they?",
            choices: ["Plosives", "Room tone", "Clipping"],
            answer: 0,
            explanation: "A pop filter or a little distance reduces them."
        },
        {
            question: "You cut a gap in a voiceover and it goes dead silent. What helps?",
            choices: ["More music", "A louder mix", "Room tone"],
            answer: 2,
            explanation: "Record about ten seconds of it in the same place."
        }
    ]
};
