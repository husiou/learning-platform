// Basics, unit 3, lesson 2: making cuts land on the beat: clip lengths as beat multiples, the frame grid, rounding
// drift, and speed changes to fit a beat. Arithmetic checked in tests/content-creation-unit3-facts.test.js.
export const gettingClipsOnTheBeat = {
    slug: "getting-clips-on-the-beat",
    title: "Getting clips on the beat",
    summary: "How to size and place clips so that cuts land on the music, including what happens when a beat falls between frames.",
    minutes: 30,
    sections: [
        {
            heading: "Clip lengths in beats",
            blocks: [
                {
                    type: "choice", id: "pretest-length", pretest: true,
                    question: "Before we explain it: you want a new shot every 2 beats in a song at 120 BPM. How long should each shot be?",
                    choices: [
                        "1 second",
                        "2 seconds",
                        "0.5 seconds"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That would be 4 beats at 120 BPM, since each beat is 0.5 seconds.",
                        "That is only one beat."
                    ],
                    explanation: "A beat at 120 BPM is 0.5 s, so two beats is 1 second."
                },
                "Once you know a beat's length, you can size clips in beats. A shot of 2 beats at 120 BPM is 1 second, a shot of 4 beats is 2 seconds, and a shot of 8 beats, two bars, is 4 seconds. Choosing shot lengths from a few round numbers of beats gives the edit a pattern that matches the music.",
                {
                    type: "fill", id: "shot-seconds",
                    question: "A song is at 90 BPM. How many seconds long is a shot that lasts 3 beats? Answer to two decimal places.",
                    answers: ["2", "2.00"],
                    hint: "One beat is 60 / 90 seconds.",
                    explanation: "60 / 90 = 0.667 s per beat, and 3 x 0.667 = 2.00 seconds. A tempo of 90 gives 3-beat shots that are exactly 2 seconds."
                }
            ]
        },
        {
            heading: "The frame grid",
            blocks: [
                "A video timeline does not have infinite precision. It has frames, so a cut can only land on a frame boundary. Sometimes a beat falls exactly on one: at 30 frames per second and 120 BPM a beat is 15 frames, and at 90 BPM it is 20 frames. Often it does not. At 128 BPM a beat is 0.46875 seconds, which is 14.0625 frames at 30 per second.",
                "So a cut at that beat has to be rounded to the nearest frame. The error is at most half a frame, which is under 17 milliseconds at 30 frames per second, and nobody can see or hear that. The trap is rounding the same way every time and adding up the lengths.",
                {
                    type: "trace", id: "frames-trace",
                    question: "How many frames are there in one beat at 30 frames per second? The first row is done.",
                    columns: ["Tempo (BPM)", "Seconds per beat", "Frames per beat"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["120", "0.5", "15"],
                        ["90", { answer: "0.6667" }, { answer: "20" }],
                        ["128", { answer: "0.46875" }, { answer: "14.0625" }]
                    ],
                    hint: "Seconds per beat is 60 / BPM. Frames per beat is that times 30.",
                    explanation: "At 90 BPM a beat is 0.6667 s, which is 20 frames exactly. At 128 BPM it is 14.0625 frames, so it does not land on a frame."
                }
            ]
        },
        {
            heading: "Do not let rounding add up",
            blocks: [
                "Suppose at 128 BPM you make every shot exactly 14 frames, rounding 14.0625 down. Each shot is 0.0625 of a frame short. After 16 shots that is a full frame, and after 64 shots it is 4 frames, about 133 milliseconds. By then your cuts land visibly early, and the song has drifted away from the pictures.",
                "The fix is to place each cut from a marker, not from the end of the previous clip. Each cut is then rounded on its own, so the error never builds up. This is the main reason to put markers on the beats first.",
                {
                    type: "fill", id: "drift-frames",
                    question: "At 128 BPM and 30 fps you make every shot exactly 14 frames long. After 64 shots, how many frames early are your cuts compared with the true beats?",
                    answers: ["4"],
                    hint: "Each shot is 0.0625 frames short. Multiply by 64.",
                    explanation: "64 x 0.0625 = 4 frames, about 133 ms at 30 frames per second. Cuts placed from markers have no drift."
                },
                {
                    type: "choice", id: "marker-vs-add",
                    question: "How do you keep a long music edit in step with the beats?",
                    choices: [
                        "Snap each cut to a marker on its beat",
                        "Make every clip the same rounded length",
                        "Place cuts by eye and fix them at the end"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Equal rounded lengths add their rounding errors together, so they drift.",
                        "That is slow, and you can miss small errors that add up."
                    ],
                    explanation: "Each cut is rounded to its own nearest frame, so the error never accumulates."
                }
            ]
        },
        {
            heading: "Making a clip fit",
            blocks: [
                "Sometimes a clip is longer than the beats you have. Trim it, if the good part is shorter. If you need all of it, you can speed it up a little. The speed is the clip's length divided by the length you need. A 3-second clip that has to fit 2 seconds plays at 150%.",
                "Small changes, up to a few tens of percent, usually look natural. Large ones make people move strangely, and a very fast clip can look like a time-lapse. A better fix is often to pick a different part of the clip, or a different shot.",
                {
                    type: "fill", id: "speed-percent",
                    question: "A 2.5-second clip has to fit exactly 2 seconds of beats. What speed, as a percent, should it play at?",
                    answers: ["125", "125%"],
                    hint: "Clip length divided by the time you have, times 100.",
                    explanation: "2.5 / 2 = 1.25, so 125%. The clip plays a quarter faster, which looks natural."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Making every clip the same rounded length, so the edit drifts off the beat. Speeding clips up by a large amount to fit, so movement looks wrong. Cutting on every beat, which is tiring to watch. Forgetting that the music might start a few frames after the start of the file. Never watching the edit with the sound on at normal speed."
                }
            ]
        }
    ],
    recap: [
        "Size shots in beats. At 120 BPM, 2 beats is 1 second and 4 beats is 2 seconds.",
        "A cut can only land on a frame. At 30 fps, a beat at 120 BPM is 15 frames, at 90 BPM it is 20, and at 128 BPM it is 14.0625.",
        "Rounding to the nearest frame errs by half a frame at most. Rounding every shot down adds up: 64 shots at 128 BPM drift 4 frames.",
        "Place every cut from a marker, not from the end of the last clip, so errors never add up.",
        "To fit a clip, divide its length by the time you have to get the speed, such as 2.5 s into 2 s is 125%. Keep changes small."
    ],
    quiz: [
        {
            question: "How long is a shot of 4 beats at 120 BPM?",
            choices: ["2 seconds", "4 seconds", "0.5 seconds"],
            answer: 0,
            explanation: "A beat is 0.5 s, and 4 x 0.5 = 2."
        },
        {
            question: "How many frames are in one beat at 100 BPM and 30 fps?",
            choices: ["18", "30", "20"],
            answer: 0,
            explanation: "A beat is 0.6 s, and 0.6 x 30 = 18 frames."
        },
        {
            question: "At 30 fps, what is the largest error when a cut is rounded to the nearest frame?",
            choices: ["Half a frame", "One full frame", "Two frames"],
            answer: 0,
            explanation: "The nearest frame is never more than half a frame away."
        },
        {
            question: "At 30 fps, about how many milliseconds is half a frame?",
            choices: ["17", "33", "8"],
            answer: 0,
            explanation: "A frame is 33.3 ms, so half is about 17 ms."
        },
        {
            question: "Why does making every shot a fixed rounded length drift off the beat?",
            choices: ["The small rounding errors add up", "The editor changes the tempo", "Longer clips are always slower"],
            answer: 0,
            explanation: "Each shot is a little short, and the shortfalls accumulate."
        },
        {
            question: "How do you prevent that drift?",
            choices: ["Place each cut from a beat marker", "Cut the song into smaller pieces", "Lower the frame rate"],
            answer: 0,
            explanation: "Each cut is rounded independently, so errors cannot add up."
        },
        {
            question: "A 4-second clip must fit 3 seconds. What speed is needed?",
            choices: ["Around 133%", "75%", "Around 120%"],
            answer: 0,
            explanation: "4 / 3 = 1.333, so about 133%."
        },
        {
            question: "What can happen when you speed a clip up by a very large amount?",
            choices: ["Movement starts to look unnatural", "The audio gets longer", "The clip gains more detail"],
            answer: 0,
            explanation: "A small speed-up is fine, but a large one can look like a time-lapse."
        },
        {
            question: "At 128 BPM and 30 fps, 16 shots of exactly 14 frames drift by how many frames?",
            choices: ["1", "4", "16"],
            answer: 0,
            explanation: "16 x 0.0625 = 1 frame."
        }
    ]
};
