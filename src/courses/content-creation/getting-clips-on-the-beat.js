// Basics, unit 3, lesson 2 (practice last): placing clips on the beat. The idea of drift and the fix (cut from markers), with no frame arithmetic.
export const gettingClipsOnTheBeat = {
    slug: "getting-clips-on-the-beat",
    title: "Getting clips on the beat",
    summary: "Size and place clips so cuts land on the music, and why to place each cut from a marker, then cut a montage yourself.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "Keep the cuts on the music",
            blocks: [
                "Once you know where the beats are, size your clips in beats. A shot that lasts two beats, four beats or eight beats gives the edit a pattern that matches the music, so pick shot lengths from a few round numbers of beats.",
                "A video timeline cuts on frames, not on exact moments, so a beat that falls between two frames has to be rounded to the nearest one. One rounded cut is far too small to see. The trap is rounding the same way every time and adding the clips end to end, because the tiny errors add up. After many clips, your cuts land visibly early and the song has drifted away from the pictures.",
                "The fix is to place each cut from a marker, not from the end of the previous clip. Each cut is then rounded on its own, so the error never builds up. This is the main reason to put markers on the beats first.",
                {
                    type: "choice", id: "drift-fix",
                    question: "Your cuts slowly drift off the beat over a long edit. What is the best fix?",
                    choices: [
                        "Make every clip exactly the same length",
                        "Add more clips",
                        "Place each cut from a marker on the beat"
                    ],
                    answer: 2,
                    feedback: [
                        "That is how the drift builds up in the first place.",
                        "More clips means more small errors.",
                        ""
                    ],
                    explanation: "Each cut rounded on its own means the errors never add up."
                },
                "Sometimes a clip is longer than the beats you have. Trim it if the good part is short. If you need all of it, speed it up a little. Small changes look natural, but a large speed-up makes people move strangely or looks like a time-lapse. Often a better fix is a different part of the clip, or a different shot.",
                {
                    type: "choice", id: "speed-fit",
                    question: "A clip is a little too long for its two beats. What do you try first?",
                    choices: [
                        "Speed it up as much as it takes",
                        "Trim it, or speed it up slightly",
                        "Cut the music shorter"
                    ],
                    answer: 1,
                    feedback: [
                        "A large speed-up makes movement look wrong.",
                        "",
                        "The music is the thing you are cutting to."
                    ],
                    explanation: "Small changes look natural. Big ones look odd, so pick a better part or a different shot."
                },
                {
                    type: "choice", id: "pattern-lengths",
                    question: "Why choose shot lengths from a few round numbers of beats?",
                    choices: [
                        "It makes the video shorter",
                        "It gives the edit a pattern that matches the music",
                        "It is the only length editors allow"
                    ],
                    answer: 1,
                    feedback: [
                        "The length of the video does not change the pattern.",
                        "",
                        "Editors allow any length. The pattern is what helps."
                    ],
                    explanation: "A repeating pattern in the cuts echoes the pattern in the music."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-montage", title: "A montage that moves with the music",
                    brief: "Make a short montage of your own clips set to a track you may use. Put markers on the beats first. Mix short and long shots, and let the pictures answer the music.",
                    rules: [
                        "Place markers on the beats before you cut anything",
                        "Between 15 and 30 seconds and at least eight cuts",
                        "Use at least two different shot lengths, in beats",
                        "Speed at most one clip up or down, and only a little"
                    ],
                    lookFor: ["Do the pictures seem to answer the music, not just sit on it?", "Do your short and long shots make a pattern you can hear?"],
                    push: "Make the cuts get faster toward the end, then stop on a long hold at the last beat.",
                    reflect: {
                        question: "What gave the edit the most energy?",
                        options: [
                            { label: "Shorter shots toward the end", next: "Building speed is a classic move. Try holding the first shot longer so the speed-up lands harder." },
                            { label: "Cutting on the strongest beats", next: "Matching your biggest cuts to the biggest beats makes the music feel visible. Try putting your best shot on the drop." },
                            { label: "The pictures themselves", next: "Great footage carries an edit. Try cutting it plain on the beat and see if the pictures still lead." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Size shots in a few round numbers of beats so the edit has a pattern that matches the music.",
        "Place each cut from a marker, not from the end of the last clip, so small rounding errors never add up.",
        "If a clip does not fit, trim it or speed it up slightly. Big speed changes look wrong."
    ],
    quiz: [
        {
            question: "After many cuts placed end to end, they land early. Why?",
            choices: ["Small rounding errors add up", "The song speeds up", "The clips change length"],
            answer: 0,
            explanation: "Each one is invisible, but they accumulate."
        },
        {
            question: "You want a long edit to stay on the beat. How?",
            choices: ["Use only long clips", "Lower the volume", "Place each cut from a marker"],
            answer: 2,
            explanation: "Each cut is rounded on its own."
        },
        {
            question: "A clip is slightly too long for its beats. What usually looks natural?",
            choices: ["A very large speed-up", "Freezing the last frame", "A small speed-up or a trim"],
            answer: 2,
            explanation: "Large changes make movement look wrong."
        },
        {
            question: "You size shots in a few round numbers of beats. Why?",
            choices: ["They are required", "They make a pattern that fits the music", "They make files smaller"],
            answer: 1,
            explanation: "A repeating pattern echoes the music."
        }
    ]
};
