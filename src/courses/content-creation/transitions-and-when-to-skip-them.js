// Basics, unit 2, lesson 4: what common transitions mean, why the plain cut is the default, and why a transition
// needs spare footage (handles). The handle arithmetic is checked in tests/content-creation-unit2-facts.test.js.
export const transitionsAndWhenToSkipThem = {
    slug: "transitions-and-when-to-skip-them",
    title: "Transitions and when to skip them",
    summary: "Cut, dissolve, fade and wipe: what each one says to the viewer, and why most of the time the plain cut is right.",
    minutes: 28,
    sections: [
        {
            heading: "The cut is the default",
            blocks: [
                {
                    type: "choice", id: "pretest-transition", pretest: true,
                    question: "Before we explain it: a video has 12 cuts. Which approach do most editors recommend for most of them?",
                    choices: [
                        "A plain cut, with no effect",
                        "A different fancy transition on each one",
                        "A dissolve on every single cut"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Effects on every cut draw attention to the editing instead of the story.",
                        "If every cut dissolves, none of them stands out and the video feels slow."
                    ],
                    explanation: "A plain cut is invisible, and that is what you want most of the time."
                },
                "A cut is the instant switch from one shot to the next. Viewers have seen it so often that they hardly notice it, which is exactly why it is the default. A transition is anything else you put between two shots: a dissolve, a fade, a wipe. Each one tells the viewer something, so use it when you have something to say.",
                "Transitions are best used sparingly. If every cut has an effect on it, the effects stop meaning anything, and the viewer notices the editing instead of the story."
            ]
        },
        {
            heading: "What each one says",
            blocks: [
                "A dissolve gradually blends one shot into the next. It often suggests that time has passed, or a softer change of mood or place. A fade to black darkens the picture until nothing is left, and usually signals an ending or a big break. A fade up from black opens a video or a section. A wipe slides one shot across to replace another. It is a stylized effect that calls attention to itself, so it suits playful or fast-paced material.",
                {
                    type: "choice", id: "which-transition",
                    question: "You are ending a video about a long day, and want a calm, final feeling. Which transition fits?",
                    choices: [
                        "A fade to black",
                        "A fast wipe",
                        "A hard cut to a title"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A wipe is playful and draws attention to itself, which does not suit a calm ending.",
                        "A hard cut is abrupt, which works against a calm, final feeling."
                    ],
                    explanation: "A fade to black says that something has ended."
                },
                {
                    type: "fill", id: "wipe-word",
                    question: "The transition that slides one shot across the screen to replace another is called a what? (one word)",
                    answers: ["wipe"],
                    hint: "Think of wiping a window clean.",
                    explanation: "A wipe is a stylized transition. It draws attention to itself, so save it for playful or fast material."
                }
            ]
        },
        {
            heading: "Why a dissolve needs spare footage",
            blocks: [
                "In most editors a dissolve is centered on the cut: for a moment both clips are on screen together, blending. That means each clip has to keep playing past the cut point for half the dissolve. The first clip needs spare footage after its end, and the second needs spare footage before its start. These spare frames are the handles from the first lesson.",
                "If you trimmed a clip tightly, with no spare footage beyond the edge, the editor has nothing to blend with. Some editors refuse the transition, and others freeze a frame or shorten the effect. So plan for transitions when you trim, and leave a little extra.",
                {
                    type: "trace", id: "handle-trace",
                    question: "A dissolve is centered on a cut. For each length, how much spare footage does each clip need beyond the cut, in seconds, and what is the total across both clips? The first row is done.",
                    columns: ["Dissolve (s)", "Spare per clip (s)", "Both clips (s)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["1", "0.5", "1"],
                        ["0.5", { answer: "0.25" }, { answer: "0.5" }],
                        ["2", { answer: "1" }, { answer: "2" }]
                    ],
                    hint: "Each side needs half the dissolve. Both sides together equal the whole dissolve.",
                    explanation: "Half the dissolve on each side: 0.25 s for a 0.5 s dissolve, and 1 s for a 2 s one. Longer dissolves need more spare footage."
                },
                {
                    type: "fill", id: "handle-frames",
                    question: "A dissolve is 20 frames long, centered on a cut. How many spare frames does each clip need beyond the cut?",
                    answers: ["10"],
                    hint: "Half of 20.",
                    explanation: "10 frames on each side, so both clips together supply the 20 frames of the dissolve."
                }
            ]
        },
        {
            heading: "Choosing, and keeping a rhythm",
            blocks: [
                "Ask what the transition says before you add it. If the answer is \"it looks cool\", use a cut. Pick one or two transition styles for the whole video, and use them for the same job each time, such as a dissolve for a jump in time. A viewer learns the pattern, and it starts to mean something.",
                {
                    type: "choice", id: "consistency",
                    question: "Which plan for a 5-minute video makes the most sense?",
                    choices: [
                        "Mostly cuts, and one dissolve each time the scene moves forward in time",
                        "A different transition on every cut, to keep it exciting",
                        "No cuts, only dissolves, so it flows smoothly throughout"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Constant variety looks busy, and none of it carries a meaning.",
                        "Dissolves everywhere make the pacing feel slow and dreamy, whatever the content."
                    ],
                    explanation: "A small set of transitions, used for the same job every time, reads as a language."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Putting a transition on every cut. Using a long dissolve (a second or more) in a fast edit, which drags the pace. Trimming a clip so tightly that there is no spare footage for the transition. Mixing many transition styles in one short video. Using a dissolve to hide a jump cut, which looks like a ghost."
                }
            ]
        }
    ],
    recap: [
        "A plain cut is the default: viewers hardly notice it. Add a transition only when it says something.",
        "A dissolve often means time has passed, a fade to black means an ending or a big break, and a wipe is a stylized effect.",
        "A dissolve centered on a cut needs spare footage (handles) beyond the cut: half the dissolve on each clip. A 20-frame dissolve needs 10 frames each side.",
        "Plan for transitions when you trim, and leave a little extra on the clip ends.",
        "Pick one or two transition styles and use each for the same job every time."
    ],
    quiz: [
        {
            question: "What is the default way to join two shots?",
            choices: ["A plain cut", "A dissolve", "A wipe"],
            answer: 0,
            explanation: "A cut is the most invisible, so it is used most."
        },
        {
            question: "What does a dissolve often suggest?",
            choices: ["Time passing", "An error in the footage", "Music starting"],
            answer: 0,
            explanation: "It blends one shot gradually into the next, which feels like a soft change."
        },
        {
            question: "What does a fade to black usually signal?",
            choices: ["An ending or a big break", "A fast, playful moment", "A close-up coming next"],
            answer: 0,
            explanation: "The picture darkens until nothing is left."
        },
        {
            question: "Why can too many transitions hurt a video?",
            choices: ["The effects stop meaning anything and distract", "They make the file smaller", "They change the frame rate"],
            answer: 0,
            explanation: "If everything has an effect, nothing stands out."
        },
        {
            question: "A dissolve centered on a cut lasts 1.5 seconds. How much spare footage does each clip need?",
            choices: ["0.75 seconds", "1.5 seconds", "3 seconds"],
            answer: 0,
            explanation: "Half the dissolve is needed on each side."
        },
        {
            question: "A dissolve is 30 frames long. How many spare frames does the first clip need after the cut?",
            choices: ["15", "30", "60"],
            answer: 0,
            explanation: "Half of 30 is 15."
        },
        {
            question: "Why might a dissolve fail on a tightly trimmed clip?",
            choices: ["There is no spare footage to blend with", "Tight clips cannot have audio", "Dissolves only work on long clips"],
            answer: 0,
            explanation: "The clip has nothing beyond its edge to keep playing during the blend."
        },
        {
            question: "What question should you ask before adding a transition?",
            choices: ["What does it say to the viewer?", "How long is the effect?", "Is it available in this app?"],
            answer: 0,
            explanation: "If it only looks cool, a cut is usually better."
        },
        {
            question: "Which plan helps a viewer learn what your transitions mean?",
            choices: ["Use each style for the same job every time", "Use a new style on every cut", "Avoid cuts completely"],
            answer: 0,
            explanation: "A small, consistent set becomes a language."
        }
    ]
};
