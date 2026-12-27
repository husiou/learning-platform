// Basics, unit 2, lesson 2 (practice last): where to cut. The ideas and the habit of judging a cut by playing it; no numbers.
export const whereToCut = {
    slug: "where-to-cut",
    title: "Where to cut",
    summary: "Choose the moment of a cut for feeling first, on movement, and between words, then try it on a real action.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "How to choose a cut",
            blocks: [
                "Walter Murch, an Oscar-winning film editor, ranks what a good cut should do. Emotion comes first, then story, then rhythm, and the technical things, like where the viewer is looking, come after. So when two cut points compete, pick the one that keeps the feeling, even if the picture does not match perfectly.",
                "When someone moves, a cut during the movement is much less noticeable than a cut while they stand still. The viewer's eye follows the motion and the new shot picks it up. This is called a cut on action. Cut as someone starts to stand, and show them finishing in the next shot, with a little of the movement overlapping.",
                "In talking videos, cut between words, never through one, and leave a short natural gap so the speech still breathes. If a cut clicks, a very short audio fade across it usually smooths it.",
                {
                    type: "choice", id: "cut-priority",
                    question: "Two cut points are possible. One matches the picture perfectly but breaks the mood. The other keeps the mood with a small picture mismatch. Which do you take?",
                    choices: [
                        "The one that matches the picture",
                        "Whichever is quicker to make",
                        "The one that keeps the mood"
                    ],
                    answer: 2,
                    feedback: [
                        "A perfect match in a scene that feels wrong is still a wrong scene.",
                        "Speed of making it is not what the viewer sees.",
                        ""
                    ],
                    explanation: "Feeling comes first. Viewers forgive a small mismatch, but not a broken mood."
                },
                {
                    type: "choice", id: "cut-moment",
                    question: "Someone stands up from a chair. Where is the cut least noticeable?",
                    choices: [
                        "Long after they are standing",
                        "As they start to rise",
                        "Before they move at all"
                    ],
                    answer: 1,
                    feedback: [
                        "With the movement done, the cut has nothing to hide behind.",
                        "",
                        "A cut on a still person is easy to spot."
                    ],
                    explanation: "Cut during the movement and the eye follows the action across the cut."
                },
                "To judge a cut, play it at normal speed a few times and notice where your attention drifts. Scrubbing back and forth teaches you the footage, not the experience.",
                {
                    type: "choice", id: "judge-cut",
                    question: "How do you best judge a cut?",
                    choices: [
                        "Scrub back and forth over it",
                        "Play it at normal speed and see how it feels",
                        "Check the numbers on the timeline"
                    ],
                    answer: 1,
                    feedback: [
                        "Scrubbing shows you the footage, not how it plays for a viewer.",
                        "",
                        "Numbers cannot tell you how a cut feels."
                    ],
                    explanation: "A viewer only ever sees it playing, so judge it playing."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-cut-on-action", title: "Cut on the move",
                    brief: "Film one simple action twice from two different spots, such as opening a door, sitting down or picking up a cup. Then cut the two shots together so the action seems to happen once. Make a second version cutting after the action is done, and compare them.",
                    rules: [
                        "Two shots of the same action from different spots",
                        "Finish between 5 and 12 seconds",
                        "Version one cuts during the movement, version two cuts after it ends",
                        "No music, so the cut has to do the work"
                    ],
                    lookFor: ["In version one, can you not see where the cut happened?", "Did you notice the cut in version two? Say why."],
                    push: "Find the exact moment in the movement where the cut vanishes, and try it a few frames earlier and later.",
                    reflect: {
                        question: "What did you notice about the two versions?",
                        options: [
                            { label: "The cut during the movement was hard to spot", next: "That is the effect. Try making it even less visible by overlapping a little more of the action between the shots." },
                            { label: "I could see both cuts", next: "That is a useful result. Look at whether the two shots were too different in angle, or the action did not overlap enough." },
                            { label: "The later cut felt like a jump forward", next: "Cutting after the action leaves the viewer waiting or skipping. Try starting the second shot just before the movement finishes." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Choose the cut that keeps the feeling first. Technical matching comes after.",
        "Cut during a movement (a cut on action) so the viewer's eye carries across, and cut between words in speech.",
        "Judge a cut by playing it at normal speed, not by scrubbing."
    ],
    quiz: [
        {
            question: "Two cut points compete: one keeps the feeling, one matches the picture exactly. Which do you pick?",
            choices: ["The one that keeps the feeling", "The one that matches exactly", "The faster one"],
            answer: 0,
            explanation: "Feeling comes before the technical matches."
        },
        {
            question: "Someone starts to stand up. Where do you cut?",
            choices: ["After they stop", "Before they move", "During the movement"],
            answer: 2,
            explanation: "The motion carries the viewer across the cut."
        },
        {
            question: "You need to cut inside a spoken line. Where?",
            choices: ["In the middle of a word", "Only at the start of a clip", "Between words"],
            answer: 2,
            explanation: "A cut inside a word leaves a clipped sound."
        },
        {
            question: "A cut looks fine when you scrub over it. What next?",
            choices: ["Scrub it more", "Play it at normal speed", "Trust the waveform"],
            answer: 1,
            explanation: "That is how a viewer experiences it."
        }
    ]
};
