// Advanced, unit 1, lesson 2 (practice last): the shape of a short video. Setup, turn, payoff, and cutting what does not serve it.
export const storyShapeForShortVideo = {
    slug: "story-shape-for-short-video",
    title: "The shape of a short video",
    summary: "Setup, turn and payoff: a simple shape for a video of any length, and how to cut everything that does not serve it.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Setup, turn, payoff",
            blocks: [
                "A video that holds attention usually has a shape, even a very short one. First comes a setup: what is this about, and what is at stake or missing? Then a turn: the moment something changes, goes wrong, or is revealed. Last comes a payoff: the result, the answer, or the feeling the video was building to.",
                "This works for a recipe, a tutorial or a joke. A recipe's setup is the dish you are about to make, the turn is the step that is tricky or surprising, and the payoff is the finished plate. A tutorial sets up a problem, turns on the key step, and pays off with the fixed result. If your video has no turn, it often feels flat, because nothing changes from start to end.",
                {
                    type: "choice", id: "flat-video",
                    question: "A video shows the same thing from start to finish, with nothing changing. What does it most likely lack?",
                    choices: [
                        "A turn, a moment where something changes",
                        "More music over the whole video",
                        "A longer title at the start"
                    ],
                    answer: 0,
                    feedback: ["", "Music does not fix a shape with nothing changing.", "A title does not add a change to the story."],
                    explanation: "Without a turn, nothing changes between the start and the end, so it feels flat."
                },
                "The shape also tells you what to cut. Every shot should do a job for the setup, the turn or the payoff. A shot that does none of them, however nice it looks, is a candidate to go. This is the hardest part of editing, because you often like the footage, but the viewer only sees what is there.",
                {
                    type: "choice", id: "beautiful-shot",
                    question: "You love a shot, but it does not help the setup, the turn or the payoff. What do you do?",
                    choices: [
                        "Keep it, because it looks good",
                        "Cut it, or save it for another video",
                        "Make it longer so it stands out"
                    ],
                    answer: 1,
                    feedback: ["A shot that does no job slows the video down, however good it looks.", "", "Making it longer makes the problem worse."],
                    explanation: "Each shot should serve the story. Save the rest for another time."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-story-shape", title: "Find the shape in your footage",
                    brief: "Take a set of clips from one event or one task. Decide what the setup, the turn and the payoff are. Edit it to about 30 seconds, and cut every shot that does not serve one of the three.",
                    rules: [
                        "Write one line each for the setup, the turn and the payoff before you cut",
                        "Around 30 seconds, built only from shots that serve one of the three",
                        "Cut at least two shots you like because they do not serve the shape",
                        "The turn must be something the viewer can see or hear, not just a caption"
                    ],
                    lookFor: ["Can someone tell what the setup, turn and payoff are after one watch?", "Is there any shot you could remove without anyone noticing?"],
                    push: "Make a version where the payoff comes first, and the rest answers how it happened. Compare which feels stronger.",
                    reflect: {
                        question: "What was hardest?",
                        options: [
                            { label: "Finding the turn", next: "A turn is any moment where something changes: a problem, a surprise, a result. If there is none, it may be that your video is a list, and a list can work, but then the order needs to build." },
                            { label: "Cutting shots I liked", next: "Everyone finds this hard. Keep a folder of good shots that did not fit, and you can use them in a video where they do a job." },
                            { label: "Keeping it short", next: "Cut the setup first. Most videos explain too much before anything happens, so see how little setup the viewer actually needs." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A video holds attention with a shape: a setup, a turn where something changes, and a payoff.",
        "If nothing changes from start to end, the video feels flat. Look for the turn.",
        "Every shot should serve the setup, the turn or the payoff. Cut or save the rest, even if you like it."
    ],
    quiz: [
        {
            question: "You are editing a tutorial. Which shot is the turn?",
            choices: ["The key step that fixes the problem", "The title at the start", "A thank-you at the end"],
            answer: 0,
            explanation: "The turn is where the problem gets solved, and that is when something changes."
        },
        {
            question: "Your edit is 50 seconds and feels slow. What is a good first step?",
            choices: ["Add a slower song", "Cut any shot that has no job", "Make every shot a bit longer"],
            answer: 1,
            explanation: "Cutting shots that serve nothing speeds the video up without losing the story."
        },
        {
            question: "A recipe video ends with the finished dish. Which part of the shape is that?",
            choices: ["The setup", "The turn", "The payoff"],
            answer: 2,
            explanation: "The finished result is what the video was building to."
        },
        {
            question: "A friend says your video has no point. What might be missing?",
            choices: ["A payoff for the viewer", "More filters and colour", "Extra clips of the place"],
            answer: 0,
            explanation: "A video without a payoff has nothing to build towards, so it feels pointless."
        }
    ]
};
