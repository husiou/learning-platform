// Basics, unit 8, lesson 4 (capstone): plan and make a 30-second vertical video, using numbers from every unit.
// Recomputed independently in tests/content-creation-unit8-facts.test.js.
export const basicsProject = {
    slug: "basics-project",
    title: "Capstone: plan a 30-second video",
    summary: "Put the whole course to work: plan the timing from the beat, the shots and the script, set the audio levels, check the file, and then make the video and review it against the checklist.",
    minutes: 30,
    sections: [
        {
            heading: "The brief",
            blocks: [
                {
                    type: "choice", id: "pretest-plan", pretest: true,
                    question: "Before we start: why plan the numbers before you open the editor?",
                    choices: [
                        "Because editors will not let you start without a plan",
                        "Plans make videos shorter",
                        "So the timing, words and file size fit the 30 seconds from the start"
                    ],
                    answer: 2,
                    feedback: [
                        "Editors do not need one. The plan is for you.",
                        "A plan makes the video fit, not shorter.",
                        ""
                    ],
                    explanation: "Many problems are decided before the first cut: how many shots, how many words, how big the file will be."
                },
                "The project is a 30-second vertical video about something you know, such as a skill, a place, or how to do a small task. It uses a 1080 x 1920 frame, music at 120 beats per minute, a voiceover, captions, and an export you could upload. This lesson plans the numbers. Then you make it and check it against the final checklist.",
                {
                    type: "note", title: "What you will make",
                    text: "A 30-second, 9:16 video. About 15 shots, cutting on the beat. A voiceover of about 65 words. Captions inside the safe area. Music ducked under the voice. An MP4 with H.264 and AAC, under 50 MB."
                },
                {
                    type: "fill", id: "frame-fill",
                    question: "How many pixels are in the 1080 x 1920 frame?",
                    answers: ["2073600", "2,073,600"],
                    hint: "Width times height.",
                    explanation: "1080 x 1920 = 2,073,600."
                }
            ]
        },
        {
            heading: "Plan the timing",
            blocks: [
                "Start with the music. At 120 beats per minute, one beat lasts 60 / 120 = 0.5 seconds. Cutting on every fourth beat means a cut every 4 x 0.5 = 2 seconds. Across 30 seconds that gives 30 / 2 = 15 shots, so the average shot length is 2 seconds, which is a quick pace suited to short-form video.",
                {
                    type: "trace", id: "timing-trace",
                    question: "The music is 120 BPM. Complete the plan. The first row is done.",
                    columns: ["Item", "Value"],
                    rowLabels: ["Seconds per beat", "Seconds per cut (every 4 beats)", "Shots in 30 s", "Average shot length (s)"],
                    rows: [
                        ["Beat length", "0.5"],
                        ["Cut every 4 beats", { answer: "2" }],
                        ["30 s / cut length", { answer: "15" }],
                        ["30 s / shots", { answer: "2" }]
                    ],
                    hint: "Beat = 60 / BPM. Cut = 4 beats. Shots = 30 / cut. Average shot length = running time / shots.",
                    explanation: "0.5 x 4 = 2 s per cut. 30 / 2 = 15 shots. 30 / 15 = 2 s average shot length."
                },
                {
                    type: "fill", id: "beats-fill",
                    question: "How many beats are in the 30-second video at 120 BPM?",
                    answers: ["60", "60 beats"],
                    hint: "30 seconds divided by 0.5 seconds a beat.",
                    explanation: "30 / 0.5 = 60 beats, which is 15 groups of 4."
                },
                {
                    type: "choice", id: "plan-timing-choice",
                    question: "You want a slower, calmer feel. Which change to the plan does that?",
                    choices: [
                        "Cut every 2 beats, so each shot is 1 second",
                        "Cut every 8 beats, so each shot is 4 seconds",
                        "Use more shots and shorter ones"
                    ],
                    answer: 1,
                    feedback: [
                        "That doubles the pace, which feels busier.",
                        "",
                        "More, shorter shots feel faster."
                    ],
                    explanation: "Longer shots slow the pace. Eight beats at 0.5 s is 4 s a shot, so 30 / 4 gives 7.5 shots, about 7 or 8."
                }
            ]
        },
        {
            heading: "Plan the script",
            blocks: [
                "At about 150 words a minute, 30 seconds holds 75 words. Leave room for pauses and for the first and last second to be quiet, so aim for around 65 words. At 150 words per minute, 65 words take 65 x 60 / 150 = 26 seconds, leaving 4 seconds of breathing room.",
                {
                    type: "trace", id: "script-trace",
                    question: "At 150 words per minute, work out how long each script takes to read. The first row is done.",
                    columns: ["Words", "Seconds to read"],
                    rowLabels: ["Short", "Target", "Full", "Too long"],
                    rows: [
                        ["50", "20"],
                        ["65", { answer: "26" }],
                        ["75", { answer: "30" }],
                        ["90", { answer: "36" }]
                    ],
                    hint: "Seconds = words x 60 / 150, which is 0.4 seconds a word.",
                    explanation: "65 x 0.4 = 26. 75 x 0.4 = 30. 90 x 0.4 = 36."
                },
                {
                    type: "choice", id: "script-choice",
                    question: "Your script is 90 words for a 30-second video. What should you do?",
                    choices: [
                        "Speak twice as fast to fit it in",
                        "Cut it to about 65 words instead of speaking faster",
                        "Make the video 36 seconds without telling anyone"
                    ],
                    answer: 1,
                    feedback: [
                        "Rushing makes it hard to follow.",
                        "",
                        "A longer video changes the whole plan, including the beat count and file size."
                    ],
                    explanation: "Cutting words keeps the pace comfortable and the plan intact."
                }
            ]
        },
        {
            heading: "Plan the sound and the file",
            blocks: [
                "Set the voice to peak at -9 dBFS, and the music at -20 dBFS when no one is speaking. The music sits 11 dB below the voice. Duck the music by 12 dB while the voice speaks, so it plays at -32 dBFS under the words. Check that no peak goes above 0 dBFS, and that the music is well below the voice.",
                {
                    type: "trace", id: "sound-trace",
                    question: "Complete the sound plan. The first row is done.",
                    columns: ["Item", "dBFS or dB"],
                    rowLabels: ["Voice peak (dBFS)", "Music, no speech (dBFS)", "Gap, voice over music (dB)", "Music while talking (dBFS)"],
                    rows: [
                        ["Voice peak", "-9"],
                        ["Music level", "-20"],
                        ["Voice minus music", { answer: "11" }],
                        ["Music minus a 12 dB duck", { answer: "-32" }]
                    ],
                    hint: "Gap = voice - music. Ducked level = music - 12.",
                    explanation: "-9 minus -20 is 11. -20 minus 12 is -32."
                },
                "Export as an MP4 with H.264 and AAC at 1080 x 1920. At 8 Mbps, a 30-second video is 8 x 30 / 8 = 30 MB. Audio at 384 kbps adds 0.384 x 30 / 8 = 1.44 MB, so the file is about 31.44 MB, comfortably under a 50 MB limit.",
                {
                    type: "fill", id: "file-fill",
                    question: "What is the total file size in MB for 30 seconds at 8 Mbps video plus 384 kbps audio?",
                    answers: ["31.44", "31.4"],
                    hint: "Video 30 MB plus audio 0.384 x 30 / 8.",
                    explanation: "30 + 1.44 = 31.44 MB."
                },
                {
                    type: "choice", id: "headroom-choice",
                    question: "How much headroom does the voice peak of -9 dBFS leave before it clips?",
                    choices: [
                        "9 dB",
                        "11 dB",
                        "20 dB"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "11 dB is the gap between voice and music, not the headroom.",
                        "20 dB is the music level, ignoring its sign."
                    ],
                    explanation: "0 - (-9) = 9 dB of headroom."
                }
            ]
        },
        {
            heading: "Make it and review it",
            blocks: [
                "Now build it. Work in this order, which follows the course: set up the 9:16 project and import and label your footage, cut to the beat, add captions inside the safe area, apply one look and balance the shots, record the voiceover and mix the sound, then export a short test and the final file.",
                "Run the final checklist on the exported file, on a phone, with the sound on and off. Fix anything that fails and export again. Then watch it as a stranger would, and ask whether the first two seconds make clear what it is about.",
                {
                    type: "note", title: "Checklist for the capstone",
                    text: "30 seconds long, 9:16, 1080 x 1920. About 15 shots, cuts landing on the beat. Captions inside the safe area and read through for errors. One consistent look. No audio peak above 0 dBFS, music clearly below the voice. MP4 under 50 MB. Music you are allowed to use."
                },
                {
                    type: "choice", id: "review-order",
                    question: "You export the final video. What comes next?",
                    choices: [
                        "Upload it straight away",
                        "Delete the project",
                        "Watch the exported file on a phone against the checklist"
                    ],
                    answer: 2,
                    feedback: [
                        "You would find problems in public.",
                        "Keep the project so you can fix and re-export.",
                        ""
                    ],
                    explanation: "Checking the real file on a real device catches what the timeline hides."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "A script longer than the time allows. Cuts that drift off the beat. Captions under the app buttons. Music nearly as loud as the voice. Exporting 4K for a 1080p frame. Skipping the final check on a phone."
                }
            ]
        }
    ],
    recap: [
        "At 120 BPM a beat is 0.5 s, so cutting every 4 beats is 2 s a shot: 15 shots in 30 s.",
        "At 150 words a minute, 30 s holds 75 words, so plan about 65 (26 s) to leave room for pauses.",
        "Voice -9 dBFS and music -20 dBFS is an 11 dB gap. A 12 dB duck puts the music at -32 dBFS under speech. The voice has 9 dB of headroom.",
        "30 s at 8 Mbps is 30 MB. With 384 kbps audio it is about 31.44 MB, under a 50 MB limit.",
        "Make it in the course order, then run the final checklist on the exported file on a phone, sound on and off."
    ],
    quiz: [
        {
            question: "How long is one beat at 120 BPM?",
            choices: ["2 s", "1.2 s", "0.5 s"],
            answer: 2,
            explanation: "60 / 120 = 0.5."
        },
        {
            question: "Cutting every 4 beats at 120 BPM, how long is each shot?",
            choices: ["4 s", "2 s", "0.5 s"],
            answer: 1,
            explanation: "4 x 0.5 = 2."
        },
        {
            question: "How many 2-second shots fit in 30 seconds?",
            choices: ["15", "60", "30"],
            answer: 0,
            explanation: "30 / 2 = 15."
        },
        {
            question: "How many words fit in 30 seconds at 150 words per minute?",
            choices: ["75", "150", "30"],
            answer: 0,
            explanation: "30 x 2.5 = 75."
        },
        {
            question: "How long do 65 words take at 150 words per minute?",
            choices: ["65 s", "30 s", "26 s"],
            answer: 2,
            explanation: "65 x 0.4 = 26."
        },
        {
            question: "Voice at -9 dBFS and music at -20 dBFS. How far below the voice is the music?",
            choices: ["29 dB", "11 dB", "9 dB"],
            answer: 1,
            explanation: "-9 minus -20 is 11."
        },
        {
            question: "Music at -20 dBFS is ducked by 12 dB. Where does it sit?",
            choices: ["-8 dBFS", "-32 dBFS", "-12 dBFS"],
            answer: 1,
            explanation: "-20 - 12 = -32."
        },
        {
            question: "What is the video-only size of 30 seconds at 8 Mbps?",
            choices: ["30 MB", "240 MB", "8 MB"],
            answer: 0,
            explanation: "8 x 30 / 8 = 30."
        },
        {
            question: "What should you do if your script is too long for the time?",
            choices: ["Speak much faster", "Stretch the video", "Cut words"],
            answer: 2,
            explanation: "Cutting keeps the pace natural and the plan intact."
        },
        {
            question: "What is the final step before uploading?",
            choices: ["Delete the footage", "Raise the bitrate", "Watch the exported file on a phone against the checklist"],
            answer: 2,
            explanation: "It shows what viewers will get."
        }
    ]
};
