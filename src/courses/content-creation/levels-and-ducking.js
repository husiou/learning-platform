// Basics, unit 7, lesson 2: decibels as ratios, balancing voice and music, ducking, and loudness targets.
// Recomputed independently in tests/content-creation-unit7-facts.test.js.
// Sources worth checking: dB to amplitude ratio is 20 x log10 (standard); typical web dialogue and music levels are
// common practitioner guidance, not a standard; Spotify states a -14 LUFS reference level on its support pages.
export const levelsAndDucking = {
    slug: "levels-and-ducking",
    title: "Levels, balance and ducking",
    summary: "What a decibel change means as a loudness ratio, where voice and music should sit, how ducking lowers music under speech, and why platforms turn loud audio down.",
    minutes: 28,
    sections: [
        {
            heading: "What a decibel really means",
            blocks: [
                {
                    type: "choice", id: "pretest-db", pretest: true,
                    question: "Before we explain it: you lower a track by 6 dB. Roughly how does the size of its waveform change?",
                    choices: [
                        "It becomes six times smaller",
                        "It drops by 6 percent",
                        "It becomes about half as tall"
                    ],
                    answer: 2,
                    feedback: [
                        "Decibels are not a simple count of times.",
                        "Six percent would be a tiny change you could barely hear.",
                        ""
                    ],
                    explanation: "Every 6 dB roughly doubles or halves the amplitude (the height of the waveform)."
                },
                "A decibel is a ratio on a logarithmic scale. For amplitude, the height of the waveform, a change of dB decibels multiplies the amplitude by 10 raised to the power dB divided by 20. You will not calculate this by hand while editing, but a few values are worth knowing.",
                "+6 dB is about 2 times the amplitude and -6 dB about half. -12 dB is a quarter (0.25). -20 dB is exactly one tenth (0.1), and +20 dB is ten times. Adding dB multiplies the ratios together, which is why 6 dB twice gives 12 dB, which is 2 x 2 = 4 times.",
                {
                    type: "trace", id: "db-ratio-trace",
                    question: "Complete the table: the amplitude ratio for each change, rounded to two decimal places. The first row is done.",
                    columns: ["Change (dB)", "Amplitude ratio"],
                    rowLabels: ["0 dB", "-6 dB", "-12 dB", "-20 dB", "+6 dB"],
                    rows: [
                        ["0", "1.00"],
                        ["-6", { answer: "0.50" }],
                        ["-12", { answer: "0.25" }],
                        ["-20", { answer: "0.10" }],
                        ["+6", { answer: "2.00" }]
                    ],
                    hint: "Ratio = 10 to the power (dB / 20). Use the rule: 6 dB is about double, and -20 dB is a tenth.",
                    explanation: "-6 dB is about 0.50, -12 dB is about 0.25 (two halvings), -20 dB is 0.10, and +6 dB is about 2.00."
                },
                {
                    type: "fill", id: "db-add-fill",
                    question: "You lower a track by 6 dB, then by another 6 dB. By what number of dB has it changed in total?",
                    answers: ["-12", "12", "-12 db", "12 db"],
                    hint: "Decibel changes add up.",
                    explanation: "-6 plus -6 is -12 dB, which is about a quarter of the original amplitude."
                },
                {
                    type: "choice", id: "db-order",
                    question: "Which is the bigger change in amplitude?",
                    choices: [
                        "Lowering by 6 dB",
                        "Lowering by 12 dB",
                        "They are the same"
                    ],
                    answer: 1,
                    feedback: [
                        "6 dB is only one halving. 12 dB is two.",
                        "",
                        "Different dB values give different ratios."
                    ],
                    explanation: "12 dB is two halvings (a quarter). 6 dB is one halving."
                }
            ]
        },
        {
            heading: "Balancing voice and music",
            blocks: [
                "In most videos the voice is the main thing and the music supports it. A common web starting point is to have spoken dialogue peaking somewhere around -6 to -12 dBFS, which leaves headroom, and to set background music well below it. Guides differ on exact numbers, so treat them as a starting point and then use your ears on headphones and a phone speaker.",
                "Say dialogue peaks at -9 dBFS and the music peaks at -20 dBFS. The music is 11 dB lower than the voice. As a ratio, that is about 0.28 of the voice's amplitude, and listeners hear it as clearly behind the voice.",
                {
                    type: "trace", id: "gap-trace",
                    question: "For each mix, work out how many dB the music sits below the voice. The first row is done.",
                    columns: ["Voice (dBFS)", "Music (dBFS)", "Gap (dB)"],
                    rowLabels: ["Mix A", "Mix B", "Mix C", "Mix D"],
                    rows: [
                        ["-9", "-20", "11"],
                        ["-9", "-15", { answer: "6" }],
                        ["-12", "-30", { answer: "18" }],
                        ["-6", "-9", { answer: "3" }]
                    ],
                    hint: "Gap = voice - music. Both are negative.",
                    explanation: "-9 minus -15 is 6. -12 minus -30 is 18. -6 minus -9 is 3."
                },
                {
                    type: "choice", id: "gap-choice",
                    question: "In Mix D the music is only 3 dB below the voice. A viewer says they cannot follow the words. What is the most likely cause?",
                    choices: [
                        "The video is too long",
                        "The music is competing with the voice",
                        "The captions are on screen"
                    ],
                    answer: 1,
                    feedback: [
                        "Length does not affect whether the words are audible.",
                        "",
                        "Captions do not make speech harder to hear."
                    ],
                    explanation: "Music that is nearly as loud as speech masks it. Lower the music or duck it under the voice."
                }
            ]
        },
        {
            heading: "Ducking",
            blocks: [
                {
                    type: "choice", id: "pretest-duck", pretest: true,
                    question: "Before we explain it: music sounds good between sentences but covers the words while someone speaks. What would fix it without losing the energy of the music?",
                    choices: [
                        "Lower the music only while the voice is speaking",
                        "Delete the music completely",
                        "Raise the voice until it is as loud as the music"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That works but you lose the music.",
                        "That does not solve it and may make the voice clip."
                    ],
                    explanation: "Ducking lowers the music automatically while someone talks and brings it back up in the gaps."
                },
                "Ducking lowers the music level while the voice is present and raises it again in the pauses. Most editors can do it automatically, using the voice track to control the music. The important setting is the depth: how many dB the music drops. A change of around -12 dB is subtle and keeps the music present, while -18 dB is more noticeable. Check the exact numbers in your own editor, since defaults vary.",
                "Say the music normally plays at -20 dBFS, and you set a duck of 12 dB. While the voice speaks the music sits at -32 dBFS. A drop of 12 dB makes the music a quarter of its normal amplitude (0.25).",
                {
                    type: "trace", id: "duck-trace",
                    question: "The music plays at -20 dBFS when no one speaks. Work out its level while the voice is speaking, for each duck depth. The first row is done.",
                    columns: ["Duck depth (dB)", "Music while talking (dBFS)"],
                    rowLabels: ["Subtle", "Medium", "Strong", "Very strong"],
                    rows: [
                        ["6", "-26"],
                        ["12", { answer: "-32" }],
                        ["18", { answer: "-38" }],
                        ["24", { answer: "-44" }]
                    ],
                    hint: "Music while talking = -20 minus the duck depth.",
                    explanation: "-20 - 12 = -32, -20 - 18 = -38, and -20 - 24 = -44."
                },
                {
                    type: "fill", id: "duck-fill",
                    question: "Music plays at -18 dBFS and you duck it by 14 dB while someone speaks. What dBFS does it sit at while they talk?",
                    answers: ["-32", "-32 dbfs", "-32dbfs"],
                    hint: "Subtract the duck depth.",
                    explanation: "-18 minus 14 is -32."
                },
                {
                    type: "choice", id: "duck-fast",
                    question: "The music snaps down the instant a word starts and jumps back up the instant it ends, and it sounds pumpy. What setting smooths it?",
                    choices: [
                        "A higher export bitrate",
                        "A shorter video",
                        "A longer release (the time to come back up)"
                    ],
                    answer: 2,
                    feedback: [
                        "Bitrate affects file quality, not how the level changes in time.",
                        "The length of the video does not change how the level moves.",
                        ""
                    ],
                    explanation: "Attack and release times control how quickly the music drops and returns. A slower release sounds smoother."
                }
            ]
        },
        {
            heading: "Loudness and platforms",
            blocks: [
                "Peak level tells you how high the loudest instant goes. It does not tell you how loud a video feels overall. For that, platforms use a loudness measurement, in LUFS (loudness units relative to full scale). Many streaming services adjust playback so everything plays near a target. Spotify says it normalises to about -14 LUFS, and most other platforms do something similar, but each has its own number and rules, so check the platform you publish on.",
                "This changes how you should think about volume. If your video measures louder than the target, the platform turns it down, so extra loudness gains nothing and you may lose dynamics for no reason. To land on a target, the gain you need is the target minus what you measured.",
                {
                    type: "trace", id: "lufs-trace",
                    question: "The target is -14 LUFS. Work out the gain needed for each measured level. A negative gain turns the audio down. The first row is done.",
                    columns: ["Measured (LUFS)", "Gain needed (dB)"],
                    rowLabels: ["Quiet", "Close", "On target", "Loud"],
                    rows: [
                        ["-20", "6"],
                        ["-16", { answer: "2" }],
                        ["-14", { answer: "0" }],
                        ["-8", { answer: "-6" }]
                    ],
                    hint: "Gain = target - measured.",
                    explanation: "-14 minus -16 is 2. -14 minus -14 is 0. -14 minus -8 is -6, so a loud video would be turned down 6 dB."
                },
                {
                    type: "choice", id: "loud-choice",
                    question: "Your video measures at -8 LUFS and the platform's target is about -14 LUFS. What will probably happen when it plays?",
                    choices: [
                        "It will sound louder than everyone else's",
                        "It will not play",
                        "The platform lowers its volume"
                    ],
                    answer: 2,
                    feedback: [
                        "Normalisation brings loud material down, so it ends up no louder.",
                        "Loudness does not stop a video from playing.",
                        ""
                    ],
                    explanation: "Loud audio is turned down to the target, so loudness alone gives no advantage."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Music nearly as loud as the voice. Leaving the voice quiet and turning everything up until it clips. Ducking so deeply the music vanishes, or so fast it pumps. Chasing loudness the platform will turn down anyway. Judging levels only by the meter, without listening on a phone."
                }
            ]
        }
    ],
    recap: [
        "A change of dB multiplies amplitude by 10 to the power dB/20: +6 dB is about 2 times, -6 dB about half, -12 dB a quarter, -20 dB a tenth.",
        "Decibel changes add: -6 dB then -6 dB is -12 dB.",
        "Dialogue is often set to peak around -6 to -12 dBFS, with music well below it. The gap is voice level minus music level.",
        "Ducking lowers the music while someone speaks. Depth 12 dB is subtle and 18 dB is noticeable. A music level of -20 dBFS ducked by 12 dB sits at -32 dBFS.",
        "Platforms normalise loudness toward a target such as about -14 LUFS, so louder is not better. Gain needed = target - measured."
    ],
    quiz: [
        {
            question: "About how does -6 dB change the amplitude?",
            choices: ["It doubles it", "It halves it", "It removes it"],
            answer: 1,
            explanation: "-6 dB is about 0.5 times."
        },
        {
            question: "About what ratio is -12 dB?",
            choices: ["0.25", "0.12", "0.5"],
            answer: 0,
            explanation: "Two halvings: 0.5 x 0.5 = 0.25."
        },
        {
            question: "What is the amplitude ratio of -20 dB?",
            choices: ["0.1", "0.2", "0.01"],
            answer: 0,
            explanation: "10 to the power -1 is 0.1."
        },
        {
            question: "You apply +3 dB and then +3 dB. What is the total?",
            choices: ["+9 dB", "+1.5 dB", "+6 dB"],
            answer: 2,
            explanation: "Decibel changes add."
        },
        {
            question: "Voice at -10 dBFS and music at -24 dBFS. How far below the voice is the music?",
            choices: ["34 dB", "14 dB", "-14 dB"],
            answer: 1,
            explanation: "-10 minus -24 is 14."
        },
        {
            question: "Music is 2 dB below the voice. What is the likely problem?",
            choices: ["The voice is too quiet to record", "The music competes with the speech", "The file is too big"],
            answer: 1,
            explanation: "A small gap makes it hard to understand the words."
        },
        {
            question: "What does ducking do?",
            choices: ["Lowers the music while someone speaks", "Cuts the video shorter", "Raises the voice to 0 dBFS"],
            answer: 0,
            explanation: "It automatically lowers the music under speech and raises it in the gaps."
        },
        {
            question: "Music at -22 dBFS is ducked by 12 dB. Where does it sit while the voice speaks?",
            choices: ["-10 dBFS", "-12 dBFS", "-34 dBFS"],
            answer: 2,
            explanation: "-22 minus 12 is -34."
        },
        {
            question: "A video measures -17 LUFS and the target is -14 LUFS. What gain moves it to the target?",
            choices: ["-3 dB", "+31 dB", "+3 dB"],
            answer: 2,
            explanation: "-14 minus -17 is +3."
        },
        {
            question: "Why is making a video much louder than the platform target usually pointless?",
            choices: ["Louder audio makes the file too large", "The platform turns it down toward its target", "Loud audio cannot be uploaded"],
            answer: 1,
            explanation: "Normalisation reduces loud material, so you gain no loudness and may lose dynamics."
        }
    ]
};
