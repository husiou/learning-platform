// Basics, unit 7, lesson 1: clipping and headroom in decibels, signal-to-noise, noise reduction trade-offs and EQ.
// Every number is recomputed independently in tests/content-creation-unit7-facts.test.js.
export const audioCleanup = {
    slug: "audio-cleanup",
    title: "Audio cleanup",
    summary: "Why bad sound loses viewers faster than bad video, how loud is too loud (clipping and headroom), how to measure noise, and what noise removal and EQ can and cannot fix.",
    minutes: 28,
    lesson: "/lessons/audio-levels.html",
    sections: [
        {
            heading: "Clipping and headroom",
            blocks: [
                {
                    type: "choice", id: "pretest-clip", pretest: true,
                    question: "Before we explain it: a recording is a bit quiet, so you raise its volume a lot. What can go wrong if you go too far?",
                    choices: [
                        "The file gets longer and the video falls out of sync",
                        "Nothing, since louder is always clearer",
                        "The loudest parts distort, because they hit a ceiling"
                    ],
                    answer: 2,
                    feedback: [
                        "Volume does not change how long a file is.",
                        "Past a point, louder is distorted, not clearer.",
                        ""
                    ],
                    explanation: "Digital audio has a maximum level. Anything pushed past it is cut flat, and that sounds harsh."
                },
                "Viewers forgive rough video far sooner than rough sound. If they cannot hear or understand the speaker, they leave. Audio cleanup comes down to three jobs: set the level, reduce unwanted noise, and shape the tone.",
                "Level is measured in decibels, written dB. In digital audio the scale is called dBFS, decibels relative to full scale, and its top is 0 dBFS. Every other level is negative: a peak at -6 dBFS is 6 dB below the ceiling. Quiet is more negative, so -30 dBFS is much quieter than -6 dBFS.",
                "The distance between your loudest peak and the ceiling is headroom. A peak at -9 dBFS has 9 dB of headroom. Gain adds dB, so adding 9 dB to that peak brings it to 0 dBFS exactly. Add any more and the signal tries to go above the ceiling. It is cut flat, which is called clipping, and it sounds like crackling or harshness that cannot be repaired afterwards.",
                {
                    type: "trace", id: "headroom-trace",
                    question: "Each clip has a loudest peak. You add 6 dB of gain. Work out the new peak in dBFS, and say whether it clips (yes or no). A peak above 0 clips. The first row is done.",
                    columns: ["Peak before (dBFS)", "New peak (dBFS)", "Clips?"],
                    rowLabels: ["Clip A", "Clip B", "Clip C", "Clip D"],
                    rows: [
                        ["-18", "-12", "no"],
                        ["-12", { answer: "-6" }, { answer: "no" }],
                        ["-6", { answer: "0" }, { answer: "no" }],
                        ["-3", { answer: "3" }, { answer: "yes" }]
                    ],
                    hint: "New peak = old peak + 6. Clipping needs a result above 0. Exactly 0 is right at the ceiling, which does not clip.",
                    explanation: "Adding 6 to -12 gives -6. Adding 6 to -6 gives 0, right at the ceiling. Adding 6 to -3 gives 3, which is above 0, so it clips."
                },
                {
                    type: "fill", id: "headroom-fill",
                    question: "A recording's loudest peak is at -14 dBFS. What is the most gain, in dB, you can add before it clips?",
                    answers: ["14", "14 db", "14db"],
                    hint: "The headroom is the distance from the peak up to 0.",
                    explanation: "0 minus -14 is 14 dB of headroom, so 14 dB of gain reaches the ceiling and anything more clips."
                },
                {
                    type: "choice", id: "clip-repair",
                    question: "A clip already clipped when it was recorded. You lower its volume in the edit. Does that fix the distortion?",
                    choices: [
                        "Yes, quieter audio is always clean",
                        "It stops the meter reading red but the flat tops remain",
                        "Yes, but only on a phone speaker"
                    ],
                    answer: 1,
                    feedback: [
                        "Lowering volume scales the damaged waveform down. It does not restore what was cut off.",
                        "",
                        "The distortion is in the file, so it is there on every speaker."
                    ],
                    explanation: "Clipping destroys information at recording time. Prevention is the only fix: leave headroom when you record."
                }
            ]
        },
        {
            heading: "Noise and signal-to-noise",
            blocks: [
                {
                    type: "choice", id: "pretest-snr", pretest: true,
                    question: "A voice recording has a steady background hiss. You raise the whole clip by 10 dB. What happens to the hiss relative to the voice?",
                    choices: [
                        "The hiss gets 10 dB quieter compared to the voice",
                        "They both go up by the same amount, so it is no better",
                        "The hiss disappears because the voice is louder"
                    ],
                    answer: 1,
                    feedback: [
                        "Gain raises everything in the clip equally.",
                        "",
                        "The hiss is in the same recording, so it is raised too."
                    ],
                    explanation: "Gain changes every part of the signal by the same number of dB, so it cannot improve the balance between voice and noise."
                },
                "Noise is any sound you do not want: a fan, an air conditioner, traffic, electrical hum, or the hiss of a cheap microphone. What matters is how much louder the voice is than the noise, called the signal-to-noise ratio, or SNR. With both levels in dB it is just a subtraction: SNR = voice level - noise level.",
                "A voice at -12 dBFS over noise at -42 dBFS has an SNR of -12 - (-42) = 30 dB. Bigger is better. The key fact is that raising the volume of the whole clip raises both by the same amount, so the SNR does not change. The only ways to improve it are to record closer to the voice, or to record in a quieter place.",
                {
                    type: "trace", id: "snr-trace",
                    question: "Work out the signal-to-noise ratio for each recording. The first row is done.",
                    columns: ["Voice (dBFS)", "Noise (dBFS)", "SNR (dB)"],
                    rowLabels: ["Quiet room", "Kitchen", "Street", "Fan close by"],
                    rows: [
                        ["-12", "-54", "42"],
                        ["-12", "-36", { answer: "24" }],
                        ["-12", "-24", { answer: "12" }],
                        ["-15", "-27", { answer: "12" }]
                    ],
                    hint: "SNR = voice - noise. Subtracting a negative number adds.",
                    explanation: "-12 minus -36 is 24. -12 minus -24 is 12. -15 minus -27 is 12."
                },
                {
                    type: "fill", id: "snr-gain-fill",
                    question: "A recording has an SNR of 24 dB. You raise its volume by 10 dB. What is the SNR now, in dB?",
                    answers: ["24", "24 db", "24db"],
                    hint: "Both voice and noise go up by 10.",
                    explanation: "Both rise by 10 dB, so the difference between them stays 24 dB."
                },
                "Noise reduction tools estimate the noise pattern (often from a few seconds where nobody is speaking) and subtract it. They work best on steady noise such as hiss or a fan, and worse on changing noise such as traffic or other voices. The more you remove, the more the voice itself gets damaged, usually as a watery, robotic sound. Use the smallest amount that solves the problem.",
                {
                    type: "choice", id: "noise-strength",
                    question: "After applying noise reduction at maximum, the voice sounds thin and watery. What is the best next step?",
                    choices: [
                        "Reduce the strength until the noise is acceptable but the voice sounds natural",
                        "Apply it a second time to be sure",
                        "Raise the volume so the voice sounds fuller"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A second pass removes more of the voice as well as more noise.",
                        "Volume does not change how artificial the processing sounds."
                    ],
                    explanation: "Noise removal is a trade. Stop when the noise stops being distracting."
                }
            ]
        },
        {
            heading: "EQ and checking on real speakers",
            blocks: [
                "An equaliser, or EQ, turns different pitches up or down. The most useful move for speech is a high-pass filter, which cuts everything below a chosen frequency. Rumble from wind, handling the microphone, traffic and air conditioning sits very low, while most of what makes speech understandable sits higher up. Cutting below about 80 Hz is a common starting point. Raise the cutoff slowly: too high and the voice sounds thin.",
                {
                    type: "choice", id: "highpass",
                    question: "A recording has a low rumble at 40 Hz from traffic. Which setting is the best first move?",
                    choices: [
                        "Boost everything above 5,000 Hz",
                        "Raise the volume to cover it",
                        "A high-pass filter around 80 Hz"
                    ],
                    answer: 2,
                    feedback: [
                        "That brightens the voice but leaves the low rumble where it was.",
                        "Raising volume raises the rumble too.",
                        ""
                    ],
                    explanation: "A high-pass filter removes the frequencies below its cutoff, which is exactly where the rumble sits."
                },
                "People hear your video on phone speakers, laptop speakers, earbuds and headphones, and each one reproduces sound differently. Studio monitors flatter everything. Before you export, listen on headphones and on a phone speaker, and check that you can still understand every word in both.",
                {
                    type: "fill", id: "where-listen",
                    question: "Name one place you should check your mix before publishing, other than the speakers or headphones you edited on.",
                    answers: ["phone", "a phone", "phone speaker", "my phone", "the phone speaker", "laptop", "earbuds"],
                    hint: "Think of where most viewers actually watch.",
                    explanation: "A phone speaker is the usual answer: it is where most short-form video is heard, and it shows up weak or muddy mixes."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Recording too hot so it clips. Fixing a noisy recording by turning it up. Running noise removal at maximum. Cutting so much low end that the voice sounds thin. Judging the mix on one pair of speakers only. Leaving a background hum because it is \"quiet\", when it becomes obvious on headphones."
                }
            ]
        }
    ],
    recap: [
        "Digital audio levels are in dBFS and the ceiling is 0. Headroom is the distance from the loudest peak up to 0, and gain adds dB.",
        "A peak at -9 dBFS plus 9 dB of gain reaches 0. Any more clips, and clipping cannot be repaired afterwards.",
        "Signal-to-noise ratio is voice level minus noise level in dB. Raising the volume of the whole clip does not change it.",
        "Noise reduction is a trade: more removal means more damage to the voice. Use the smallest amount that works.",
        "A high-pass filter around 80 Hz removes low rumble. Always check the mix on headphones and a phone speaker."
    ],
    quiz: [
        {
            question: "What is the highest level digital audio can reach?",
            choices: ["-100 dBFS", "100 dBFS", "0 dBFS"],
            answer: 2,
            explanation: "0 dBFS is full scale. Every other level is negative."
        },
        {
            question: "A peak is at -9 dBFS. How much headroom does it have?",
            choices: ["90 dB", "9 dB", "0 dB"],
            answer: 1,
            explanation: "0 minus -9 is 9 dB of headroom."
        },
        {
            question: "A peak at -12 dBFS gets 10 dB of gain. What happens?",
            choices: ["It reaches -2 dBFS and does not clip", "It reaches 22 dBFS", "It clips, because it passes 0"],
            answer: 0,
            explanation: "-12 + 10 = -2, which is below 0."
        },
        {
            question: "A peak at -5 dBFS gets 8 dB of gain. What is the result?",
            choices: ["3 dBFS, which clips", "-13 dBFS, which is quiet", "3 dBFS, which is fine"],
            answer: 0,
            explanation: "-5 + 8 = 3, which is above the 0 dBFS ceiling."
        },
        {
            question: "What is clipping?",
            choices: ["Cutting a clip in two", "Removing background noise", "The tops of loud peaks being cut flat"],
            answer: 2,
            explanation: "A signal above the ceiling is cut off, which sounds harsh."
        },
        {
            question: "Voice at -12 dBFS and noise at -48 dBFS. What is the SNR?",
            choices: ["60 dB", "36 dB", "-36 dB"],
            answer: 1,
            explanation: "-12 minus -48 is 36."
        },
        {
            question: "What happens to SNR if you raise the whole recording by 6 dB?",
            choices: ["It improves by 6 dB", "It stays the same", "It gets worse by 6 dB"],
            answer: 1,
            explanation: "Voice and noise both go up by 6, so the gap is unchanged."
        },
        {
            question: "Which change really improves SNR?",
            choices: ["Recording closer to the speaker", "Exporting at a higher bitrate", "Adding a filter"],
            answer: 0,
            explanation: "It raises the voice in the recording without raising the room noise as much."
        },
        {
            question: "What does a high-pass filter at 80 Hz do?",
            choices: ["Cuts frequencies above 80 Hz", "Raises the volume of everything", "Cuts frequencies below 80 Hz"],
            answer: 2,
            explanation: "It lets higher frequencies pass and removes the lows."
        },
        {
            question: "Why check a mix on a phone speaker?",
            choices: ["Phone speakers are the most accurate", "It is the only way to set levels", "It is where most people will hear it"],
            answer: 2,
            explanation: "Weak or muddy mixes show up there."
        }
    ]
};
