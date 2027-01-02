// Growth, unit 3, lesson 2 (practice last): learning from changes by testing one at a time, and not over-reading a single result.
export const testingOneChangeAtATime = {
    slug: "testing-one-change-at-a-time",
    title: "Testing one change at a time",
    summary: "Learn what works by changing one thing, comparing fairly, and not reading too much into a single video.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Change one thing",
            blocks: [
                "You will never know for certain why a video did well or badly, but you can learn a lot by testing. The rule is simple: change one thing at a time. If you change the title, the cover, the opening and the length all at once, and the video does better, you cannot say which change helped.",
                "Decide before you post what you are testing and what you expect. For example, you might test a cover with a face against one with only the result. Some platforms let you test two covers or two titles on the same video, which is the fairest comparison because everything else is the same. If yours does not, compare similar videos made close together.",
                {
                    type: "choice", id: "one-change",
                    question: "You change the title, the opening and the length at once, and views rise. What can you say?",
                    choices: [
                        "You cannot tell which change helped",
                        "The new title worked",
                        "The length is the reason"
                    ],
                    answer: 0,
                    feedback: ["", "It might have been, but nothing separates it from the other changes.", "It may be, but there is no way to know from this."],
                    explanation: "With several changes at once, any of them could be the cause."
                },
                "Be careful with small samples. One video doing better or worse could be luck, timing, a holiday, or something in the news. Look for a pattern across several videos before you draw a conclusion. Keep a simple log: what you changed, what you expected, and what happened. After a few entries, the log will show you what you have learned, and what you only guessed.",
                {
                    type: "choice", id: "small-sample",
                    question: "One video with a new style did badly. What is the sensible conclusion?",
                    choices: [
                        "Try it a few more times",
                        "The style can never work",
                        "Change everything else as well"
                    ],
                    answer: 0,
                    feedback: ["", "One result is too little to decide that.", "Changing more at once makes it even harder to learn anything."],
                    explanation: "A single result can be luck, so look for a pattern across several."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-test", title: "A fair test",
                    brief: "Choose one thing you want to learn, such as which kind of cover or opening works better. Make two versions that differ only in that one thing, and compare them fairly. Write down what you expected, what happened, and what you would test next.",
                    rules: [
                        "One thing tested, with everything else kept the same",
                        "Write your expectation before you post",
                        "Compare fairly: the same video with two covers, or two similar videos posted close together",
                        "A short log entry: what you changed, expected, saw, and will test next"
                    ],
                    lookFor: ["Did you change only one thing between the two versions?", "Did you write your expectation before the result, so you cannot fool yourself?"],
                    push: "Repeat the test on a second pair of videos and see whether the same version wins.",
                    reflect: {
                        question: "What was hardest about keeping it fair?",
                        options: [
                            { label: "Changing only one thing", next: "It is tempting to improve everything. Write down the one change first, and list the things you will keep the same." },
                            { label: "Not reading too much into one result", next: "Treat one result as a hint. If the same version wins again, you have something you can rely on." },
                            { label: "Remembering to log it", next: "Keep the log in the same place you keep your plans. A short line after every video is enough." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Change one thing at a time, or you cannot tell which change made the difference.",
        "Decide what you are testing and what you expect before you post, and compare fairly.",
        "One result can be luck. Look for a pattern across several videos, and keep a short log of what you changed and what happened."
    ],
    quiz: [
        {
            question: "You want to know if a face on the cover helps. What do you do?",
            choices: ["Test two covers on one video", "Change the whole channel look", "Ask one friend for their view"],
            answer: 0,
            explanation: "Changing only the cover means any difference is about the cover."
        },
        {
            question: "A video posted on a holiday did worse than usual. What might be going on?",
            choices: ["The timing may be the reason", "The video itself must be bad", "The title was definitely wrong"],
            answer: 0,
            explanation: "Outside events can move results, so one video is a weak clue."
        },
        {
            question: "Why write your expectation before you see the result?",
            choices: ["So you cannot fool yourself", "Every platform requires it of you", "It quietly changes the result"],
            answer: 0,
            explanation: "A written guess shows honestly what you learned and what surprised you."
        },
        {
            question: "Your test version did better twice in a row. What can you say?",
            choices: ["A pattern worth trusting more", "It is now proven for ever", "Nothing can be said at all"],
            answer: 0,
            explanation: "A repeated result is stronger evidence than a single one."
        }
    ]
};
