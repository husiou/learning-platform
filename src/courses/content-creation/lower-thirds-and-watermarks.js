// Basics, unit 5, lesson 4: lower thirds (name and role graphics) and watermarks (a logo kept on screen). Title-safe
// 10 percent margin is a rule of thumb from Dartmouth/Adobe guidance, vertical placement advice from Adobe/Storyblocks,
// and the 40 to 60 percent opacity range from one vendor (Movavi), so each is hedged. Numbers are checked in
// tests/content-creation-unit5-facts.test.js.
export const lowerThirdsAndWatermarks = {
    slug: "lower-thirds-and-watermarks",
    title: "Lower thirds and watermarks",
    summary: "Naming people with a lower third, keeping a watermark visible but unobtrusive, and where each belongs on the frame.",
    minutes: 28,
    sections: [
        {
            heading: "Lower thirds",
            blocks: [
                {
                    type: "choice", id: "pretest-lower", pretest: true,
                    question: "Before we explain it: a video shows an interviewee for the first time. What do editors usually add near the bottom of the frame?",
                    choices: [
                        "A watermark with the video's title",
                        "A transition between each sentence",
                        "A lower third with their name and role"
                    ],
                    answer: 2,
                    feedback: [
                        "A watermark is a logo that stays on screen, not an introduction of a person.",
                        "Transitions do not identify anyone.",
                        ""
                    ],
                    explanation: "A lower third is a graphic, usually text, that identifies who or what is on screen."
                },
                "A lower third is a text or graphic overlay in the lower part of the frame. It usually names a speaker and gives a role, a location or a short note. Most have two lines: a name, then a title or place. It is useful even when the sound is on, and more so for people watching on mute.",
                "Skip one when the footage already tells the viewer what they need, and show it only for as long as it takes to read, with a short fade or slide in and out. Then it should leave the screen, because a name that stays up all the time becomes clutter.",
                {
                    type: "choice", id: "when-lower",
                    question: "Which moment most deserves a lower third?",
                    choices: [
                        "A host the viewers have seen for ten minutes",
                        "A new expert appears and speaks for the first time",
                        "A shot of the sky with no one in it"
                    ],
                    answer: 1,
                    feedback: [
                        "Viewers already know who the host is, so repeating the name adds nothing.",
                        "",
                        "There is no person or place to identify."
                    ],
                    explanation: "Show a lower third when the viewer needs to know who or what they are looking at."
                }
            ]
        },
        {
            heading: "Where it sits",
            blocks: [
                "In broadcast, graphics stay inside a title-safe area, so they are not clipped by any screen. A common rule of thumb is to keep text out of the outer 10 percent of the frame on every side. In a 1920 x 1080 frame that is a margin of 192 pixels left and right and 108 pixels top and bottom, leaving a safe area of 1536 by 864.",
                "For vertical video on short-video apps, the bottom of the frame belongs to the app's interface, so an Adobe guide suggests placing lower thirds around the middle of the height, not at the very bottom. As in the safe zones lesson, preview in the app, because layouts change.",
                {
                    type: "trace", id: "safe-trace",
                    question: "A frame is 1920 x 1080 and you keep a 10 percent margin on every side. Work out the numbers. The first row is done.",
                    columns: ["Measure", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Left and right margin (px each)", "192"],
                        ["Top and bottom margin (px each)", { answer: "108" }],
                        ["Safe width (px)", { answer: "1536" }],
                        ["Safe height (px)", { answer: "864" }]
                    ],
                    hint: "10 percent of each side. Safe size = full size minus two margins.",
                    explanation: "10 percent of 1080 is 108. 1920 - 2 x 192 = 1536. 1080 - 2 x 108 = 864."
                },
                {
                    type: "fill", id: "safe-share",
                    question: "What percent of the frame's area is the safe area when a 10 percent margin is kept on every side? Give the whole percent.",
                    answers: ["64"],
                    hint: "Each side keeps 80 percent, so multiply 0.8 by 0.8.",
                    explanation: "0.8 x 0.8 = 0.64, so 64 percent of the frame is safe."
                }
            ]
        },
        {
            heading: "Watermarks",
            blocks: [
                "A watermark is a small logo or name kept on screen to show who made the video. Put it in a corner, make it small, and keep the same position, size and opacity on every video so it looks like a brand. One vendor suggests an opacity of about 40 to 60 percent. Treat that as a starting point, since it depends on your logo.",
                "A watermark that is too faint disappears over bright footage. Use the opacity formula: a white logo at 50 percent over a background of brightness 0.9 only changes the pixel from 0.9 to 0.95, a difference of 0.05. Over a dark background of 0.2 it goes to 0.6, a difference of 0.4, eight times as visible.",
                {
                    type: "fill", id: "wm-dark",
                    question: "A white logo (brightness 1) at 50 percent opacity sits over a background of 0.2. What is the brightness of the pixel? Give it to one decimal place.",
                    answers: ["0.6"],
                    hint: "0.5 x 1 + 0.5 x 0.2.",
                    explanation: "0.5 + 0.1 = 0.6, which is 0.4 brighter than the background."
                },
                {
                    type: "choice", id: "wm-fix",
                    question: "Your white watermark vanishes on bright shots. What is the best fix?",
                    choices: [
                        "Lower its opacity further",
                        "Add a subtle dark outline or shadow to the logo",
                        "Move it into the middle of the frame"
                    ],
                    answer: 1,
                    feedback: [
                        "A fainter logo is even harder to see over bright areas.",
                        "",
                        "The middle covers your content and does not solve the contrast."
                    ],
                    explanation: "An outline or shadow gives the logo contrast on bright and dark backgrounds alike."
                },
                "Keep it away from faces and key action, captions and app buttons. A watermark is also not protection: anyone can crop or cover a corner mark, so place it where removing it would damage the picture, or accept that it is for branding, not security.",
                {
                    type: "choice", id: "wm-place",
                    question: "Where should a watermark go?",
                    choices: [
                        "A corner, clear of captions and key action",
                        "Across the middle of the face",
                        "Right at the very edge, partly cut off"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That hides the subject and distracts.",
                        "Edges can be cropped, so a mark there may be cut off."
                    ],
                    explanation: "A corner is unobtrusive, and a small margin keeps it from being cropped."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Leaving a lower third up so long it becomes clutter. Putting text in the outer 10 percent of the frame, where it can be cut off. Placing lower thirds under the app's buttons. Using a faint white watermark over bright shots. Changing the watermark's position or size from video to video. Expecting a watermark to stop copying."
                }
            ]
        }
    ],
    recap: [
        "A lower third names a person or place, usually in two lines: a name, then a role. Show it when the viewer needs it, then remove it.",
        "A rule of thumb: keep text out of the outer 10 percent of the frame. In 1920 x 1080 that is 192 pixels at the sides and 108 at the top and bottom, leaving 1536 x 864, or 64 percent of the area.",
        "On short-video apps, put lower thirds around mid-height and preview in the app.",
        "A watermark is a small, consistent logo in a corner. About 40 to 60 percent opacity is a starting point from one vendor.",
        "A faint light watermark disappears on bright shots. An outline or shadow helps. A watermark is branding, not protection."
    ],
    quiz: [
        {
            question: "What is a lower third?",
            choices: ["A third of the video's length", "The last third of an export", "A text or graphic overlay in the lower part of the frame"],
            answer: 2,
            explanation: "It usually names who or what is on screen."
        },
        {
            question: "How many lines does a typical lower third have?",
            choices: ["One word only", "Five lines of detail", "Two: a name and a role"],
            answer: 2,
            explanation: "A name, then a title, role or place."
        },
        {
            question: "Why remove a lower third after a few seconds?",
            choices: ["It would stop playing", "Otherwise it becomes clutter", "It uses up the audio track"],
            answer: 1,
            explanation: "Show it for as long as it takes to read."
        },
        {
            question: "A 1920-pixel-wide frame keeps a 10 percent margin on each side. How wide is the safe area?",
            choices: ["1536 pixels", "1728 pixels", "1920 pixels"],
            answer: 0,
            explanation: "1920 - 2 x 192 = 1536."
        },
        {
            question: "What share of the frame's area is the safe area with 10 percent margins?",
            choices: ["64 percent", "80 percent", "90 percent"],
            answer: 0,
            explanation: "0.8 x 0.8 = 0.64."
        },
        {
            question: "Where should a lower third go in a vertical video for a short-video app?",
            choices: ["At the very bottom edge", "Across the very top of the frame", "Around mid-height, clear of the app's bottom interface"],
            answer: 2,
            explanation: "Check the real layout in the app."
        },
        {
            question: "A white logo at 50 percent opacity sits over a background of 0.9. What is the pixel's brightness?",
            choices: ["0.5", "0.95", "1.4"],
            answer: 1,
            explanation: "0.5 x 1 + 0.5 x 0.9 = 0.95."
        },
        {
            question: "Why does a faint white watermark vanish over bright footage?",
            choices: ["White cannot be placed over bright shots", "It changes the pixel brightness very little", "Bright shots remove all overlays"],
            answer: 1,
            explanation: "0.9 becomes only 0.95, a difference of 0.05."
        },
        {
            question: "What is true of a watermark?",
            choices: ["It is branding, and a corner mark can be cropped out", "It stops all copying of the video", "It must cover the whole frame"],
            answer: 0,
            explanation: "A watermark does not protect a video from being copied."
        }
    ]
};
