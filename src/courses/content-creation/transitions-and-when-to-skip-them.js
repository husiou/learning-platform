// Basics, unit 2, lesson 4 (practice last): transitions and why the plain cut is usually right.
export const transitionsAndWhenToSkipThem = {
    slug: "transitions-and-when-to-skip-them",
    title: "Transitions and when to skip them",
    summary: "Cut, dissolve, fade and wipe: what each says to the viewer, and why the plain cut is usually right, then test it yourself.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "What a transition says",
            blocks: [
                "A cut is the instant switch from one shot to the next. Viewers hardly notice it, which is why it is the default. A transition is anything else you put between two shots, and each one says something.",
                "A dissolve blends one shot into the next and suggests time passing or a softer change of mood. A fade to black usually signals an ending or a big break, and a fade up from black opens a scene. A wipe pushes one shot across another and feels graphic and playful, so it suits fast, light videos more than serious ones.",
                "A dissolve needs spare footage. Both clips play together for a moment, so each needs a little extra beyond the cut point. If you trimmed tight, the editor has nothing to blend, so leave a bit extra when you trim.",
                "Ask what a transition says before you add one. If the answer is only that it looks cool, use a cut. Pick one or two styles for the whole video and use them for the same job each time, so the viewer learns the pattern.",
                {
                    type: "choice", id: "transition-meaning",
                    question: "You want to show that time has passed between two scenes. Which transition fits?",
                    choices: [
                        "A wipe",
                        "No transition ever works for that",
                        "A dissolve"
                    ],
                    answer: 2,
                    feedback: [
                        "A wipe feels graphic and playful, not like time passing.",
                        "A dissolve is the usual way to suggest it.",
                        ""
                    ],
                    explanation: "A dissolve softens the change and suggests time has gone by."
                },
                {
                    type: "choice", id: "dissolve-footage",
                    question: "A dissolve will not work between two tightly trimmed clips. Why?",
                    choices: [
                        "Dissolves only work on long clips",
                        "Each needs spare footage to blend",
                        "Trimmed clips lose their audio"
                    ],
                    answer: 1,
                    feedback: [
                        "Length is not the issue. The extra footage beyond the edge is.",
                        "",
                        "Trimming does not remove the audio."
                    ],
                    explanation: "A dissolve plays both clips at once, so each needs footage beyond its edge."
                },
                {
                    type: "choice", id: "default-cut",
                    question: "Why is the plain cut the default?",
                    choices: [
                        "It is the only one editors can make",
                        "Viewers barely notice it",
                        "It makes videos longer"
                    ],
                    answer: 1,
                    feedback: [
                        "Every editor can make transitions. The cut is just usually right.",
                        "",
                        "A cut does not change how long the video is."
                    ],
                    explanation: "Effects pull attention to the editing. A cut keeps it on the story."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-transitions", title: "Too many, then just enough",
                    brief: "Take four short shots of anything and edit them into one video. First put a different transition between every pair. Then re-edit with plain cuts and keep only one transition, the one you can explain.",
                    rules: [
                        "Four shots, three joins",
                        "First pass: a different transition on every join",
                        "Second pass: plain cuts, with at most one transition you can justify in a sentence",
                        "Watch both passes at normal speed before deciding"
                    ],
                    push: "Try the one you kept in a different place and see if it still means the same thing.",
                    reflect: {
                        question: "How did the second pass compare?",
                        options: [
                            { label: "It felt cleaner and more confident", next: "That is the usual result. Notice how the one remaining transition stands out more because it is alone." },
                            { label: "The first one was more fun", next: "Fun is a real reason, as long as it fits the video. Try a version where the style matches the mood, like wipes for a quick light video." },
                            { label: "I could not tell much difference", next: "That is fine on fast edits. Try the longest dissolve you can and notice how it slows things down." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "The plain cut is the default because viewers barely notice it, so the story stays in front.",
        "A dissolve suggests time passing, a fade marks an ending or a break, and a wipe is graphic and playful.",
        "A dissolve needs spare footage past each cut, and you should be able to say what a transition says before you use it."
    ],
    quiz: [
        {
            question: "Why is the plain cut usually right?",
            choices: ["Viewers hardly notice it", "Transitions are hard to make", "It looks fancy"],
            answer: 0,
            explanation: "That keeps attention on the story."
        },
        {
            question: "What does a fade to black usually signal?",
            choices: ["A fast joke", "A new angle", "An ending or a big break"],
            answer: 2,
            explanation: "The picture darkens until nothing is left."
        },
        {
            question: "What does a dissolve need that a cut does not?",
            choices: ["A longer clip", "A new track", "Spare footage"],
            answer: 2,
            explanation: "Both clips play together for a moment."
        },
        {
            question: "How should you choose a transition?",
            choices: ["Use a new one on every cut", "Ask what it says first", "Pick the longest one"],
            answer: 1,
            explanation: "Use one or two styles, for the same job each time."
        }
    ]
};
