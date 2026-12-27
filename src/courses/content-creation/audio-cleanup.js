// Basics, unit 7, lesson 1 (practice last): clean, undistorted, understandable sound. By ear and by habit; no decibel arithmetic.
export const audioCleanup = {
    slug: "audio-cleanup",
    title: "Audio cleanup",
    summary: "Why bad sound loses viewers faster than bad video, how to avoid distortion, and what noise removal and EQ can and cannot fix.",
    minutes: 11,
    format: "task",
    lesson: "/lessons/audio-levels.html",
    sections: [
        {
            heading: "Clean sound",
            blocks: [
                "Viewers forgive rough video far sooner than rough sound. If they cannot hear or understand the speaker, they leave. Audio cleanup is three jobs: set the level, reduce unwanted noise, and shape the tone.",
                "Every audio system has a ceiling. Headroom is the space between your loudest peak and that ceiling. If a peak goes above it, the signal is cut flat, which is called clipping, and it sounds like crackling or harshness that cannot be repaired afterwards. So record with room to spare, and turn levels up in the edit rather than risk recording too loud.",
                {
                    type: "choice", id: "clip-fix",
                    question: "A recording has crackly, harsh peaks from being too loud. Can you fix it by turning it down?",
                    choices: [
                        "Yes, lowering the volume restores it",
                        "Yes, with a noise reduction tool",
                        "No, clipping is permanent, so re-record with more headroom"
                    ],
                    answer: 2,
                    feedback: [
                        "Turning down makes it quieter, but the flattened peaks stay flattened.",
                        "Noise reduction removes steady noise, not distortion.",
                        ""
                    ],
                    explanation: "The clipped part of the sound is gone for good. Prevent it by leaving headroom."
                },
                "Noise is any sound you do not want: a fan, traffic, electrical hum, microphone hiss. What matters is how much louder the voice is than the noise. Turning the whole clip up raises both equally, so it does not help. The only real fixes are to record closer to the voice or in a quieter place.",
                "Noise reduction tools learn the noise from a few seconds where nobody speaks and subtract it. They work best on steady noise like hiss or a fan, and worse on changing noise like traffic or other voices. The more you remove, the more the voice itself gets damaged, usually as a watery, robotic sound, so use the least that works.",
                "An equaliser, or EQ, turns different pitches up or down. The most useful move for speech is a high-pass filter, which cuts everything below a chosen pitch. Rumble from wind, handling and air conditioning sits very low, while what makes speech understandable sits higher up.",
                {
                    type: "choice", id: "noisy-fix",
                    question: "A recording is full of room noise. What actually improves it?",
                    choices: [
                        "Turning the whole clip up",
                        "Recording closer to the voice, or in a quieter place",
                        "Adding more music"
                    ],
                    answer: 1,
                    feedback: [
                        "That raises the noise as much as the voice.",
                        "",
                        "Music covers some noise but makes speech harder to follow."
                    ],
                    explanation: "Raising everything raises the noise too. Only a better recording improves the balance."
                },
                {
                    type: "choice", id: "denoise-amount",
                    question: "Noise removal makes the voice sound watery. What do you do?",
                    choices: [
                        "Use more of it",
                        "Use less of it",
                        "Switch to music"
                    ],
                    answer: 1,
                    feedback: [
                        "More removal damages the voice further.",
                        "",
                        "Music does not fix a damaged voice."
                    ],
                    explanation: "Use the least that works, since removing more removes part of the voice too."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-audio", title: "Mix the clip",
                    goal: "This clip has a quiet voice, music that is far too loud, and a steady hum underneath. Mix it so people can hear the voice clearly, without distortion, with the music supporting it and no hum.",
                    page: "/lessons/audio-levels.html"
                },
                {
                    type: "make", id: "make-two-speakers", title: "Check it on two speakers",
                    brief: "Take any clip you have edited. Listen to it on headphones and then on your phone's own speaker. Note anything you can no longer hear or understand on the phone, and fix it.",
                    rules: ["Headphones first, then the phone speaker", "Write down one thing that changed", "Fix it, and listen on both again"],
                    lookFor: ["Did you find something that changed between the two speakers?", "After fixing it, does it work on both?"]
                }
            ]
        }
    ],
    recap: [
        "Headroom keeps you under the ceiling. Clipping is permanent, so leave room when you record.",
        "Raising everything raises the noise too. Record closer or in a quieter place, and use noise removal lightly.",
        "A high-pass filter cuts rumble. Always check on a phone speaker as well as headphones."
    ],
    quiz: [
        {
            question: "A recording crackles on loud peaks. What happened?",
            choices: ["Peaks went over the ceiling", "The room was quiet", "The clip was too short"],
            answer: 0,
            explanation: "It sounds like crackling, and it cannot be repaired."
        },
        {
            question: "There is a low rumble under a voice. What do you use?",
            choices: ["More music", "A louder mix", "A high-pass filter"],
            answer: 2,
            explanation: "Wind, handling and air conditioning sit very low."
        },
        {
            question: "You push noise removal to the maximum. What is the risk?",
            choices: ["The voice sharpens", "Clipping goes away", "The voice sounds watery"],
            answer: 2,
            explanation: "Use the least that works."
        }
    ]
};
