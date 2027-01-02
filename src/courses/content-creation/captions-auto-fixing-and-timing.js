// Basics, unit 4, lesson 3 (practice last): auto-captions and timing. The workflow and the feel, with no characters-per-second arithmetic.
export const captionsAutoFixingAndTiming = {
    slug: "captions-auto-fixing-and-timing",
    title: "Captions: auto, fixing and timing",
    summary: "Turn speech into captions in one tap, then fix and time them so people can actually read them, by doing it to a real clip.",
    minutes: 11,
    format: "task",
    lesson: "/lessons/fix-and-time-captions.html",
    sections: [
        {
            heading: "Auto-captions are a first draft",
            blocks: [
                "Most editing apps can turn speech into text in one tap, with the words timed to the audio. That saves a huge amount of time, but the software mishears: names, brand names, jargon, accents, fast speech and background music all cause mistakes, and it guesses at punctuation.",
                "So the workflow is to generate, then read the captions while listening, and fix what is wrong. Check names, numbers and words that sound alike. Wrong captions can change the meaning or look careless.",
                {
                    type: "choice", id: "auto-first-draft",
                    question: "Your app generates captions in one tap. What should you do next?",
                    choices: [
                        "Publish them straight away",
                        "Delete them and type everything",
                        "Read them while listening and fix mistakes"
                    ],
                    answer: 2,
                    feedback: [
                        "Auto-captions often get names, numbers and jargon wrong.",
                        "Typing from scratch throws away the time-saving.",
                        ""
                    ],
                    explanation: "Treat them as a first draft: quick to make, but needing a check."
                },
                "Captions are read while the picture plays, so each one must be short. A common guideline is two lines at most, with short lines, and shorter is better on a narrow phone. Break at natural pauses, not in the middle of a name or a phrase, and keep the two lines of similar length.",
                "A caption needs enough time to read. It should appear when the words start, or a touch before, and leave soon after they end. Late captions confuse, and ones that linger overlap the next sentence. If the speaker is faster than people can read, split it into shorter captions or trim words that add nothing, keeping what matters.",
                {
                    type: "choice", id: "fast-speaker",
                    question: "A speaker talks faster than people can read. What helps?",
                    choices: [
                        "Make each caption longer",
                        "Split the speech into shorter captions, and trim words that add nothing",
                        "Show every caption for the whole video"
                    ],
                    answer: 1,
                    feedback: [
                        "A longer caption is harder to read in the same time.",
                        "",
                        "That would pile the words on top of each other."
                    ],
                    explanation: "Shorter captions, with the extra trimmed, give people time to read."
                },
                {
                    type: "choice", id: "caption-timing",
                    question: "When should a caption appear?",
                    choices: [
                        "Well after the words are spoken",
                        "When the words start, or just before",
                        "Before the speaker walks in"
                    ],
                    answer: 1,
                    feedback: [
                        "Late captions are confusing.",
                        "",
                        "It should follow the words, not the video's start."
                    ],
                    explanation: "Captions that arrive late are confusing, and ones that linger overlap the next sentence."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-fix-and-time-captions", title: "Fix and time the captions",
                    goal: "Fix the words an app got wrong, cut words that add nothing, and break the captions so each one can be read in time. Play it back to feel the timing.",
                    page: "/lessons/fix-and-time-captions.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-fix-captions", title: "Fix a real auto-caption",
                    brief: "Film yourself talking for about 20 seconds, including a name, a number and a word that sounds like another. Turn on auto-captions, then fix them. Break and time them so you can read each one comfortably.",
                    rules: [
                        "20 seconds or so of your own speech, with a name and a number in it",
                        "Use your app's auto-caption, then fix every mistake",
                        "No caption longer than two short lines",
                        "Watch it with the sound off, and read it aloud once"
                    ],
                    lookFor: ["Does every name and number match what was said?", "Can you read each caption comfortably before it leaves?"],
                    push: "Find the one caption that goes by too fast and fix it by splitting it or trimming a word.",
                    reflect: {
                        question: "What did the auto-captions get wrong most?",
                        options: [
                            { label: "Names and jargon", next: "That is the classic. Keep a list of your own names and terms so you check them every time." },
                            { label: "Numbers and similar-sounding words", next: "These slip through easily and change the meaning. Read every number against the audio." },
                            { label: "Where lines broke", next: "Break at natural pauses. Try moving each break to the end of a phrase." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Auto-captions are a first draft. Read them while listening and fix names, numbers and sound-alikes.",
        "Keep each caption to two short lines, broken at natural pauses.",
        "A caption should appear as the words start and leave soon after they end."
    ],
    quiz: [
        {
            question: "You turn on auto-captions. What is the next step?",
            choices: ["Read them and fix the mistakes", "Post as they are", "Delete them"],
            answer: 0,
            explanation: "They mishear names, numbers and jargon."
        },
        {
            question: "A caption is too long for one line. Where do you break it?",
            choices: ["Mid-name", "After every word", "At a natural pause"],
            answer: 2,
            explanation: "Breaking at a pause or a phrase is easier to read."
        },
        {
            question: "A caption is too long to read in time. What helps?",
            choices: ["Make the text smaller", "Show it longer than the speech", "Split it into shorter captions"],
            answer: 2,
            explanation: "Shorter captions give viewers time to read."
        },
        {
            question: "A caption shows up three seconds late. What is wrong?",
            choices: ["Late is better", "It should appear as the words start", "Only the last ones matter"],
            answer: 1,
            explanation: "Late captions are confusing."
        }
    ]
};
