// Growth, unit 3, lesson 1 (practice last): what the common analytics measures tell you, and which to watch. Concepts, with no arithmetic.
export const readingYourAnalytics = {
    slug: "reading-your-analytics",
    title: "Reading your analytics",
    summary: "What shown, clicked, watched and kept tell you, and why views alone can mislead you about what is working.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Follow the viewer's path",
            blocks: [
                "Analytics can feel like a wall of numbers. It is easier to read if you follow the path a viewer takes. First, the platform shows your video to some people. Then some of them click or stop on it. Then they watch for a while. Then some stay to the end, and some do something afterwards, such as following, liking or watching another video of yours. Each step has a measure, and each points at a different part of your work.",
                "How many people were shown your video, often called impressions, tells you how widely the platform tried it. The share who chose it, the click-through or view rate, tells you whether your package worked. How long people watched, and a retention graph of where they left, tells you about the hook, the pace and the story. What they did afterwards tells you whether they wanted more of you. A low share who click means work on the title and cover. A steep early drop means work on the hook.",
                {
                    type: "choice", id: "analytics-package",
                    question: "Many people were shown your video, but few chose to watch it. What does that point to?",
                    choices: [
                        "The title and cover are not working",
                        "The ending is too long",
                        "The music is too quiet"
                    ],
                    answer: 0,
                    feedback: ["", "Viewers who never clicked have not reached the ending.", "They never got far enough to hear the music."],
                    explanation: "Being shown but not chosen is a problem with the package that made the offer."
                },
                "Be careful with views on their own. A total number of views does not say why, or whether the right people watched. A video can get many views from the wrong audience who leave at once, and another can get fewer views from exactly the people who follow you. Look at watch time and what viewers did afterwards, and compare each video with your own past videos, not with someone else's.",
                {
                    type: "choice", id: "views-mislead",
                    question: "A video gets a lot of views, but most people leave in the first seconds. What does that suggest?",
                    choices: [
                        "The package drew the wrong people",
                        "The video was a big success",
                        "The video simply needs more tags"
                    ],
                    answer: 0,
                    feedback: ["", "Views without staying do not show that it worked.", "Tags do not fix the reason people left."],
                    explanation: "Many views with an early drop usually means the package over-promised or drew the wrong people."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-analytics", title: "Read three of your videos",
                    brief: "Open the analytics for three of your videos. For each, follow the viewer's path: how widely it was shown, how many chose it, how long they watched, and where they left. Write one sentence saying which step is the weakest, and one change to try next.",
                    rules: [
                        "Pick three of your own videos, ideally with different results",
                        "For each, note how widely it was shown, how many chose it, and how long people watched",
                        "Find on the retention graph where most viewers left",
                        "One sentence on the weakest step for each, and one change to try next"
                    ],
                    lookFor: ["Does each weakest step point at something you can change, such as the package or the hook?", "Did you compare each video with your own others, and not someone else's?"],
                    push: "Put the three videos side by side and find one pattern they share, good or bad.",
                    reflect: {
                        question: "Which step was weakest most often?",
                        options: [
                            { label: "Getting chosen", next: "If few choose your video, work on the title and the cover before anything else. Try the test in the next lesson to compare two versions." },
                            { label: "Holding attention early", next: "A drop in the first seconds is a hook problem. Try moving your strongest moment to the front of your next video." },
                            { label: "Keeping people to the end", next: "A slow fade through the middle means the pace is dragging. Look at what the video was doing at the steepest part of the drop." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Follow the viewer's path: shown, chosen, watched, kept, and what they do afterwards. Each step points at a different part of your work.",
        "Low choice means work on the title and cover. An early drop means work on the hook. A slow fade means the pace is dragging.",
        "Views alone can mislead. Look at watch time and what viewers did next, and compare each video with your own others."
    ],
    quiz: [
        {
            question: "Your videos are chosen often, but people leave after a few seconds. What do you work on?",
            choices: ["The hook and its promise", "The profile picture used", "The day and time of posting"],
            answer: 0,
            explanation: "Viewers chose it, then left, so the opening did not deliver."
        },
        {
            question: "You see one video with fewer views than usual. What is a sensible step?",
            choices: ["Follow the path to the weak step", "Delete it from the channel", "Post it again right away"],
            answer: 0,
            explanation: "The path shows where people dropped out, so you know what to change."
        },
        {
            question: "A friend's video has ten times your views. What is the best use of that information?",
            choices: ["Compare with your own past videos", "Copy their title word for word", "Decide that you are failing at it"],
            answer: 0,
            explanation: "Different audiences and ages make others' numbers a poor comparison."
        },
        {
            question: "Which number best shows that people liked your video enough to want more?",
            choices: ["What they did next, like following", "Only the total number of views", "The number of words in the title"],
            answer: 0,
            explanation: "Actions after watching show interest beyond a single view."
        }
    ]
};
