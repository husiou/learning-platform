// Basics, unit 4, lesson 3: auto-captions, correcting them, and timing. 42 characters per line and two lines is the
// limit in several Netflix language style guides; the English reading speed of about 20 characters per second is
// from a subtitling course, not Netflix, and Netflix sets speeds per language, so it is taught as a typical target.
// Checked in tests/content-creation-unit4-facts.test.js.
export const captionsAutoFixingAndTiming = {
    slug: "captions-auto-fixing-and-timing",
    title: "Captions: auto, fixing and timing",
    summary: "How auto-captions work, what they get wrong, and how to size and time each caption so people can read it.",
    minutes: 30,
    sections: [
        {
            heading: "Auto-captions are a first draft",
            blocks: [
                {
                    type: "choice", id: "pretest-auto", pretest: true,
                    question: "Before we explain it: an app generates captions from your speech automatically. What should you do before publishing?",
                    choices: [
                        "Publish them as they are, since software is accurate",
                        "Delete any caption with a number in it",
                        "Read them through and correct the mistakes"
                    ],
                    answer: 2,
                    feedback: [
                        "Automatic captions can be a good start, but they are not reliably correct.",
                        "Numbers are often worth checking, but deleting them removes information.",
                        ""
                    ],
                    explanation: "Treat auto-captions as a first draft. Some universities say machine captions alone do not meet their accessibility standards."
                },
                "Most editing apps can turn speech into text in one tap, with the words timed to the audio. This saves a great deal of time. But the software mishears: names, brand names, jargon, accents, fast speech and background music all cause errors. It also tends to guess punctuation.",
                "So the workflow is: generate, then read the captions while listening to the audio, and fix what is wrong. Check names, numbers and words that sound alike, such as their and there. Wrong captions can change the meaning or look careless.",
                {
                    type: "choice", id: "what-to-check",
                    question: "Which captions deserve the closest check?",
                    choices: [
                        "Short words such as \"and\" and \"the\"",
                        "Names, numbers and technical words",
                        "Only the first caption of the video"
                    ],
                    answer: 1,
                    feedback: [
                        "Small common words are usually right, and errors in them matter less.",
                        "",
                        "Errors can appear anywhere, so the whole video needs a pass."
                    ],
                    explanation: "Software is weakest on unusual words, and those are often the important ones."
                }
            ]
        },
        {
            heading: "How much text at once",
            blocks: [
                "Captions are read while the picture plays, so each one has to be short. A common guideline, used in several of Netflix's language style guides, is at most 42 characters per line and two lines. That is a maximum of 84 characters in one caption, and shorter is usually better, especially on a narrow phone screen.",
                "Break lines at natural pauses, such as after a comma or before a phrase, and not in the middle of a name or a verb phrase. Two lines of a similar length look tidier than one very long line and one very short one.",
                {
                    type: "fill", id: "max-chars",
                    question: "With 42 characters per line and at most two lines, what is the most characters one caption can hold?",
                    answers: ["84"],
                    hint: "42 times 2.",
                    explanation: "42 x 2 = 84. Spaces count as characters."
                }
            ]
        },
        {
            heading: "How long it stays up",
            blocks: [
                "A caption needs enough time to read. Reading speed is measured in characters per second. Netflix sets it for each language, and the figures vary a lot, for example 22 per second for Hindi adult programmes, 17 for Dutch, and much lower for Chinese. For English, a subtitling course cites about 20 characters per second. Treat 20 as a typical target for English, not a law. Children and learners need slower captions.",
                "The time a caption needs is its number of characters divided by the reading speed. At 20 characters per second, a full 42-character line needs 2.1 seconds, and a full 84-character caption needs 4.2.",
                {
                    type: "trace", id: "time-trace",
                    question: "At a reading speed of 20 characters per second, how long should each caption stay on screen, and how many frames is that at 30 frames per second? The first row is done.",
                    columns: ["Characters", "Seconds", "Frames at 30 fps"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["20", "1", "30"],
                        ["42", { answer: "2.1" }, { answer: "63" }],
                        ["60", { answer: "3" }, { answer: "90" }],
                        ["84", { answer: "4.2" }, { answer: "126" }]
                    ],
                    hint: "Seconds = characters / 20. Frames = seconds x 30.",
                    explanation: "42 / 20 = 2.1 s and 2.1 x 30 = 63 frames. 84 / 20 = 4.2 s, which is 126 frames."
                },
                {
                    type: "fill", id: "slower-read",
                    question: "Captions for learners are slowed to 15 characters per second. How many seconds should a 60-character caption stay up?",
                    answers: ["4"],
                    hint: "60 divided by 15.",
                    explanation: "60 / 15 = 4 seconds. Slower readers need more time for the same text."
                }
            ]
        },
        {
            heading: "Timing to the speech",
            blocks: [
                "A caption should appear when the words start, or a very little before, and leave soon after they end. Captions that arrive late are confusing, and captions that linger past the next sentence overlap with it. When the speaker talks faster than people can read, split the speech into shorter captions, or trim the words that add nothing, though keep what matters.",
                {
                    type: "choice", id: "too-fast",
                    question: "A speaker says 120 characters in 3 seconds. At a 20-character-per-second reading speed, what is the problem?",
                    choices: [
                        "It needs 2 seconds to read, so it is fine",
                        "It needs 6 seconds to read, but only 3 are available",
                        "It is too short to be a caption"
                    ],
                    answer: 1,
                    feedback: [
                        "120 / 20 = 6 seconds, not 2.",
                        "",
                        "Length is not the issue. The issue is speed."
                    ],
                    explanation: "120 / 20 = 6 seconds of reading time in a 3-second window, so the text has to be shortened or the caption left up a little into the next moment."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Publishing auto-captions unchecked. Missing names, numbers and jargon. Putting a whole sentence in one huge caption. Breaking a line in the middle of a phrase. Leaving a caption up so briefly that it cannot be read. Letting captions lag behind the speech."
                }
            ]
        }
    ],
    recap: [
        "Auto-captions are a fast first draft. Read them against the audio and fix names, numbers, jargon and similar-sounding words.",
        "A common maximum is 42 characters per line and two lines, so 84 characters per caption. Shorter is better on a phone.",
        "Time needed = characters / reading speed. At about 20 characters per second for English, 42 characters need 2.1 seconds and 84 need 4.2.",
        "Reading speeds differ by language and audience, so 20 is a typical target, not a law.",
        "Start a caption when the words start. If speech is too fast, split or trim the text."
    ],
    quiz: [
        {
            question: "Why check auto-captions before publishing?",
            choices: ["The software mishears names, numbers and jargon", "Software always produces perfect captions", "Captions cannot be edited once generated"],
            answer: 0,
            explanation: "Auto-captions are a first draft."
        },
        {
            question: "What is a common maximum line length in subtitle style guides?",
            choices: ["100 characters", "20 characters", "42 characters"],
            answer: 2,
            explanation: "Several Netflix language guides give 42 characters per line."
        },
        {
            question: "What is the most characters in a two-line caption with 42 characters per line?",
            choices: ["42", "126", "84"],
            answer: 2,
            explanation: "42 x 2 = 84."
        },
        {
            question: "At 20 characters per second, how long does a 50-character caption need?",
            choices: ["2 seconds", "2.5 seconds", "25 seconds"],
            answer: 1,
            explanation: "50 / 20 = 2.5."
        },
        {
            question: "How many frames is 2.1 seconds at 30 frames per second?",
            choices: ["63", "21", "70"],
            answer: 0,
            explanation: "2.1 x 30 = 63."
        },
        {
            question: "Which audience needs slower captions?",
            choices: ["Children and learners", "Viewers who watch on a large screen", "Viewers who have the sound on"],
            answer: 0,
            explanation: "They read more slowly, so the same text needs more time."
        },
        {
            question: "A 60-character caption must stay up for 3 seconds. What reading speed is that?",
            choices: ["180 characters per second", "3 characters per second", "20 characters per second"],
            answer: 2,
            explanation: "60 / 3 = 20."
        },
        {
            question: "Where should a long caption break onto its second line?",
            choices: ["After exactly 42 characters", "At a natural pause", "In the middle of a name"],
            answer: 1,
            explanation: "A break at a natural pause reads more easily."
        },
        {
            question: "When should a caption first appear?",
            choices: ["A full second after the words end", "When the words start", "At the start of the video"],
            answer: 1,
            explanation: "A late caption confuses the viewer."
        }
    ]
};
