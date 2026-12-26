// Basics, unit 2, lesson 2: choosing where a cut lands. Murch's six priorities are from Walter Murch's book In the
// Blink of an Eye; the weights are his own rough judgment (as reported by secondary sources), not measurements.
// Numbers are checked in tests/content-creation-unit2-facts.test.js.
export const whereToCut = {
    slug: "where-to-cut",
    title: "Where to cut",
    summary: "How to choose the exact moment of a cut: for feeling first, on movement, and between words when you edit speech.",
    minutes: 28,
    sections: [
        {
            heading: "Cut for a reason, in order of importance",
            blocks: [
                {
                    type: "choice", id: "pretest-priority", pretest: true,
                    question: "Before we explain it: two possible cut points. One is a perfect match with the hand position in the previous shot, but it lands slightly after the moment the scene turns sad. The other loses a tiny bit of matching but lands right on that moment. Which would many professional editors choose?",
                    choices: [
                        "The one with the perfect hand position",
                        "Whichever one is faster to cut",
                        "The one that lands on the sad moment"
                    ],
                    answer: 2,
                    feedback: [
                        "Matching matters, but many editors rank it below what the viewer feels.",
                        "Effort is not a reason to pick a cut point.",
                        ""
                    ],
                    explanation: "Editor Walter Murch ranks what the cut does to the viewer's feelings above how neatly the picture matches."
                },
                "Walter Murch, an Oscar-winning film editor, describes six things a good cut should do, in order of importance: emotion, story, rhythm, eye trace (where the viewer is looking), the flat layout of the picture, and the 3D space of the scene. He gave them rough weights: 51, 23, 10, 7, 5 and 4. They are one editor's judgment, not measurements, but the order is useful. If you must give something up, give up the last ones first. Do not give up the feeling of the scene to keep a hand in exactly the right place.",
                {
                    type: "fill", id: "murch-sum",
                    question: "Murch's six weights are 51, 23, 10, 7, 5 and 4. What do they add up to?",
                    answers: ["100"],
                    hint: "Add them one at a time.",
                    explanation: "51 + 23 + 10 + 7 + 5 + 4 = 100, so they read as percentages of how much each one matters to a cut."
                },
                {
                    type: "choice", id: "give-up-first",
                    question: "A cut cannot satisfy everything. According to Murch's order, which would you give up first?",
                    choices: [
                        "The emotion of the moment",
                        "The 3D space of the scene",
                        "The story the cut tells"
                    ],
                    answer: 1,
                    feedback: [
                        "Emotion is first on the list, so it is the last thing to give up.",
                        "",
                        "Story is second, so it is near the end of what you should sacrifice."
                    ],
                    explanation: "The list is also a sacrifice order. Give up the smaller, later items before the earlier ones."
                }
            ]
        },
        {
            heading: "Cut on action",
            blocks: [
                "When someone moves, a cut during the movement is much less noticeable than a cut while they stand still. The viewer's eye follows the motion, and the new shot picks it up. This is often called cutting on action. For someone standing up from a chair, cut as they rise, and let the next shot, from a different angle, show the rest of the movement.",
                "The two shots should overlap a little in the action. If one shot ends mid-way and the next starts with the movement already complete, the person seems to skip forward.",
                {
                    type: "choice", id: "action-point",
                    question: "A person reaches for a cup. You have a wide shot and a close-up of the same action. Where is the cut least noticeable?",
                    choices: [
                        "After the hand has finished and rested",
                        "Part of the way through the reach",
                        "Before the person has moved at all"
                    ],
                    answer: 1,
                    feedback: [
                        "Cutting at rest is fine, but it is more noticeable, because the eye has nothing to follow.",
                        "",
                        "Cutting before any movement gives the eye nothing to carry across the cut."
                    ],
                    explanation: "A cut in the middle of movement hides itself, because the eye is following the motion."
                }
            ]
        },
        {
            heading: "Cutting speech",
            blocks: [
                "In talking videos you cut speech all the time: to remove an \"um\", a stumble or a repeated word. Cut between words, never in the middle of one. A cut inside a word leaves a clipped sound. After you remove something, leave a short natural gap so the speech does not sound rushed. A few frames is often enough, and 6 frames is 0.2 seconds at 30 frames per second.",
                {
                    type: "fill", id: "gap-seconds",
                    question: "At 30 frames per second, how many seconds is a gap of 6 frames?",
                    answers: ["0.2", ".2"],
                    hint: "6 divided by 30.",
                    explanation: "6 / 30 = 0.2 seconds. At 24 frames per second the same 6 frames would be 0.25 seconds."
                },
                "Sometimes a cut makes a faint click, because the background sound changes at that point. A very short audio fade across the cut, a few frames long, usually smooths it. The sound lessons come back to this.",
                {
                    type: "fill", id: "um-math",
                    question: "You remove 10 filler words, each 0.4 seconds long, from a 3-minute recording. How many seconds long is it afterwards?",
                    answers: ["176"],
                    hint: "3 minutes is 180 seconds. Ten fillers of 0.4 s is 4 s.",
                    explanation: "10 x 0.4 = 4 seconds removed, and 180 - 4 = 176. Small cuts add up, but the speaker sounds clearer."
                }
            ]
        },
        {
            heading: "Judging a cut",
            blocks: [
                "To judge a cut, play it, do not scrub it. Watch the section at normal speed, a few times, and ask where your attention drifts or where you get lost. Scrubbing back and forth teaches you the footage, not the experience. If you notice the cut, it is usually because of a flash of black, a jump in the sound or a change in the action, and one of those can be fixed.",
                {
                    type: "choice", id: "judge-cut",
                    question: "You are checking a cut you just made. What is the most reliable way to judge it?",
                    choices: [
                        "Play it at normal speed and see whether you notice it",
                        "Scrub through it slowly, frame by frame",
                        "Check that both clips have the same length"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Frame by frame shows precision, but not what a viewer feels at normal speed.",
                        "Length has no bearing on whether a cut feels right."
                    ],
                    explanation: "Viewers watch at normal speed, so test it the same way."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Cutting in the middle of a word. Removing every breath so that the speaker sounds robotic. Matching tiny details of the picture while the scene's feeling gets lost. Cutting after the action has finished, when cutting during it would hide the cut. Judging a cut only by scrubbing."
                }
            ]
        }
    ],
    recap: [
        "Choose a cut point for what the viewer feels first, then story, then rhythm. Murch's weights are 51, 23, 10, 7, 5 and 4, and they are one editor's judgment.",
        "Cut on action: a cut during a movement hides itself, because the eye follows the motion.",
        "Cut speech between words, never inside one, and leave a short natural gap. 6 frames is 0.2 s at 30 fps.",
        "A faint click at a cut can be smoothed with a very short audio fade.",
        "Judge a cut by playing it at normal speed, not by scrubbing."
    ],
    quiz: [
        {
            question: "According to Murch, which of these matters most in a cut?",
            choices: ["3D space", "Eye trace", "Emotion"],
            answer: 2,
            explanation: "Emotion carries the most weight in his list."
        },
        {
            question: "Murch's weights for emotion, story and rhythm are 51, 23 and 10. How much do those three add up to?",
            choices: ["74", "94", "84"],
            answer: 2,
            explanation: "51 + 23 + 10 = 84, leaving 16 for the other three."
        },
        {
            question: "What is cutting on action?",
            choices: ["Cutting only when everyone is still", "Cutting during a movement", "Cutting at the end of every sentence"],
            answer: 1,
            explanation: "The eye follows the movement and misses the cut."
        },
        {
            question: "Where should you cut when removing an \"um\" from speech?",
            choices: ["Between words, not inside one", "In the middle of the \"um\"", "At exactly the same spot every time"],
            answer: 0,
            explanation: "A cut inside a word leaves a clipped sound."
        },
        {
            question: "How long is a gap of 12 frames at 24 frames per second?",
            choices: ["0.5 seconds", "0.2 seconds", "1.2 seconds"],
            answer: 0,
            explanation: "12 / 24 = 0.5."
        },
        {
            question: "You remove 15 fillers of 0.3 seconds each. How much shorter is the video?",
            choices: ["45 seconds", "0.45 seconds", "4.5 seconds"],
            answer: 2,
            explanation: "15 x 0.3 = 4.5."
        },
        {
            question: "What can a very short audio fade across a cut remove?",
            choices: ["The need to cut on action", "A faint click from a sudden change in background sound", "The silence between two sentences"],
            answer: 1,
            explanation: "The fade is only a few frames long, so the viewer does not notice it."
        },
        {
            question: "Why is it risky to remove every breath from a speaker?",
            choices: ["Breaths are required by the export format", "The speech starts to sound rushed and robotic", "It makes the file larger"],
            answer: 1,
            explanation: "A short natural gap keeps speech sounding human."
        },
        {
            question: "How should you judge a cut you just made?",
            choices: ["Watch it at normal speed", "Scrub it frame by frame only", "Compare the clip lengths"],
            answer: 0,
            explanation: "Viewers watch at normal speed, so check it the same way."
        }
    ]
};
