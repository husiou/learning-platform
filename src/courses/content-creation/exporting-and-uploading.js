// Basics, unit 8, lesson 1 (task-first): the idea behind each setting, then set the export yourself. No arithmetic:
// what a creator needs is which setting to choose and why, and the practice page lets them see the effect.
// Source to check: YouTube Help, "Recommended upload encoding settings" (MP4, H.264, AAC). Platforms change these.
export const exportingAndUploading = {
    slug: "exporting-and-uploading",
    title: "Exporting and uploading",
    summary: "Choose export settings for a short-form app, then understand what each one does to how the video looks and how big the file is.",
    minutes: 9,
    format: "task",
    lesson: "/lessons/export-settings.html",
    sections: [
        {
            heading: "What each setting does",
            blocks: [
                "MP4 with H.264 video is the safe format: nearly every app and phone plays it. Match the shape to the app: a tall app wants a tall video, or it adds black bars or crops you.",
                "Resolution is how much detail the picture holds. Higher looks sharper, up to the point where the app shows less than you sent. After that the extra detail is thrown away and you only made the file bigger, so there is no reason to export 4K for a phone feed that shows 1080p.",
                "Bitrate is how much data each second of video gets. Too low and fast motion turns blocky. Too high and the file is too big to upload. The bitrate slider in the practice below is that trade-off.",
                {
                    type: "choice", id: "res-concept",
                    question: "The app shows videos at 1080p. You export 4K. What do you get?",
                    choices: [
                        "A bigger file, with no extra sharpness on screen",
                        "A sharper video than anyone else's",
                        "A smaller file that looks the same"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The app shrinks it back down, so viewers never see the extra detail.",
                        "More detail means more data, not less."
                    ],
                    explanation: "Higher resolution only helps while the screen can show it. Past that it is wasted data."
                },
                {
                    type: "choice", id: "bitrate-concept",
                    question: "Your export looks blocky whenever the camera moves fast. What do you try first?",
                    choices: [
                        "Raise the bitrate, so each second gets more data",
                        "Switch to a different shape",
                        "Lower the resolution"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The shape changes the frame, not how well motion is kept.",
                        "Fewer pixels would not fix blockiness from too little data."
                    ],
                    explanation: "Blocky motion is a sign of too little data per second. More bitrate fixes it, until the file gets too big."
                }
            ]
        },
        {
            heading: "Before you post",
            blocks: [
                "Do not wait for a long export to find a problem. Export a short, busy stretch first and watch it on your phone. If it looks fine there, export the whole thing.",
                {
                    type: "choice", id: "test-export",
                    question: "A long video takes a while to export. How do you check your settings without waiting?",
                    choices: [
                        "Export a short, detailed section and watch it on your phone",
                        "Export at the lowest quality and hope for the best",
                        "Skip checking, since all settings look the same"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Low quality tells you nothing about how your chosen settings will look.",
                        "Settings change the result, most of all on fast motion."
                    ],
                    explanation: "A short test shows the real result in seconds."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-export", title: "Export for a short-form app",
                    goal: "You are posting a 30 second vertical video to an app that only takes MP4, shows videos tall, and rejects files that are too big. Pick settings that follow its rules and still look sharp.",
                    page: "/lessons/export-settings.html"
                }
            ]
        }
    ],
    recap: [
        "MP4 with H.264 is the safe format, and the shape should match the app.",
        "Higher resolution only helps while the screen can show it. Past that, it is a bigger file for nothing.",
        "Bitrate trades quality against size: too low looks blocky, too high will not upload. Test a short section on your phone first."
    ],
    quiz: [
        {
            question: "Which format is the safe default for uploading?",
            choices: ["MP4 with H.264", "A raw editing format", "A zipped project"],
            answer: 0,
            explanation: "It plays nearly everywhere."
        },
        {
            question: "When does a higher resolution stop helping?",
            choices: ["When the app shows less than you sent", "Never, more is always better", "As soon as it passes 720p"],
            answer: 0,
            explanation: "The extra detail is thrown away when the screen cannot show it."
        },
        {
            question: "What does a low bitrate look like?",
            choices: ["Blocky, soft motion", "Too sharp", "Black bars"],
            answer: 0,
            explanation: "Too little data per second shows most on fast motion."
        },
        {
            question: "Why export a short test section first?",
            choices: ["To check how it looks before a long export", "The app requires it", "It makes the final file smaller"],
            answer: 0,
            explanation: "It saves time if the settings need changing."
        }
    ]
};
