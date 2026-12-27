// Basics, unit 7, lesson 3: writing to time, microphone distance, room tone and recording takes.
// Recomputed independently in tests/content-creation-unit7-facts.test.js.
// Worth checking: about 150 words per minute as a planning pace comes from industry guides (common figures run 140 to 160);
// level falling 6 dB per doubling of distance is the free-field inverse distance law, and rooms with hard walls bend it.
export const voiceover = {
    slug: "voiceover",
    title: "Voiceover",
    summary: "Writing a script that fits the time you have, how far from the microphone to sit and why, recording a few seconds of room tone, and recording takes you can cut.",
    minutes: 26,
    sections: [
        {
            heading: "Writing to time",
            blocks: [
                {
                    type: "choice", id: "pretest-wpm", pretest: true,
                    question: "Before we explain it: you have a 40-second video and want a voiceover over all of it. Roughly how many words can you fit at a comfortable speaking pace?",
                    choices: [
                        "About 400 words",
                        "About 20 words",
                        "About 100 words"
                    ],
                    answer: 2,
                    feedback: [
                        "That would need about 10 words every second.",
                        "That would be one word every two seconds, far slower than speech.",
                        ""
                    ],
                    explanation: "A comfortable pace is around 150 words a minute, which is two and a half words a second."
                },
                "People speak at different speeds, but a useful planning pace for a voiceover is about 150 words per minute. That is 60 divided by 150, which is 0.4 seconds per word. Guides give anywhere from about 140 to 160, and slower is better for complicated ideas, so treat 150 as a starting estimate and then time a real read-through.",
                "To fit a video, turn the time into words: words = seconds x words per minute / 60. A 40-second video at 150 words per minute has room for 40 x 150 / 60 = 100 words. Leave a little space for pauses, because a script that exactly fills the time feels rushed.",
                {
                    type: "trace", id: "wpm-trace",
                    question: "At 150 words per minute, work out how many words fit in each length. The first row is done.",
                    columns: ["Video length (s)", "Words that fit"],
                    rowLabels: ["Short", "Medium", "Long", "Longest"],
                    rows: [
                        ["20", "50"],
                        ["30", { answer: "75" }],
                        ["40", { answer: "100" }],
                        ["60", { answer: "150" }]
                    ],
                    hint: "Words = seconds x 150 / 60, which is 2.5 words a second.",
                    explanation: "30 x 2.5 = 75. 40 x 2.5 = 100. 60 x 2.5 = 150."
                },
                {
                    type: "fill", id: "wpm-fill",
                    question: "A script has 90 words and you read it at 180 words per minute. How many seconds does it take?",
                    answers: ["30", "30 s", "30s", "30 seconds"],
                    hint: "Seconds = words x 60 / words per minute.",
                    explanation: "90 x 60 / 180 = 30 seconds."
                },
                {
                    type: "choice", id: "wpm-pause",
                    question: "Your 30-second video has a script of exactly 75 words, read at 150 words a minute with no pauses. Why is that risky?",
                    choices: [
                        "75 words is too many for 30 seconds",
                        "There is no space to breathe or to let a visual land",
                        "Speech can only be recorded at 120 words per minute"
                    ],
                    answer: 1,
                    feedback: [
                        "75 words fits 30 seconds exactly at that pace. The problem is that nothing is left over.",
                        "",
                        "There is no such limit on speaking speed."
                    ],
                    explanation: "A script that fills the time exactly leaves no pauses. Aim a little under, say 65 to 70 words."
                }
            ]
        },
        {
            heading: "Microphone distance",
            blocks: [
                {
                    type: "choice", id: "pretest-dist", pretest: true,
                    question: "Before we explain it: you move twice as far from the microphone. What happens to the level of your voice at the microphone?",
                    choices: [
                        "It drops by about 2 dB",
                        "It drops by about 6 dB",
                        "It stays the same, because the microphone adjusts"
                    ],
                    answer: 1,
                    feedback: [
                        "That is too small. Each doubling costs more than that.",
                        "",
                        "A fixed microphone does not adjust. The signal really gets weaker."
                    ],
                    explanation: "In open space, every time you double the distance the level falls by about 6 dB. Real rooms bend that rule, but it is a good guide."
                },
                "Sound spreads out as it travels, so it gets quieter with distance. In open space, the level falls by about 6 dB each time the distance doubles. As a formula, the change in dB is 20 x log10 of the new distance over the old distance. Moving from 10 cm to 20 cm costs 6 dB, to 40 cm costs 12 dB, and to 80 cm costs 18 dB.",
                "Why it matters: the room noise does not care where you stand. If the voice drops by 12 dB because you moved back, the noise stays the same, so the signal-to-noise ratio from the first section gets 12 dB worse. Speaking close to the microphone is the cheapest way to raise SNR.",
                {
                    type: "trace", id: "dist-trace",
                    question: "A voice measures 0 dB when the microphone is 10 cm away. Work out its level at each distance, to the nearest dB. The first row is done.",
                    columns: ["Distance (cm)", "Level (dB)"],
                    rowLabels: ["Close", "Double", "Four times", "Eight times"],
                    rows: [
                        ["10", "0"],
                        ["20", { answer: "-6" }],
                        ["40", { answer: "-12" }],
                        ["80", { answer: "-18" }]
                    ],
                    hint: "Each doubling of distance is -6 dB.",
                    explanation: "20 cm is one doubling (-6), 40 cm is two (-12), 80 cm is three (-18)."
                },
                {
                    type: "choice", id: "dist-snr",
                    question: "You record at 10 cm with an SNR of 36 dB, then move to 40 cm with the same room noise. About what is the SNR now?",
                    choices: [
                        "About 24 dB",
                        "About 36 dB",
                        "About 48 dB"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The voice got quieter and the noise did not, so the SNR changed.",
                        "Moving away can only make the voice quieter relative to the noise."
                    ],
                    explanation: "40 cm is two doublings, which costs 12 dB of voice. The noise is unchanged, so 36 - 12 = 24 dB."
                },
                "Do not go too close either. Very close, breath and the popping sounds from letters like p and b hit the microphone and cause thumps called plosives. A pop filter, or a hand's width of distance and speaking slightly across the microphone, reduces them."
            ]
        },
        {
            heading: "Room tone and takes",
            blocks: [
                "Every space has a sound of its own, called room tone: the hum, hiss and air that is there even when nobody speaks. Record 10 seconds or so of silence in the same place and position, because noise reduction tools use it to learn what to remove, and you can use it to fill gaps after cutting. If you cut breaths and pauses out of a recording, absolute silence between words sounds more unnatural than a little room tone.",
                {
                    type: "choice", id: "roomtone",
                    question: "Why record some room tone (a few seconds of silence) at the start?",
                    choices: [
                        "It makes the video longer to help the algorithm",
                        "It stops the microphone from clipping",
                        "Noise reduction can learn the noise from it, and it can fill gaps"
                    ],
                    answer: 2,
                    feedback: [
                        "Length is not the goal, and room tone is not added for that.",
                        "Clipping comes from recording too loud, not from silence.",
                        ""
                    ],
                    explanation: "A clean sample of the noise lets the tool remove it, and matching room tone hides edits."
                },
                "Record in short takes. Read a sentence or a short phrase, pause, and do it again if it was wrong, instead of stopping mid-sentence. Begin each take after a beat of silence so you can cut cleanly, and say the line the same way you would say it to a friend. If you stumble, stop and re-record from the start of that sentence, since a clean sentence is easier to edit than one stitched from pieces.",
                {
                    type: "fill", id: "take-fill",
                    question: "A 90-second voiceover is recorded as takes of about 15 seconds each. About how many takes is that, at minimum, if every take is used once?",
                    answers: ["6", "six"],
                    hint: "90 divided by 15.",
                    explanation: "90 / 15 = 6 takes. In practice you will record more, because some will need repeating."
                },
                {
                    type: "choice", id: "take-choice",
                    question: "You stumble halfway through a sentence. What is the better move?",
                    choices: [
                        "Keep going and plan to fix it with noise reduction",
                        "Speak faster to make up the lost time",
                        "Pause, then re-read the whole sentence from the start"
                    ],
                    answer: 2,
                    feedback: [
                        "Noise reduction removes background noise, not fumbled words.",
                        "Rushing leads to more mistakes and a flat delivery.",
                        ""
                    ],
                    explanation: "A clean full sentence cuts together far more easily than a patched one."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Writing a script that exactly fills the time with no pauses. Sitting far from the microphone and then boosting a noisy recording. Speaking right into the microphone so letters pop. Recording no room tone. Stopping mid-sentence and splicing. Judging a voiceover only on headphones."
                }
            ]
        }
    ],
    recap: [
        "About 150 words per minute is a planning pace, which is 0.4 seconds per word. Words that fit = seconds x 150 / 60, so 40 seconds holds about 100 words.",
        "Leave room for pauses: aim a little under the time.",
        "In open space the level falls about 6 dB each time the distance doubles, so 10, 20, 40 and 80 cm are 0, -6, -12 and -18 dB.",
        "Room noise does not change with distance, so moving back lowers the signal-to-noise ratio. Record close, but not so close that p and b pop.",
        "Record room tone, and record short takes, re-reading a sentence from its start."
    ],
    quiz: [
        {
            question: "How long does one word take at 150 words per minute?",
            choices: ["0.15 seconds", "0.4 seconds", "1.5 seconds"],
            answer: 1,
            explanation: "60 / 150 = 0.4."
        },
        {
            question: "About how many words fit in 20 seconds at 150 words per minute?",
            choices: ["50", "20", "150"],
            answer: 0,
            explanation: "20 x 2.5 = 50."
        },
        {
            question: "About how many words fit in 60 seconds at 150 words per minute?",
            choices: ["150", "60", "15"],
            answer: 0,
            explanation: "150 words a minute is 150 words in 60 seconds."
        },
        {
            question: "A 60-word script is read at 120 words per minute. How long does it take?",
            choices: ["60 seconds", "120 seconds", "30 seconds"],
            answer: 2,
            explanation: "60 x 60 / 120 = 30."
        },
        {
            question: "You double your distance from the microphone. About how much quieter is your voice?",
            choices: ["12 dB", "6 dB", "3 dB"],
            answer: 1,
            explanation: "Each doubling costs about 6 dB."
        },
        {
            question: "How many dB lower is the level at 80 cm than at 10 cm?",
            choices: ["6 dB", "18 dB", "70 dB"],
            answer: 1,
            explanation: "10 to 80 is three doublings, so 3 x 6 = 18."
        },
        {
            question: "Why does moving away from the microphone make the recording noisier overall?",
            choices: ["The room noise does not drop, but the voice does", "Microphones add noise when you are far", "The voice gets louder"],
            answer: 0,
            explanation: "The voice falls and the noise stays, so SNR gets worse."
        },
        {
            question: "What causes a thump on words with p and b?",
            choices: ["Too much room tone", "The video frame rate", "A burst of air hitting the microphone"],
            answer: 2,
            explanation: "These are plosives. A pop filter or a little distance helps."
        },
        {
            question: "What is room tone?",
            choices: ["A music effect", "A kind of microphone", "The sound of the space when nobody speaks"],
            answer: 2,
            explanation: "It is the hum, hiss and air of the room."
        },
        {
            question: "What is a good way to recover from a stumble?",
            choices: ["Keep going and fix it later", "Re-read the sentence from its start", "Delete the whole recording"],
            answer: 1,
            explanation: "A clean sentence is easy to cut in."
        }
    ]
};
