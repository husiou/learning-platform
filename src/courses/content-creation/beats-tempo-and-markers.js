// Basics, unit 3, lesson 1: tempo, beats and bars as numbers, and beat markers on the timeline. One beat lasts
// 60 / BPM seconds. All arithmetic is checked in tests/content-creation-unit3-facts.test.js.
export const beatsTempoAndMarkers = {
    slug: "beats-tempo-and-markers",
    title: "Beats, tempo and markers",
    summary: "How to read a song's tempo as time you can cut to: beats, bars, phrases, and markers on the timeline.",
    minutes: 28,
    sections: [
        {
            heading: "A beat is a length of time",
            blocks: [
                {
                    type: "choice", id: "pretest-beat", pretest: true,
                    question: "Before we explain it: a song plays at 120 beats per minute. About how long does one beat last?",
                    choices: [
                        "Half a second",
                        "Two seconds",
                        "One second"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is how many beats fit in one second, upside down: 120 / 60 = 2 beats per second, so each beat is shorter, not longer.",
                        "One second per beat would be 60 beats per minute."
                    ],
                    explanation: "There are 60 seconds in a minute. 60 / 120 = 0.5 seconds per beat."
                },
                "Music has a steady pulse. Tempo is how fast that pulse goes, measured in beats per minute (BPM). Since a minute has 60 seconds, one beat lasts 60 divided by the BPM, in seconds. At 120 BPM that is 0.5 seconds, at 60 BPM it is 1 second, and at 150 BPM it is 0.4 seconds.",
                {
                    type: "fill", id: "beats-in-clip",
                    question: "A 30-second video is cut to a song at 120 BPM. How many beats does the song play during the video?",
                    answers: ["60"],
                    hint: "2 beats per second for 30 seconds.",
                    explanation: "120 BPM is 2 beats per second, and 2 x 30 = 60 beats."
                }
            ]
        },
        {
            heading: "Beats group into bars and phrases",
            blocks: [
                "Beats come in groups. Most pop and electronic music counts four beats to a bar, with the first beat of each bar, the downbeat, feeling the strongest. Bars then group into phrases, often 4 or 8 bars, and a new phrase usually starts where the music changes: a new section, a drop, a new instrument. Not all music works this way, but a lot of what you will edit to does.",
                "These groupings tell you which cuts feel big and which feel small. A cut on every beat is busy. A cut on the downbeat of each bar feels steadier. A cut at the start of a new phrase feels like a real change.",
                {
                    type: "trace", id: "tempo-trace",
                    question: "For each tempo, find the length of one beat and of one bar of four beats, in seconds. The first row is done.",
                    columns: ["Tempo (BPM)", "One beat (s)", "One bar (s)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["60", "1", "4"],
                        ["100", { answer: "0.6" }, { answer: "2.4" }],
                        ["120", { answer: "0.5" }, { answer: "2" }],
                        ["150", { answer: "0.4" }, { answer: "1.6" }]
                    ],
                    hint: "One beat is 60 / BPM. A bar is four beats.",
                    explanation: "60 / 100 = 0.6 and 4 x 0.6 = 2.4. At 120 BPM a bar is 2 s, and at 150 BPM it is 1.6 s. Faster music gives shorter bars."
                },
                {
                    type: "choice", id: "cut-weight",
                    question: "You want a cut that feels like a big change in your video, in time with the music. Where does it fit best?",
                    choices: [
                        "At the start of a new musical phrase",
                        "On a random beat in the middle of a bar",
                        "Between two beats, away from the pulse"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A cut on a weak beat in the middle of a bar feels minor.",
                        "A cut off the pulse feels like a stumble, not a decision."
                    ],
                    explanation: "A new phrase is where the music itself changes, so a cut there matches the size of the change."
                }
            ]
        },
        {
            heading: "Markers on the timeline",
            blocks: [
                "A marker is a flag you place on the timeline at a moment you care about. For music edits, you place markers on the beats you plan to cut to. Most editors can then snap clips to markers, so cuts land exactly where you put them. Some editors can find beats for you and place the markers, and others need you to tap them in as the music plays. If your tool has no beat detection, tapping a marker on every beat, or only on every downbeat, works too.",
                "Place markers where you hear the beat, then play the song with the markers visible and check that they feel right. A marker that is a few frames off will make every cut that uses it feel slightly late or early.",
                {
                    type: "fill", id: "marker-count",
                    question: "You put a marker on the downbeat of every bar in a 16-second song at 120 BPM, with 4 beats per bar. How many markers do you place?",
                    answers: ["8"],
                    hint: "A bar at 120 BPM lasts 2 seconds.",
                    explanation: "16 seconds / 2 seconds per bar = 8 bars, so 8 downbeat markers."
                },
                {
                    type: "choice", id: "marker-check",
                    question: "You placed your markers and want to check them. What is the best test?",
                    choices: [
                        "Play the song with the markers visible and listen",
                        "Count the markers and compare with the song length",
                        "Zoom out until they look evenly spaced"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The count can be right while every marker sits a few frames off.",
                        "Even spacing on screen does not prove they sit on the beats."
                    ],
                    explanation: "Your ears decide whether a marker is on the beat."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Cutting on every beat of a fast song, which feels frantic. Mixing up beats per minute with beats per second. Placing markers by eye on the waveform without listening. Trusting an automatic tempo reading on a song whose tempo changes. Forgetting that the first beat of the song may not land at time zero."
                }
            ]
        }
    ],
    recap: [
        "Tempo is in beats per minute. One beat lasts 60 / BPM seconds, so 0.5 s at 120 BPM.",
        "Beats group into bars, usually four, and bars into phrases of 4 or 8. The downbeat of a bar feels the strongest.",
        "A cut on every beat is busy. A cut on a downbeat is steadier. A cut at a new phrase feels like a real change.",
        "Markers are flags on the timeline for the beats you want to cut to, and clips can snap to them.",
        "Check markers by playing the song with them visible. A marker a few frames off makes every cut on it feel off."
    ],
    quiz: [
        {
            question: "What does BPM mean?",
            choices: ["Beats per minute", "Bars per movie", "Bytes per message"],
            answer: 0,
            explanation: "It is the tempo of the music."
        },
        {
            question: "How long is one beat at 60 BPM?",
            choices: ["1 second", "0.5 seconds", "60 seconds"],
            answer: 0,
            explanation: "60 / 60 = 1."
        },
        {
            question: "How long is one beat at 150 BPM?",
            choices: ["0.4 seconds", "2.5 seconds", "0.15 seconds"],
            answer: 0,
            explanation: "60 / 150 = 0.4."
        },
        {
            question: "How long is a bar of four beats at 100 BPM?",
            choices: ["2.4 seconds", "0.6 seconds", "4 seconds"],
            answer: 0,
            explanation: "One beat is 0.6 s, and four of them are 2.4 s."
        },
        {
            question: "How many beats are there in 45 seconds at 80 BPM?",
            choices: ["60", "45", "80"],
            answer: 0,
            explanation: "80 BPM is 80/60 beats per second, and 45 x 80 / 60 = 60."
        },
        {
            question: "Which beat in a bar usually feels strongest?",
            choices: ["The first one, the downbeat", "The last one before the next bar", "The second one in every bar"],
            answer: 0,
            explanation: "Most music counts from the downbeat."
        },
        {
            question: "What does a marker on the timeline do?",
            choices: ["Flags a moment, and clips can snap to it", "Adds a sound effect at that moment", "Changes the project's frame rate"],
            answer: 0,
            explanation: "For music edits, markers sit on the beats you want to cut to."
        },
        {
            question: "Why can a cut on every beat of a fast song feel frantic?",
            choices: ["The cuts come very quickly, one every fraction of a second", "Fast songs cannot have markers on them", "The editor skips every other cut"],
            answer: 0,
            explanation: "At 150 BPM that would be a new shot every 0.4 seconds."
        },
        {
            question: "A bar lasts 2 seconds at 120 BPM. How many bars are in a 30-second song?",
            choices: ["15", "30", "60"],
            answer: 0,
            explanation: "30 / 2 = 15 bars."
        }
    ]
};
