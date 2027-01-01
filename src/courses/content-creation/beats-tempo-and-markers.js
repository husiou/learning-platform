// Basics, unit 3, lesson 1 (practice last): beats, bars, phrases and markers as things to cut to. No beat arithmetic.
export const beatsTempoAndMarkers = {
    slug: "beats-tempo-and-markers",
    title: "Beats, tempo and markers",
    summary: "Hear a song's pulse as places to cut: beats, bars and phrases, and how markers keep your cuts on them.",
    minutes: 11,
    format: "task",
    lesson: "/lessons/cut-to-the-beat.html",
    sections: [
        {
            heading: "The pulse you cut to",
            blocks: [
                "Music has a steady pulse. Each pulse is a beat, and tempo is how fast the beats go, measured in beats per minute (BPM). A fast song gives you more places to cut, and a slow one gives you fewer.",
                "Beats come in groups. Most pop and electronic music counts four beats to a bar, and the first beat of each bar, the downbeat, feels the strongest. Bars group into phrases, and a new phrase usually starts where the music changes: a new section, a drop, a new instrument.",
                "These groups tell you how big a cut feels. A cut on every beat feels busy. A cut on each downbeat feels steadier. A cut at the start of a new phrase feels like a real change.",
                {
                    type: "choice", id: "beat-feel",
                    question: "You want a steady, calm feeling, not a frantic one. Where do you cut?",
                    choices: [
                        "On every beat of a fast song",
                        "At random",
                        "On the downbeat of each bar"
                    ],
                    answer: 2,
                    feedback: [
                        "That makes the edit busy and frantic.",
                        "Random cuts do not connect to the music.",
                        ""
                    ],
                    explanation: "Cutting less often, on the strong beat, feels steadier."
                },
                "A marker is a flag you place on the timeline at a moment you care about. Put markers on the beats you plan to cut to, and most editors let your clips snap to them, so cuts land exactly there. Place them where you hear the beat, then play it back with the markers showing to check they feel right.",
                {
                    type: "choice", id: "marker-why",
                    question: "Why place markers on the beats before you cut?",
                    choices: [
                        "To make the music louder",
                        "So your cuts snap to exactly where the beat is",
                        "To change the song's tempo"
                    ],
                    answer: 1,
                    feedback: [
                        "Markers do not change the sound.",
                        "",
                        "Markers are only flags. They do not change the music."
                    ],
                    explanation: "Clips snap to markers, so every cut lands where you put it."
                },
                {
                    type: "choice", id: "phrase-change",
                    question: "A song's chorus starts with a big change. Where is the strongest place to cut?",
                    choices: [
                        "In the middle of a quiet part",
                        "At the start of that new section",
                        "Right before it ends"
                    ],
                    answer: 1,
                    feedback: [
                        "Nothing in the music is changing there.",
                        "",
                        "The change has already happened by then."
                    ],
                    explanation: "A new phrase starts where the music changes, so a cut there feels like a real change."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-cut-to-the-beat", title: "Cut to the beat",
                    goal: "Press Cut as the line reaches each ringed beat. You will see whether each cut was early, late or on the beat, and the coach helps if you keep missing.",
                    page: "/lessons/cut-to-the-beat.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-tap-the-beat", title: "Tap the beat, then cut to it",
                    brief: "Pick a track you are allowed to use, and a handful of clips. Place markers on the beats you can hear, then cut the clips to them. Make one version cutting on every beat and one cutting only on the first beat of each bar, and compare how they feel.",
                    rules: [
                        "Use a track you have the right to use (the next-but-two lessons cover how)",
                        "Place your markers first, then cut to them",
                        "Six or more clips, 15 to 30 seconds long",
                        "Version one: cut on every beat. Version two: cut on the first beat of each bar"
                    ],
                    lookFor: ["Do the cuts feel locked to the music when you play it at normal speed?", "Can you feel a difference between cutting every beat and every bar?"],
                    push: "Make a third version that is quiet through the verse and cuts faster when the chorus starts.",
                    reflect: {
                        question: "How did the two versions feel?",
                        options: [
                            { label: "Every beat felt frantic", next: "That is common. Try keeping the fast cuts for the moment the music peaks, and slow down elsewhere." },
                            { label: "Every bar felt calmer and more natural", next: "Cutting on the strong beat gives the edit a steady backbone. Try cutting on every second bar for something even slower." },
                            { label: "I liked a mix of the two", next: "Mixing is what good edits do. Try making the busy cuts follow the loudest parts of the song." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Tempo is the speed of the pulse. Beats group into bars, and bars into phrases that start where the music changes.",
        "Cutting on every beat feels busy, on each downbeat feels steadier, and at a new phrase feels like a real change.",
        "Place markers on the beats first, and your clips will snap to them."
    ],
    quiz: [
        {
            question: "A song is fast. What does that give you?",
            choices: ["More places to cut", "Fewer places to cut", "A louder mix"],
            answer: 0,
            explanation: "More beats a minute means more places to cut."
        },
        {
            question: "You count 1, 2, 3, 4 and start again. What did you count?",
            choices: ["One beat", "One marker", "One bar"],
            answer: 2,
            explanation: "The first beat of the bar is the downbeat."
        },
        {
            question: "You want cuts to land exactly on beats. What do you place first?",
            choices: ["Transitions", "Titles", "Markers on the beats"],
            answer: 2,
            explanation: "Clips snap to markers, so cuts land exactly there."
        },
        {
            question: "You cut on every beat of a fast song. How does it feel?",
            choices: ["Calm", "Busy or frantic", "Silent"],
            answer: 1,
            explanation: "Cutting on the downbeat or at phrase changes feels steadier."
        }
    ]
};
