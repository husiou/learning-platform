// Basics, unit 3, lesson 3: reading a waveform to find hits and quiet spots, and zooming to frame precision.
// Arithmetic checked in tests/content-creation-unit3-facts.test.js.
export const readingAWaveform = {
    slug: "reading-a-waveform",
    title: "Reading a waveform",
    summary: "What the shape of a waveform shows, how to find drum hits and quiet gaps by eye, and how to zoom in to land a cut on the exact frame.",
    minutes: 26,
    sections: [
        {
            heading: "What a waveform shows",
            blocks: [
                {
                    type: "choice", id: "pretest-wave", pretest: true,
                    question: "Before we explain it: on an audio waveform, what does a tall spike usually mean?",
                    choices: [
                        "A high-pitched note, whatever its volume",
                        "A place where the audio has been cut",
                        "A loud moment, such as a drum hit or a clap"
                    ],
                    answer: 2,
                    feedback: [
                        "Height shows loudness, not pitch. A quiet high note is a small wiggle.",
                        "A cut shows as an abrupt change, but height itself is volume.",
                        ""
                    ],
                    explanation: "A waveform plots volume over time. Taller means louder."
                },
                "A waveform draws sound as a shape along the timeline. Left to right is time. The height at each point is how loud the sound is at that moment. A drum hit or clap shows as a sudden tall spike, called a transient. Quiet passages look flat and thin. Because it lines up with your clips, you can see where a sound happens without playing it.",
                {
                    type: "choice", id: "find-hit",
                    question: "You see a flat stretch and then a sudden tall spike. What most likely happened in the audio?",
                    choices: [
                        "A slow fade in from silence",
                        "Silence, then a sharp sound such as a hit",
                        "Constant background noise"
                    ],
                    answer: 1,
                    feedback: [
                        "A fade in would grow gradually, not jump.",
                        "",
                        "Constant noise would look like an even band, not a flat stretch."
                    ],
                    explanation: "A sudden jump in height is a sharp sound. The start of the spike is the moment it begins."
                }
            ]
        },
        {
            heading: "Cut to the start of the spike",
            blocks: [
                "When you want a cut to feel like it is caused by a hit, land the cut on the very start of the spike, not its peak. The ear notices the start of a sound. A cut a few frames after the start feels late, and a cut slightly before it can feel like an anticipation, which is sometimes wanted. Zoom the timeline until the spike's start is clear before you place it.",
                "At 30 frames per second one frame is about 33 milliseconds, so a cut two frames late is about 67 ms behind the sound. Most people can notice a lag of that size between a picture and a sharp sound.",
                {
                    type: "fill", id: "late-ms",
                    question: "At 30 frames per second, about how many milliseconds late is a cut that lands 2 frames after a sound? Round to the nearest whole number.",
                    answers: ["67"],
                    hint: "One frame is 1000 / 30 ms.",
                    explanation: "2 x 33.3 = 66.7, so about 67 ms."
                }
            ]
        },
        {
            heading: "Zoom, and use your ears",
            blocks: [
                "A zoomed-out waveform hides detail, and a zoomed-in one can mislead you into over-fixing. Zoom in to place a cut, then zoom out and play it. The waveform is a guide, and the final judge is how it sounds at normal speed.",
                {
                    type: "trace", id: "zoom-trace",
                    question: "A timeline shows 20 seconds across 1000 pixels. For each zoom, how many seconds does one pixel cover? The first row is done.",
                    columns: ["Seconds shown", "Pixels", "Seconds per pixel"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["20", "1000", "0.02"],
                        ["5", "1000", { answer: "0.005" }],
                        ["1", "1000", { answer: "0.001" }]
                    ],
                    hint: "Seconds shown divided by pixels.",
                    explanation: "5 / 1000 = 0.005 s and 1 / 1000 = 0.001 s. Zooming in 20 times shows 20 times more detail per pixel. At 1 second across the screen you can see individual frames."
                },
                {
                    type: "fill", id: "pixel-per-frame",
                    question: "At 30 fps with 1 second shown across 1000 pixels, about how many pixels wide is one frame? Round to the nearest whole number.",
                    answers: ["33"],
                    hint: "1000 pixels shows 30 frames.",
                    explanation: "1000 / 30 = 33.3, so about 33 pixels per frame. That is wide enough to place a cut accurately."
                },
                {
                    type: "choice", id: "zoom-judge",
                    question: "You placed a cut while zoomed in. What should you do next?",
                    choices: [
                        "Zoom in further and nudge it again",
                        "Zoom out and play it at normal speed",
                        "Leave it, since the waveform lines up"
                    ],
                    answer: 1,
                    feedback: [
                        "More nudging can overfit to the picture on screen and still sound wrong.",
                        "",
                        "The waveform is a guide. How it plays is the test."
                    ],
                    explanation: "Normal-speed playback is how viewers will experience the cut."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Cutting to the peak of a spike instead of its start. Trusting the shape over your ears. Reading height as pitch. Editing while zoomed out, so a cut is several frames off. Forgetting that a very loud clipped sound looks like a flat-topped block."
                }
            ]
        }
    ],
    recap: [
        "A waveform plots volume over time. Taller means louder, and a sharp spike is a transient such as a hit.",
        "Land a cut on the start of a spike, not its peak.",
        "At 30 fps a frame is about 33 ms, so two frames late is about 67 ms.",
        "Zoom in to place a cut, and zoom out and play it. Your ears decide.",
        "At 1 second across 1000 pixels, each frame at 30 fps is about 33 pixels wide."
    ],
    quiz: [
        {
            question: "What does height on a waveform show?",
            choices: ["Volume", "Pitch", "Frame rate"],
            answer: 0,
            explanation: "Taller means louder."
        },
        {
            question: "What is a transient?",
            choices: ["A long steady note", "A gap of silence", "A sudden sharp sound, such as a hit"],
            answer: 2,
            explanation: "It shows as a sudden tall spike."
        },
        {
            question: "Where should a cut land to feel caused by a drum hit?",
            choices: ["On the peak of the spike", "Three frames after the spike", "On the start of the spike"],
            answer: 2,
            explanation: "The ear notices when a sound starts."
        },
        {
            question: "How many milliseconds is one frame at 25 fps?",
            choices: ["33", "40", "25"],
            answer: 1,
            explanation: "1000 / 25 = 40."
        },
        {
            question: "At 30 fps, about how late is a cut 3 frames after a sound?",
            choices: ["100 ms", "33 ms", "300 ms"],
            answer: 0,
            explanation: "3 x 33.3 = 100."
        },
        {
            question: "A timeline shows 10 seconds across 500 pixels. How many seconds does one pixel cover?",
            choices: ["0.02", "0.2", "0.002"],
            answer: 0,
            explanation: "10 / 500 = 0.02."
        },
        {
            question: "Why zoom out and play after placing a cut?",
            choices: ["Zooming out fixes the cut automatically", "Waveforms are only accurate when zoomed out", "Your ears are the final judge at normal speed"],
            answer: 2,
            explanation: "The waveform is a guide, not the final test."
        },
        {
            question: "A wide, flat-topped block in a waveform most likely means what?",
            choices: ["A quiet room", "A very loud sound that is clipped", "A missing audio track"],
            answer: 1,
            explanation: "Very loud audio is cut off at the maximum, so the top looks flat."
        },
        {
            question: "What does a flat, thin stretch of waveform show?",
            choices: ["A loud passage", "A quiet passage", "A high-pitched passage"],
            answer: 1,
            explanation: "Little height means little volume."
        }
    ]
};
