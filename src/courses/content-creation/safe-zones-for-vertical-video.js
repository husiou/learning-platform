// Basics, unit 4, lesson 2: keeping text clear of app buttons in 9:16 video. The 900 x 1400 centred box is one
// third-party guide's "universal" safe area; guides disagree on exact margins and the platforms' own help pages give
// no pixel spec, so the lesson teaches the method and says to preview in the app. Checked in
// tests/content-creation-unit4-facts.test.js.
export const safeZonesForVerticalVideo = {
    slug: "safe-zones-for-vertical-video",
    title: "Safe zones for vertical video",
    summary: "Why apps cover parts of your frame, how to work out a safe area, and how to place text so nothing important is hidden.",
    minutes: 26,
    sections: [
        {
            heading: "The app draws on top of your video",
            blocks: [
                {
                    type: "choice", id: "pretest-safe", pretest: true,
                    question: "Before we explain it: you place a caption right at the bottom edge of a vertical video. In a short-video app, what is most likely to happen to it?",
                    choices: [
                        "The app will move it up automatically",
                        "It will look the same as in your editor",
                        "The app's own caption, username or buttons may cover it"
                    ],
                    answer: 2,
                    feedback: [
                        "Apps do not rearrange your text. They draw their own elements over the video.",
                        "The editor shows only your video. The app adds its own interface on top.",
                        ""
                    ],
                    explanation: "Short-video apps draw buttons, names and descriptions over the picture, mostly near the bottom and right side."
                },
                "Vertical video is 9:16, often 1080 wide by 1920 tall. When people watch it in a short-video app, the app draws its own interface over your picture: a description and username near the bottom, buttons on the right side, and a bar along the top. Anything of yours under those elements is hidden or crowded.",
                "A safe zone is the part of the frame where your text and faces are not covered. Where the zone's edges are depends on the app and sometimes on the device, and they change when the apps are updated. Guides disagree on the exact pixels, and no official pixel spec from the platforms was found when this was written, so treat any number as an estimate.",
                {
                    type: "choice", id: "who-decides",
                    question: "Who decides exactly where the app's buttons and text appear?",
                    choices: [
                        "Your editing software",
                        "The app, and it can change them in an update",
                        "The file format you export"
                    ],
                    answer: 1,
                    feedback: [
                        "Your editor does not know about the app's interface.",
                        "",
                        "The format does not control what an app draws on top."
                    ],
                    explanation: "The app draws its own interface, so check its current layout."
                }
            ]
        },
        {
            heading: "Working out a safe area",
            blocks: [
                "One popular guide suggests a single box of 900 by 1400 pixels, centred in a 1080 by 1920 frame, that stays clear of the interface on TikTok, Reels and Shorts. Take that as a conservative starting point, not a rule. It leaves 90 pixels on the left and right, since (1080 - 900) / 2 = 90.",
                "That box covers 900 x 1400 = 1,260,000 pixels of the frame's 1080 x 1920 = 2,073,600, which is about 61 percent. So roughly 39 percent of the frame is a risky place for anything you need people to see. Real interfaces are heavier at the bottom than at the top, so a perfectly centred box is only approximate.",
                {
                    type: "trace", id: "area-trace",
                    question: "Work out each figure for the 900 x 1400 box inside a 1080 x 1920 frame. The first row is done.",
                    columns: ["Measure", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Frame area (pixels)", "2073600"],
                        ["Box area (pixels)", { answer: "1260000" }],
                        ["Left margin (pixels)", { answer: "90" }],
                        ["Box share of the frame (%)", { answer: "61" }]
                    ],
                    hint: "Multiply width by height. For the margin, subtract the box width from the frame width and halve it.",
                    explanation: "900 x 1400 = 1,260,000. (1080 - 900) / 2 = 90. 1,260,000 / 2,073,600 = 0.6076, so about 61 percent."
                },
                {
                    type: "fill", id: "vertical-margin",
                    question: "If the 1400-pixel-tall box were exactly centred in a 1920-pixel-tall frame, how many pixels would be left above it?",
                    answers: ["260"],
                    hint: "(1920 - 1400) divided by 2.",
                    explanation: "(1920 - 1400) / 2 = 260. In real apps the bottom margin is usually larger than the top one, so do not rely on equal margins."
                }
            ]
        },
        {
            heading: "Placing things, and checking",
            blocks: [
                "Put your main text, a face and any key action inside the safe area. Keep captions above the very bottom, where the app's description sits, and away from the right edge, where buttons stack. Background pictures and colour can go to the edges, because it does not matter if the app covers those.",
                "Your editor may include a safe-zone overlay. If it does not, put a guide on the timeline at the margins you chose. Then export, upload as a private or draft post if the app allows it, and look at the result on a phone. The app is the final judge, because its layout can change.",
                {
                    type: "choice", id: "bg-edges",
                    question: "A vertical video has a colourful background and a key caption. Where can the background safely go?",
                    choices: [
                        "Only inside the safe area",
                        "All the way to the edges of the frame",
                        "It must avoid the bottom 30 percent"
                    ],
                    answer: 1,
                    feedback: [
                        "The background is decoration, so it can fill the frame, and it should, to avoid empty bars.",
                        "",
                        "Only text and important details need to stay out of that area, not decoration."
                    ],
                    explanation: "The safe zone is for things people must see. Decoration can go anywhere."
                },
                {
                    type: "choice", id: "final-judge",
                    question: "What is the most reliable check that your text is clear of the buttons?",
                    choices: [
                        "Preview the upload on a phone in the app",
                        "Trust a guide's pixel numbers",
                        "Check the export file's resolution"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Guides disagree, and apps change, so numbers are only a starting point.",
                        "Resolution does not tell you where the app draws its buttons."
                    ],
                    explanation: "The app's current layout is what viewers see, so test there."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Putting captions at the very bottom edge. Placing a key face or object at the right edge, behind the buttons. Treating a guide's pixel numbers as official. Making the safe area so small that the text is tiny. Posting the same file to every app without looking at each one."
                }
            ]
        }
    ],
    recap: [
        "Apps draw their own interface over vertical video: text and names at the bottom, buttons at the right, a bar at the top.",
        "A safe zone is where your text and faces stay uncovered. Guides differ, and no official pixel spec from the platforms was found, so treat numbers as estimates.",
        "One conservative guide: a 900 x 1400 box centred in 1080 x 1920. Margins 90 left and right, about 61 percent of the frame area.",
        "Real interfaces are heavier at the bottom, so a centred box is approximate.",
        "Put text and faces inside the zone, let decoration run to the edges, and preview the upload in the app."
    ],
    quiz: [
        {
            question: "What is a safe zone?",
            choices: ["The area that contains the most colour", "The part of the video with no audio", "The part of the frame the app's interface does not cover"],
            answer: 2,
            explanation: "It is where text and faces stay readable."
        },
        {
            question: "In a 1080-wide frame, how wide is each side margin if the safe box is 900 wide and centred?",
            choices: ["180 pixels", "45 pixels", "90 pixels"],
            answer: 2,
            explanation: "(1080 - 900) / 2 = 90."
        },
        {
            question: "What is the area of a 900 x 1400 box?",
            choices: ["2,300 pixels", "1,260,000 pixels", "1,080,000 pixels"],
            answer: 1,
            explanation: "900 x 1400 = 1,260,000."
        },
        {
            question: "About what share of a 1080 x 1920 frame is a 900 x 1400 box?",
            choices: ["Around 61 percent", "Around 39 percent", "Around 83 percent"],
            answer: 0,
            explanation: "1,260,000 / 2,073,600 = 0.608, about 61 percent."
        },
        {
            question: "Why is a perfectly centred safe box only approximate?",
            choices: ["Interfaces usually take more room at the bottom", "Apps never show anything at the top", "Screens are never taller than wide"],
            answer: 0,
            explanation: "Descriptions and names sit low, so the bottom margin is bigger."
        },
        {
            question: "A frame is 1920 tall, and the safe box is 1400 tall and centred. How much is left above it?",
            choices: ["520 pixels", "130 pixels", "260 pixels"],
            answer: 2,
            explanation: "(1920 - 1400) / 2 = 260."
        },
        {
            question: "Which of these can run to the edge of the frame without a problem?",
            choices: ["A key caption", "A background colour", "A face"],
            answer: 1,
            explanation: "Only things people must see need to stay in the safe zone."
        },
        {
            question: "Why should you not treat a guide's pixel numbers as official?",
            choices: ["Numbers are never needed for video", "Guides disagree and apps change their layout", "Phones all use the same layout"],
            answer: 1,
            explanation: "Check the app itself."
        },
        {
            question: "What is the best final check?",
            choices: ["Preview the upload on a phone in the app", "Compare the file size with the last upload", "Zoom the timeline to 100 percent"],
            answer: 0,
            explanation: "The app's real layout is what viewers see."
        }
    ]
};
