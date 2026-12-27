// Basics, unit 2, lesson 1 (pilot of the task-first format): the idea, then the edit, then a new clip.
// No arithmetic: a creator needs to feel when a shot has stopped earning its time, not to compute an average.
// The format is checked by tests/task-lessons.test.js: the reading stays short and the practice comes last.
export const storytellingAndPacing = {
    slug: "storytelling-and-pacing",
    title: "Storytelling and pacing",
    summary: "Tighten a talking clip by ear and by eye, then apply the same instinct to a new clip.",
    minutes: 10,
    format: "task",
    lesson: "/lessons/tighten-pacing.html",
    sections: [
        {
            heading: "How pacing works",
            blocks: [
                "Cutting pauses makes a video feel faster without speeding anyone up. Pacing is how fast a video gives the viewer something new, and a pause gives them nothing, so every pause you cut is time they do not have to wait.",
                {
                    type: "choice", id: "why-cut-pauses",
                    question: "Why does cutting a pause make a talking video feel quicker and more confident?",
                    choices: [
                        "The speaker is actually talking faster",
                        "Shorter videos are always better",
                        "The viewer gets the next thing sooner"
                    ],
                    answer: 2,
                    feedback: [
                        "The speaker is the same. You only removed the waiting.",
                        "Length is not the point. A longer video can still feel fast if it keeps giving something new.",
                        ""
                    ],
                    explanation: "Pacing is the rate of new information. Removing dead time raises it without touching the content."
                },
                "There is no ideal shot length. A shot earns its time while it still shows or says something new, and the moment it stops, cut.",
                {
                    type: "choice", id: "shot-test",
                    question: "A shot of someone chopping onions has already shown the whole technique. It runs another 6 seconds. What is the problem?",
                    choices: [
                        "Any shot over 5 seconds is always too long",
                        "It is no longer giving the viewer anything new",
                        "Chopping is too boring to show on screen"
                    ],
                    answer: 1,
                    feedback: [
                        "There is no length that is always too long. The test is what the shot still shows.",
                        "",
                        "The subject is fine. The extra seconds are what slow it down."
                    ],
                    explanation: "Hold a shot while it still gives the viewer something. When it stops, cut."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-tighten", title: "Tighten the pacing",
                    goal: "This talking clip has a hook, two points, and a long pause after each. Cut the pauses so it keeps moving, and keep every word of the talking. In the audio lane, the flat stretches are silence.",
                    page: "/lessons/tighten-pacing.html"
                }
            ]
        },
        {
            heading: "Now a new clip",
            blocks: [
                {
                    type: "task", id: "task-recipe", title: "Tighten a recipe clip", extra: "recipe",
                    goal: "Same skill, new footage. This clip also has an \"um...\" stumble. Decide what the viewer does not need.",
                    page: "/lessons/tighten-recipe.html"
                },
                {
                    type: "choice", id: "match-feeling",
                    question: "You are editing a quiet video about a grandparent's old house. Which approach fits it best?",
                    choices: [
                        "Cut every shot to 1 second to keep energy up",
                        "Let shots run longer, so the moment can breathe",
                        "Add a caption and a sound on every single cut"
                    ],
                    answer: 1,
                    feedback: [
                        "That would feel frantic and fight the feeling of the story.",
                        "",
                        "Too many changes at once is a loud pace that does not suit a quiet subject."
                    ],
                    explanation: "Pace serves the story. A calm subject asks for calm pacing, so do not tighten everything the same amount."
                }
            ]
        }
    ],
    recap: [
        "Pacing is how fast a video gives new information. A shot earns its time while it still shows or says something new.",
        "Cutting pauses and stumbles makes a video feel faster and more confident, because the viewer waits less.",
        "Match the pace to the feeling: a calm story can breathe, a quick tutorial should not."
    ],
    quiz: [
        {
            question: "A viewer says your video dragged. What is the likely cause?",
            choices: ["Shots kept going after they said anything new", "The audio was too loud", "The export was slow"],
            answer: 0,
            explanation: "Too slow and viewers drift, too fast and they cannot follow."
        },
        {
            question: "You keep one long shot because it still shows something new. Is that fine?",
            choices: ["No, always cut", "Only if it has sound", "Yes, it earns its time"],
            answer: 2,
            explanation: "The test is whether the shot is still giving the viewer something."
        },
        {
            question: "A talking clip has a long silent pause after each point. What does cutting the pauses do?",
            choices: ["Changes what the speaker says", "Makes the audio quieter", "Makes it feel quicker without changing what is said"],
            answer: 2,
            explanation: "You remove the waiting, and every word stays."
        },
        {
            question: "You are editing a quiet, emotional story. Which edit fits?",
            choices: ["A new cut every half second", "Longer shots that let moments breathe", "A loud effect on every cut"],
            answer: 1,
            explanation: "Pace should serve the feeling of the story."
        }
    ]
};
