// Basics, unit 2, lesson 1 (pilot of the task-first format): try the edit, then the idea, then a new clip.
// Average shot length follows the usual definition (running time divided by the number of shots); its limits (a few
// very long shots skew the mean) are why the median is taught too. All numbers are checked in
// tests/content-creation-unit2-facts.test.js. "A change every few seconds" is a rule of thumb, and is taught as one.
// The format is checked by tests/task-lessons.test.js: the task comes first, the reading stays short.
export const storytellingAndPacing = {
    slug: "storytelling-and-pacing",
    title: "Storytelling and pacing",
    summary: "Tighten a talking clip by ear and by eye, then measure the pace and apply it to a new clip.",
    minutes: 14,
    format: "task",
    lesson: "/lessons/tighten-pacing.html",
    sections: [
        {
            heading: "Try it first",
            blocks: [
                {
                    type: "task", id: "task-tighten", title: "Tighten the pacing",
                    goal: "This talking clip has a hook, two points, and a long pause after each. Cut the pauses so it keeps moving, and keep every word of the talking. In the audio lane, the flat stretches are silence.",
                    page: "/lessons/tighten-pacing.html"
                }
            ]
        },
        {
            heading: "What you just did",
            blocks: [
                "You sped the video up without speeding anyone up. Pacing is how fast a video gives the viewer something new, and a pause gives nothing. Ripple delete closes the gap, so the savings add up.",
                {
                    type: "fill", id: "pause-math",
                    question: "A 60-second clip has six pauses of 1.5 seconds each. You ripple delete every pause. How many seconds long is the clip now?",
                    answers: ["51"],
                    hint: "Six pauses of 1.5 s is 9 s removed.",
                    explanation: "6 x 1.5 = 9 seconds removed, and 60 - 9 = 51."
                },
                "There is no ideal shot length. A shot earns its time while it still shows or says something new, and the moment it stops, cut."
            ]
        },
        {
            heading: "Put a number on it",
            blocks: [
                "Average shot length is the running time divided by the number of shots. Lower means faster cutting.",
                {
                    type: "fill", id: "asl-basic",
                    question: "A 45-second video is made of 15 shots. What is the average shot length in seconds?",
                    answers: ["3"],
                    hint: "45 divided by 15.",
                    explanation: "45 / 15 = 3 seconds per shot on average."
                },
                "The average can mislead: a few very long shots drag it up. The median, the middle value when the shots are sorted, shows the typical shot.",
                {
                    type: "trace", id: "asl-trace",
                    question: "Seven shots last 2, 2, 2, 3, 3, 4 and 30 seconds. Work out the total, the mean (to one decimal place) and the median. The first row is done.",
                    columns: ["Measure", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Number of shots", "7"],
                        ["Total length (s)", { answer: "46" }],
                        ["Mean (s)", { answer: "6.6" }],
                        ["Median (s)", { answer: "3" }]
                    ],
                    hint: "Total is the sum. Mean is total divided by 7. The median is the 4th value in the sorted list.",
                    explanation: "2+2+2+3+3+4+30 = 46 seconds. 46 / 7 = 6.57, so 6.6. Sorted, the middle (4th) shot is 3 seconds. The one 30-second shot pulls the mean up to twice the median."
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
                        "Let shots run longer, so the moment can breathe",
                        "Cut every shot to 1 second to keep energy up",
                        "Add a caption and a sound on every single cut"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That would feel frantic and fight the feeling of the story.",
                        "Too many changes at once is a loud pace that does not suit a quiet subject."
                    ],
                    explanation: "Pace serves the story. A calm subject asks for calm pacing, so do not tighten everything the same amount."
                }
            ]
        }
    ],
    recap: [
        "Pacing is how fast a video gives new information. A shot earns its time while it still shows or says something new.",
        "Cutting pauses adds up: six 1.5 s pauses removed from 60 s leaves 51 s. Average shot length is running time over shots, and the median shows the typical shot when a few are very long.",
        "Match the pace to the feeling: a calm story can breathe, a quick tutorial should not."
    ],
    quiz: [
        {
            question: "What is pacing?",
            choices: ["How fast the video gives new information", "How loud the audio is in the mix", "How long the export takes to finish"],
            answer: 0,
            explanation: "Too slow and viewers drift, too fast and they cannot follow."
        },
        {
            question: "A 60-second video has 20 shots. What is the average shot length?",
            choices: ["0.33 seconds", "3 seconds", "20 seconds"],
            answer: 1,
            explanation: "60 / 20 = 3."
        },
        {
            question: "Shots last 1, 1, 2, 2 and 14 seconds. Which number best describes a typical shot?",
            choices: ["The mean, 4 seconds", "The longest, 14 seconds", "The median, 2 seconds"],
            answer: 2,
            explanation: "The one long shot pulls the mean up to 4 seconds. The middle value is 2."
        },
        {
            question: "A 90-second clip has four pauses of 2 seconds. You ripple delete them all. How long is it now?",
            choices: ["88 seconds", "86 seconds", "82 seconds"],
            answer: 2,
            explanation: "4 x 2 = 8 seconds removed, and 90 - 8 = 82."
        }
    ]
};
