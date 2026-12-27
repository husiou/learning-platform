// Basics, unit 5, lesson 4 (practice last): lower thirds and watermarks. Where they sit and why, with no safe-area or opacity arithmetic.
export const lowerThirdsAndWatermarks = {
    slug: "lower-thirds-and-watermarks",
    title: "Lower thirds and watermarks",
    summary: "Name people with a lower third, keep a watermark visible but unobtrusive, and know where each belongs, then add both to a clip.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "Lower thirds and watermarks",
            blocks: [
                "A lower third is a text or graphic in the lower part of the frame that names a speaker and gives a role, location or short note. Most have two lines, a name then a title or place. They are useful with the sound on, and more so for people watching on mute. Skip one when the footage already tells the viewer what they need, and show it only long enough to read, with a short fade or slide. A name that stays up all the time becomes clutter.",
                {
                    type: "choice", id: "lower-third-time",
                    question: "How long should a lower third stay on screen?",
                    choices: [
                        "The whole video",
                        "Only a single frame",
                        "Just long enough to read, then leave"
                    ],
                    answer: 2,
                    feedback: [
                        "A name that never leaves becomes clutter.",
                        "That is far too short to read.",
                        ""
                    ],
                    explanation: "Show it long enough to read, with a short fade, then let it go."
                },
                "Keep text out of the outer edges of the frame, so it cannot be clipped by any screen. On vertical video the bottom belongs to the app's interface, so place a lower third around the middle of the height, not at the very bottom, and preview in the app, since layouts change.",
                "A watermark is a small logo or name kept on screen to show who made the video. Put it in a corner, make it small, and keep the same position, size and opacity on every video so it looks like a brand. Around half opacity is a starting point, though it depends on your logo. A watermark that is too faint disappears over bright footage, so check it on your brightest and darkest shots.",
                "Keep a watermark away from faces, key action, captions and the app's buttons. It is also not protection. Anyone can crop or cover a corner mark, so place it where removing it would damage the picture, or accept it is for branding, not security.",
                {
                    type: "choice", id: "watermark-security",
                    question: "Is a corner watermark a strong way to stop people reusing your video?",
                    choices: [
                        "Yes, it cannot be removed",
                        "No, it can be cropped or covered",
                        "Yes, if it is very faint"
                    ],
                    answer: 1,
                    feedback: [
                        "Anyone can crop or cover a corner mark.",
                        "",
                        "A faint one is even easier to remove."
                    ],
                    explanation: "A watermark is for branding, not security."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-time-the-name", title: "Time the name",
                    brief: "Add a lower third and try it on screen for three different lengths. Read it aloud at a natural speed each time, and keep the one that gives you a beat to spare.",
                    rules: ["One two-line lower third", "Try three different lengths", "Read it aloud each time"],
                    lookFor: ["Can you read the name at a natural speed with a beat to spare?", "Did the shortest version feel rushed?"]
                },
                {
                    type: "make", id: "make-lower-third-watermark", title: "Name the speaker, mark your work",
                    brief: "Take a short clip of someone speaking, and add a two-line lower third that appears, stays just long enough to read, and leaves. Then add your own simple watermark in a corner, and check both on a bright shot and a dark shot.",
                    rules: [
                        "A two-line lower third: a name, then a role or place",
                        "It fades in and out, and stays only as long as it takes to read",
                        "A small watermark in a corner, with the same position and opacity throughout",
                        "Test the watermark on a bright shot and a dark one"
                    ],
                    lookFor: ["Does the lower third leave before it becomes clutter?", "Can you still see the watermark on the bright shot?"],
                    push: "Design a lower third in your own style, with the same fonts and colours as your watermark, so they look like one brand.",
                    reflect: {
                        question: "What needed the most adjusting?",
                        options: [
                            { label: "How long the lower third stayed", next: "Timing is the skill. Read it aloud once at a natural speed, and show it a beat longer than that." },
                            { label: "The watermark's visibility on bright shots", next: "Try a slightly bolder opacity, or add a subtle outline so it holds up on bright footage." },
                            { label: "Where they sat on the frame", next: "Preview in the app if you can, and keep both away from faces and from the very edges." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A lower third names a speaker. Show it long enough to read, then let it go.",
        "Keep text away from the frame's edges, and from the bottom of vertical video where the app draws.",
        "A watermark is branding, not security. Keep it small, consistent, and visible on bright and dark footage."
    ],
    quiz: [
        {
            question: "You want to name a speaker in the lower part of the frame. What is that called?",
            choices: ["A watermark", "A lower third", "A transition"],
            answer: 1,
            explanation: "It usually names a speaker and gives a role or place."
        },
        {
            question: "You want people to know who made a video. What do you add?",
            choices: ["A small watermark", "A huge logo", "A flash"],
            answer: 0,
            explanation: "It is for branding, not security."
        },
        {
            question: "You place a lower third in vertical video. Where does it go?",
            choices: ["At the very bottom", "At the very top", "Around the middle of the height"],
            answer: 2,
            explanation: "The app draws its interface at the bottom."
        }
    ]
};
