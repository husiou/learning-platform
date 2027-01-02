// Advanced, unit 4, lesson 4 (practice last): mixing so speech is clear on a phone speaker and earbuds, and why louder is not better.
export const mixingForPhonesAndLoudness = {
    slug: "mixing-for-phones-and-loudness",
    title: "Mixing for phones and loudness",
    summary: "Make speech clear on a phone speaker and earbuds, and learn why making a mix as loud as possible does not help.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Mix for where it will be heard",
            blocks: [
                "Most of your audience will hear your video on a phone speaker or earbuds, not on good speakers. A phone speaker is small and weak at low sounds. Deep bass barely comes through, while speech and high sounds do. A mix that sounds full on your speakers can vanish on a phone, with the voice buried under music.",
                "So put the voice first. Keep speech clearly above the music and the effects, and check it on a phone speaker and on earbuds as well as your headphones. If you can understand every word on a phone at a normal volume, the mix works. If not, lower the music or effects, or cut the low sounds that are masking the voice.",
                {
                    type: "choice", id: "phone-check",
                    question: "Your mix sounds great on headphones. What should you do before posting?",
                    choices: [
                        "Play it on a phone speaker too",
                        "Turn everything up",
                        "Add more bass"
                    ],
                    answer: 0,
                    feedback: ["", "Louder does not fix a mix where the voice is buried.", "Phone speakers are weak at bass, so more bass makes the voice harder to hear."],
                    explanation: "Many people listen on a phone, so check it there."
                },
                "Loudness also works differently from what you might expect. Many platforms measure how loud a video is and turn it down if it is louder than their target, so pushing your mix as loud as possible gains you nothing, and squashing it to get there can make it sound flat and harsh. Aim for a clear, consistent mix with room to breathe, leave some headroom, and let the platform do the rest. Keep the level steady from start to end, so viewers do not reach for the volume.",
                {
                    type: "choice", id: "louder-better",
                    question: "You squash your whole mix to be as loud as possible. What is the likely result?",
                    choices: [
                        "It sounds flat and gets turned down",
                        "It sounds louder than everyone else",
                        "It sounds clearer and bigger"
                    ],
                    answer: 0,
                    feedback: ["", "Many platforms turn loud audio down to a target, so the extra loudness is lost.", "Squashing removes the difference between loud and quiet, which usually hurts clarity."],
                    explanation: "Extra loudness is often removed, and the harshness stays."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-phone-mix", title: "A mix that works on a phone",
                    brief: "Take a 30-second clip with speech, music and at least two sound effects. Mix it on headphones, then test it on a phone speaker and earbuds, and fix what disappears. Make sure the level stays steady from start to end.",
                    rules: [
                        "A clip with speech, music and at least two effects",
                        "Mix it on headphones first, then test on a phone speaker and on earbuds",
                        "Every word of speech is clear on the phone at a normal volume",
                        "A steady level from start to end, with no sudden loud or quiet jumps"
                    ],
                    lookFor: ["Can you understand every word on the phone speaker?", "Do you reach for the volume at any point while it plays?"],
                    push: "Make a second version squashed to be as loud as possible, and compare it with the first one.",
                    reflect: {
                        question: "What did the phone test change?",
                        options: [
                            { label: "Music was too loud under speech", next: "That is the most common fix. Lower the music under the voice, or use ducking, so speech stays clear." },
                            { label: "Effects were too quiet", next: "Small effects can vanish on a phone. Raise them a little, and try trimming the low part of the sound that phones cannot play anyway." },
                            { label: "Nothing, it worked first time", next: "Try a harder test: play it quietly in a noisy room, and see if the speech still holds up." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Most people listen on a phone speaker or earbuds, so mix for those: voice first, clear above the music and effects.",
        "Check the mix on a phone speaker and earbuds as well as headphones, and fix whatever disappears.",
        "Louder is not better: many platforms turn loud audio down, and squashing a mix to be loud makes it flat. Keep a steady level with headroom."
    ],
    quiz: [
        {
            question: "Your voice is hard to hear on a phone, but fine on headphones. What is a likely cause?",
            choices: ["Music or bass is masking the voice", "The video is too short", "The picture is dark"],
            answer: 0,
            explanation: "Phone speakers are weak at bass, so music and low sounds can bury the voice."
        },
        {
            question: "Your video starts quiet and gets much louder. What do viewers do?",
            choices: ["Reach for the volume", "Enjoy the variety", "Watch longer"],
            answer: 0,
            explanation: "A steady level avoids making viewers adjust the volume."
        },
        {
            question: "You want your video to be louder than others. What is the catch?",
            choices: ["Platforms may turn it down", "Louder videos are not allowed", "Nobody can hear louder audio"],
            answer: 0,
            explanation: "Many platforms adjust loudness to a target, so the extra loudness is removed."
        },
        {
            question: "Where should the voice sit in your mix?",
            choices: ["Clearly above the music and effects", "Just under the music", "At the same level as everything"],
            answer: 0,
            explanation: "If viewers cannot understand the words, the rest does not matter."
        }
    ]
};
