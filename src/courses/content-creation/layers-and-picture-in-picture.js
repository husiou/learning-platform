// Basics, unit 5, lesson 1: tracks as layers, scale/position/opacity, and picture-in-picture. Menu names vary by app,
// so the lesson teaches the model (higher track on top, per-clip transform). Numbers are checked in
// tests/content-creation-unit5-facts.test.js.
export const layersAndPictureInPicture = {
    slug: "layers-and-picture-in-picture",
    title: "Layers and picture-in-picture",
    summary: "How stacked tracks decide what you see, how scale, position and opacity work, and how to build a small picture-in-picture clip.",
    minutes: 28,
    sections: [
        {
            heading: "Tracks are layers",
            blocks: [
                {
                    type: "choice", id: "pretest-layers", pretest: true,
                    question: "Before we explain it: two full-frame clips sit at the same moment on the timeline, one on a higher track than the other. Which one do you see in the preview?",
                    choices: [
                        "The one on the lower track",
                        "A 50/50 blend of both",
                        "The one on the higher track"
                    ],
                    answer: 2,
                    feedback: [
                        "Lower tracks sit underneath, so a full-frame clip above hides them.",
                        "Blending only happens if you lower the top clip's opacity.",
                        ""
                    ],
                    explanation: "In most editors a higher track is drawn on top of lower ones, and a fully opaque full-frame clip hides everything below it."
                },
                "A timeline can have many video tracks. Think of them as sheets of glass stacked in a pile. The lowest track is the bottom sheet, and each higher track sits in front of it. What you see in the preview is the whole stack seen from the front, so a full-frame clip on a high track hides everything below it. Editors differ in how they number tracks, but the idea of a higher track being in front is common.",
                "This is what makes overlays possible: put your main footage low, and put smaller or partly see-through things, such as a logo, a sticker or a second video, above it.",
                {
                    type: "choice", id: "which-on-top",
                    question: "Your main video is on track 1, and a logo is on track 2. The logo is not showing at all. What is the most likely cause?",
                    choices: [
                        "The logo is too small to see",
                        "The logo is on a track below the video",
                        "Track 2 is always hidden"
                    ],
                    answer: 1,
                    feedback: [
                        "A small logo would still show up somewhere. Here nothing shows.",
                        "",
                        "Track 2 is not hidden by default."
                    ],
                    explanation: "If the editor numbers tracks the other way round, or the logo clip is sitting beneath, the main video covers it. Check which track is in front."
                }
            ]
        },
        {
            heading: "Scale, position and opacity",
            blocks: [
                "Every clip has transform controls. Scale makes it bigger or smaller, position moves it, and opacity makes it more or less see-through. Scale is usually a percentage of the clip's own size: 100 percent is full size, 50 percent is half the width and half the height.",
                "That last part matters for the maths. Halving the width and halving the height cuts the area to a quarter. A clip scaled to 25 percent is 1/16 of its original area, since 0.25 x 0.25 = 0.0625.",
                {
                    type: "trace", id: "scale-trace",
                    question: "A 1920 x 1080 clip is scaled down. Work out the size it covers on screen. The first row is done.",
                    columns: ["Scale (%)", "Width (px)", "Height (px)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["100", "1920", "1080"],
                        ["50", { answer: "960" }, { answer: "540" }],
                        ["25", { answer: "480" }, { answer: "270" }]
                    ],
                    hint: "Multiply each side by the scale as a fraction.",
                    explanation: "50 percent of 1920 is 960 and of 1080 is 540. 25 percent gives 480 by 270."
                },
                {
                    type: "fill", id: "area-share",
                    question: "A clip is scaled to 25 percent in each direction. What percent of its original area does it now cover? Give the percent, with no sign.",
                    answers: ["6.25"],
                    hint: "0.25 times 0.25, as a percent.",
                    explanation: "0.25 x 0.25 = 0.0625, which is 6.25 percent of the original area."
                }
            ]
        },
        {
            heading: "Picture-in-picture",
            blocks: [
                "Picture-in-picture, or PiP, is a small video on top of a bigger one: a reaction in the corner, a face next to a screen recording, a second angle. To make one, put the main clip on the lower track, put the second clip on a higher one, scale it down and move it to a corner.",
                "Leave a margin so it does not touch the edge, and keep it away from the main subject and from where captions go. A PiP that is too small is unreadable, and one that is too large blocks the picture. Around a quarter to a third of the width is a common starting point, which you can adjust by eye.",
                {
                    type: "fill", id: "pip-width",
                    question: "A PiP clip is scaled to 30 percent in a 1920-pixel-wide frame. How many pixels wide is it?",
                    answers: ["576"],
                    hint: "0.3 times 1920.",
                    explanation: "0.3 x 1920 = 576 pixels wide, and 0.3 x 1080 = 324 pixels tall."
                },
                {
                    type: "choice", id: "pip-place",
                    question: "Where is the best place for a small reaction clip over gameplay footage?",
                    choices: [
                        "The exact centre, so it is noticed",
                        "A corner, away from the action and captions",
                        "Across the whole bottom edge"
                    ],
                    answer: 1,
                    feedback: [
                        "The centre usually covers the main action.",
                        "",
                        "A strip along the bottom collides with captions and app controls."
                    ],
                    explanation: "A corner keeps the main picture visible."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Putting the overlay on a track below the main clip. Scaling a clip so far up that it goes soft. Forgetting that 50 percent scale is a quarter of the area. Touching the frame edge with a PiP. Leaving the overlay's audio on so it competes with the main sound. Covering the main subject."
                }
            ]
        }
    ],
    recap: [
        "Tracks stack like glass sheets: a higher track is in front, so a full-frame clip above hides what is below.",
        "Scale, position and opacity are per-clip transforms. Scale is a percentage of the clip's own size.",
        "Area scales with the square of the scale: 50 percent is a quarter of the area, and 25 percent is 6.25 percent.",
        "Picture-in-picture: second clip on a higher track, scaled down, moved to a corner with a margin.",
        "Menu names differ between editors, but the model is the same."
    ],
    quiz: [
        {
            question: "What does a higher track do?",
            choices: ["It is drawn in front of lower tracks", "It plays at a faster speed", "It is always muted"],
            answer: 0,
            explanation: "Stacking order decides what is visible."
        },
        {
            question: "What happens when a full-frame clip with full opacity sits above another clip?",
            choices: ["Both clips blend equally", "The editor shows the lower clip", "It hides the clip below"],
            answer: 2,
            explanation: "It blocks the layers underneath until you change its size or opacity."
        },
        {
            question: "A 1920 x 1080 clip is scaled to 50 percent. What size is it on screen?",
            choices: ["480 x 270", "1440 x 810", "960 x 540"],
            answer: 2,
            explanation: "Each side is halved."
        },
        {
            question: "What share of its original area does a clip cover at 50 percent scale?",
            choices: ["50 percent", "25 percent", "75 percent"],
            answer: 1,
            explanation: "0.5 x 0.5 = 0.25."
        },
        {
            question: "What share of its original area does a clip cover at 20 percent scale?",
            choices: ["4 percent", "20 percent", "40 percent"],
            answer: 0,
            explanation: "0.2 x 0.2 = 0.04."
        },
        {
            question: "How many pixels wide is a PiP at 25 percent in a 1920-pixel frame?",
            choices: ["480", "250", "960"],
            answer: 0,
            explanation: "0.25 x 1920 = 480."
        },
        {
            question: "What does lowering a clip's opacity do?",
            choices: ["Makes the clip play slower", "Makes the clip smaller", "Lets the layers below show through"],
            answer: 2,
            explanation: "A fully transparent clip would show only what lies beneath it."
        },
        {
            question: "Why leave a margin around a PiP?",
            choices: ["So it can be removed later", "So it does not touch the frame edge or get cut off", "To make the file smaller"],
            answer: 1,
            explanation: "Edges can be cropped on some screens and covered by app interfaces."
        },
        {
            question: "Why mute the overlay's audio when you add a PiP?",
            choices: ["Overlays cannot have sound", "Two competing sounds make the video hard to follow", "It reduces the file size by half"],
            answer: 1,
            explanation: "Keep one clear audio source unless you mean to mix them."
        }
    ]
};
