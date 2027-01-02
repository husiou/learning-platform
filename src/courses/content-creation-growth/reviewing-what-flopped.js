// Growth, unit 3, lesson 4 (practice last): a short review of every video, and learning from the ones that did not work.
export const reviewingWhatFlopped = {
    slug: "reviewing-what-flopped",
    title: "Reviewing what flopped",
    summary: "Look back at every video with a few questions, learn from the ones that did not work, and keep going without taking it personally.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "A short review habit",
            blocks: [
                "Every creator makes videos that do not work. The difference between those who improve and those who stall is what they do next. Good creators look at the video with a few calm questions, learn one thing, and move on.",
                "A review takes ten minutes, about a week after posting, when most of the views have come in. Ask four questions. Was the idea right for my audience? Did the package get it chosen? Did the opening hold people, and where did they leave? Did the video deliver what it promised? The answers point at one of the four parts: the idea, the package, the hook, or the delivery. Pick the weakest part, and decide what you will try differently next time.",
                {
                    type: "choice", id: "review-question",
                    question: "A video was chosen often, but most people left in the first seconds. Which part needs work?",
                    choices: [
                        "The hook, or how it matched the package",
                        "The idea, because nobody wanted it",
                        "The posting day"
                    ],
                    answer: 0,
                    feedback: ["", "People chose it, so the idea drew them in. The opening lost them.", "The day would not explain why people left after choosing it."],
                    explanation: "People chose it and left, so look at the opening and at whether it matched the package."
                },
                "Try not to take it personally, and do not decide that one flop proves something about you. A video is a piece of work, and works can be improved. Notice what you would do differently, write it in your log, and make the next one. If you only ever look at the hits, you learn little. The flops often teach more, because they show you what not to repeat.",
                {
                    type: "choice", id: "flop-meaning",
                    question: "A video flops. What is the most useful response?",
                    choices: [
                        "Find the weakest part and try a fix next time",
                        "Decide you are not good at this",
                        "Delete it and forget it"
                    ],
                    answer: 0,
                    feedback: ["", "One result does not say anything about your ability.", "Without a look, you lose what it could teach."],
                    explanation: "Looking for the weakest part turns a flop into a lesson."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-review", title: "Review your weakest video",
                    brief: "Choose your least successful recent video. Run the four-question review: the idea, the package, the hook and the delivery. Decide which part was weakest, write one fix, and use it in your next video. Then do a review of your best video, so you know what worked.",
                    rules: [
                        "Choose your weakest recent video and your strongest",
                        "Answer the four questions for each: idea, package, hook, delivery",
                        "Name the weakest part of the weak one, and write one fix",
                        "Use the fix in your next video and note what happened"
                    ],
                    lookFor: ["Did you name a specific part and a specific fix, and not just a feeling?", "Did the comparison with your best video show what it did differently?"],
                    push: "Make the review a ten-minute habit: one review a week, with a line in your log.",
                    reflect: {
                        question: "Where did the weak video go wrong?",
                        options: [
                            { label: "The idea", next: "If the idea missed, go back to real questions from your audience. Try a topic from the comments, and see if it lands better." },
                            { label: "The package or hook", next: "These are the most fixable. Try the one-change testing from the last lesson, on the title, the cover or the opening." },
                            { label: "The delivery", next: "If it did not deliver what it promised, make the promise smaller or the video clearer. Viewers forgive a small promise kept." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Review every video about a week after posting, with four questions: the idea, the package, the hook and the delivery.",
        "The answers point at the weakest part. Pick one fix and use it next time.",
        "Do not take a flop personally. Flops often teach more than hits, because they show what not to repeat."
    ],
    quiz: [
        {
            question: "Your video was not chosen much, though it was well made. Which part do you look at?",
            choices: ["The package, the title and cover", "The ending of the video", "The music that you chose"],
            answer: 0,
            explanation: "If few chose it, the offer did not work, whatever the video was like."
        },
        {
            question: "You only review your best videos. What do you miss?",
            choices: ["What not to repeat", "Nothing at all", "Good ideas"],
            answer: 0,
            explanation: "The weaker videos show you what to avoid."
        },
        {
            question: "You feel bad after a flop. What is a useful step?",
            choices: ["Write down one thing to try differently", "Stop posting for a month", "Compare yourself with others"],
            answer: 0,
            explanation: "A specific next step turns the feeling into progress."
        },
        {
            question: "When is a good time to review a video?",
            choices: ["About a week after posting", "A minute after posting", "Never"],
            answer: 0,
            explanation: "By then most of the results are in, and you can judge it calmly."
        }
    ]
};
