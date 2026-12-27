// Basics, unit 8, lesson 2: a pre-publish checklist built from the rules of earlier units.
// The rules are applied in tests/content-creation-unit8-facts.test.js by independent functions.
// Thresholds worth checking: no peak above 0 dBFS (clipping) is a hard rule; a voice-to-music gap of at least 6 dB is a
// starting point to confirm by ear; the safe area is the 900 x 1400 centred box from the safe-zone lesson.
export const finalChecklist = {
    slug: "final-checklist",
    title: "The final checklist",
    summary: "A short audit to run before you post: audio that does not clip and keeps the voice clear, text inside the safe area, a file under the limit, music you may use, and one watch as a viewer.",
    minutes: 26,
    sections: [
        {
            heading: "Why a checklist",
            blocks: [
                {
                    type: "choice", id: "pretest-checklist", pretest: true,
                    question: "Before we explain it: you have watched your edit twenty times while making it. What are you most likely to miss in a final look?",
                    choices: [
                        "The overall idea of the video",
                        "Whether the video has a beginning",
                        "Small problems you have stopped noticing"
                    ],
                    answer: 2,
                    feedback: [
                        "You know the idea well. It is the small details that fade from view.",
                        "You will see that clearly. The problem is the details.",
                        ""
                    ],
                    explanation: "Familiarity hides mistakes. A checklist makes you look at specific things on purpose."
                },
                "After hours of editing you stop seeing your own work. Typos in captions, a peak that clips, a title under an app button, or a file a few megabytes over the limit all slip through. A checklist fixes this by turning \"look it over\" into specific questions with yes or no answers.",
                "Good checks are measurable. Instead of \"does the audio sound fine?\", ask \"does any peak go above 0 dBFS?\" and \"is the music at least 6 dB below the voice?\". Instead of \"is the text in a good place?\", ask \"is the whole text box inside the safe area?\". The next sections apply each check to examples.",
                {
                    type: "choice", id: "measurable",
                    question: "Which is the best checklist item?",
                    choices: [
                        "The audio should be good",
                        "No audio peak goes above 0 dBFS",
                        "Make it feel polished"
                    ],
                    answer: 1,
                    feedback: [
                        "\"Good\" cannot be answered yes or no.",
                        "",
                        "That is a hope, not a check."
                    ],
                    explanation: "A check you can answer with a number or a yes and no is one you can actually do."
                }
            ]
        },
        {
            heading: "Audio checks",
            blocks: [
                "Two audio rules come from the sound unit. First, no peak above 0 dBFS, because anything higher clips. Second, the voice must clearly sit above the music, and a gap of at least 6 dB between the voice and the music is a reasonable starting point to confirm by ear. A video passes the audio check only if both are true.",
                {
                    type: "trace", id: "audio-audit-trace",
                    question: "Apply the audio check to each export. It passes only if the peak is at or below 0 dBFS and the voice is at least 6 dB above the music. Write pass or fail. The first row is done.",
                    columns: ["Peak (dBFS)", "Voice above music (dB)", "Result"],
                    rowLabels: ["Export A", "Export B", "Export C", "Export D"],
                    rows: [
                        ["-3", "12", "pass"],
                        ["2", "12", { answer: "fail" }],
                        ["-3", "4", { answer: "fail" }],
                        ["-1", "6", { answer: "pass" }]
                    ],
                    hint: "Both must be true: peak not above 0, and gap 6 or more.",
                    explanation: "B clips (a peak of 2 is above 0). C has a gap of only 4 dB. D is fine: -1 is below 0 and a gap of exactly 6 meets the minimum."
                },
                {
                    type: "choice", id: "audio-cause",
                    question: "Export B fails the audio check. What do you do?",
                    choices: [
                        "Raise the music until the gap shrinks further",
                        "Lower the gain, then re-check the peaks",
                        "Export again at a much higher bitrate"
                    ],
                    answer: 1,
                    feedback: [
                        "That would make the voice harder to hear, not fix the clipping.",
                        "",
                        "Bitrate does not change how loud the audio is."
                    ],
                    explanation: "Clipping is a level problem. Lower the level and check the peaks again."
                }
            ]
        },
        {
            heading: "Picture and text checks",
            blocks: [
                "For a 1080 x 1920 vertical video, the safe-zone lesson used a centred box 900 pixels wide and 1400 tall. That leaves (1080 - 900) / 2 = 90 pixels on the left and right, and (1920 - 1400) / 2 = 260 pixels on the top and bottom. The safe area therefore runs from x = 90 to x = 990, and from y = 260 to y = 1660. A caption or title passes only if all four edges of its box are inside it.",
                {
                    type: "trace", id: "safe-audit-trace",
                    question: "Each row is a text box on a 1080 x 1920 frame (in pixels). Is the whole box inside the safe area (x from 90 to 990, y from 260 to 1660)? Write yes or no. The first row is done.",
                    columns: ["Left", "Top", "Right", "Bottom", "Inside?"],
                    rowLabels: ["Box A", "Box B", "Box C", "Box D"],
                    rows: [
                        ["100", "300", "980", "400", "yes"],
                        ["60", "300", "980", "400", { answer: "no" }],
                        ["100", "240", "980", "400", { answer: "no" }],
                        ["100", "1500", "980", "1700", { answer: "no" }]
                    ],
                    hint: "Check all four edges: left at least 90, top at least 260, right at most 990, bottom at most 1660.",
                    explanation: "B starts at 60, left of 90. C starts at 240, above 260. D ends at 1700, below 1660."
                },
                {
                    type: "fill", id: "safe-fill",
                    question: "A text box is 880 pixels wide and starts at x = 100. At what x does it end?",
                    answers: ["980", "x = 980", "x=980"],
                    hint: "Left edge plus width.",
                    explanation: "100 + 880 = 980, which is inside the 990 limit."
                },
                "Read every caption once for spelling and for names. Auto-captions often get names, numbers and jargon wrong, and a wrong word in big text is the first thing viewers notice."
            ]
        },
        {
            heading: "File and rights",
            blocks: [
                "Before uploading, check the file against the platform's limits. The size in megabytes is the bitrate in Mbps times the length in seconds divided by 8. A 45-second export at 9 Mbps is 9 x 45 / 8 = 50.625 MB, which is over a 50 MB limit, so it would be rejected even though the bitrate looks reasonable.",
                {
                    type: "fill", id: "size-audit-fill",
                    question: "A 45-second video is exported at 9 Mbps. How many MB is the file, ignoring audio?",
                    answers: ["50.625", "50.63", "50.6"],
                    hint: "9 x 45 / 8.",
                    explanation: "9 x 45 = 405 megabits, and 405 / 8 = 50.625 megabytes."
                },
                {
                    type: "choice", id: "size-audit-choice",
                    question: "That 50.625 MB file is being uploaded to an app that rejects files over 50 MB. What is the simplest fix?",
                    choices: [
                        "Lower the bitrate slightly and re-export",
                        "Add 5 seconds to the video to spread the data",
                        "Raise the resolution to 4K for more detail"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A longer video makes the file bigger, not smaller.",
                        "More pixels means more data."
                    ],
                    explanation: "At 8 Mbps the same video is 45 MB, comfortably under the limit."
                },
                "Last, rights. If you used music, a sound effect or someone else's clip, confirm that you have permission and what the licence requires, such as credit. That was the topic of the music licensing lesson, and a platform can mute or remove a video, so this check cannot be skipped."
            ]
        },
        {
            heading: "Watch it like a viewer",
            blocks: [
                "Finish with one watch of the exported file, not the timeline, on a phone, from the start to the end. Try it once with the sound on and once with it off, since many people watch muted. In the first seconds, ask whether it is clear what the video is about. At the end, ask whether it stops cleanly.",
                {
                    type: "choice", id: "muted-watch",
                    question: "Why watch your final export with the sound off?",
                    choices: [
                        "Silent videos load faster on most phones",
                        "It lets you check the audio levels properly",
                        "Many people watch muted, so it must work alone"
                    ],
                    answer: 2,
                    feedback: [
                        "Muting does not change loading.",
                        "With the sound off you cannot check audio levels.",
                        ""
                    ],
                    explanation: "It shows whether the video still makes sense, and whether the captions do their job."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Checking the timeline instead of the exported file. Never watching it on a phone. Trusting auto-captions without reading them. Putting text where app buttons cover it. A file a few megabytes over the limit. Assuming music is fine to use without checking."
                }
            ]
        }
    ],
    recap: [
        "A checklist turns \"look it over\" into yes or no questions, because you stop seeing your own work.",
        "Audio passes if no peak is above 0 dBFS and the voice is at least about 6 dB above the music (a starting point to confirm by ear).",
        "On a 1080 x 1920 frame the safe area runs from x = 90 to 990 and y = 260 to 1660. All four edges of text must be inside.",
        "File size in MB = bitrate x seconds / 8. 9 Mbps for 45 seconds is 50.625 MB, over a 50 MB limit.",
        "Check you may use the music, and watch the exported file on a phone, with sound on and off."
    ],
    quiz: [
        {
            question: "Which audio problem fails the audio check?",
            choices: ["A peak at -3 dBFS", "A peak at -1 dBFS", "A peak at 2 dBFS"],
            answer: 2,
            explanation: "Anything above 0 dBFS clips."
        },
        {
            question: "The voice is 3 dB above the music. Does it meet the 6 dB starting point?",
            choices: ["Yes, 3 is enough", "No, the gap is too small", "Yes, but only on headphones"],
            answer: 1,
            explanation: "The gap should be at least about 6 dB."
        },
        {
            question: "Where does the safe area start on the left of a 1080-wide frame, using the 900 wide box?",
            choices: ["90 px", "180 px", "900 px"],
            answer: 0,
            explanation: "(1080 - 900) / 2 = 90."
        },
        {
            question: "Where does the safe area end at the bottom of a 1920-tall frame, using the 1400 tall box?",
            choices: ["1660 px", "1400 px", "1920 px"],
            answer: 0,
            explanation: "260 + 1400 = 1660."
        },
        {
            question: "A text box has its right edge at 1000 px. Is it inside the safe area?",
            choices: ["Yes, 1000 is under 1080", "Yes, if it is large", "No, the limit is 990"],
            answer: 2,
            explanation: "The safe area ends at x = 990."
        },
        {
            question: "What is the size of a 30-second video at 12 Mbps, ignoring audio?",
            choices: ["360 MB", "45 MB", "12 MB"],
            answer: 1,
            explanation: "12 x 30 / 8 = 45."
        },
        {
            question: "What is the size of a 60-second video at 10 Mbps?",
            choices: ["600 MB", "75 MB", "10 MB"],
            answer: 1,
            explanation: "10 x 60 / 8 = 75."
        },
        {
            question: "Why should you check the exported file, not only the timeline?",
            choices: ["The export is what viewers get", "The timeline never plays", "Exports are always identical to previews"],
            answer: 0,
            explanation: "Problems can appear in the render that were not visible in the editor."
        },
        {
            question: "Why check the licence for music before posting?",
            choices: ["Licences make the file smaller", "It improves the audio quality", "A platform can mute or remove the video"],
            answer: 2,
            explanation: "Using music without permission can cost you the video."
        },
        {
            question: "Which is a measurable checklist item?",
            choices: ["The video feels good to watch overall", "The edit has a lot of energy and flow", "Every caption stays inside the safe area"],
            answer: 2,
            explanation: "You can answer it with yes or no."
        }
    ]
};
