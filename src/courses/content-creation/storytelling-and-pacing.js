// Basics, unit 2, lesson 1: pacing as the rate of new information, and how to measure and tune it.
// Average shot length follows the usual definition (running time divided by the number of shots); its limits (a few
// very long shots skew the mean) are why the median is taught too. All numbers are checked in
// tests/content-creation-unit2-facts.test.js. "A change every few seconds" is a rule of thumb, and is taught as one.
export const storytellingAndPacing = {
    slug: "storytelling-and-pacing",
    title: "Storytelling and pacing",
    summary: "Where to cut, how long to hold a shot, and how rhythm keeps people watching, including how to measure it.",
    minutes: 30,
    sections: [
        {
            heading: "Pacing is the speed of new information",
            blocks: [
                {
                    type: "choice", id: "pretest-pacing", pretest: true,
                    question: "Before we explain it: a shot of a person talking stays on screen for 20 seconds, but they keep saying new, interesting things the whole time. Is the pacing slow?",
                    choices: [
                        "Yes, because any shot over 10 seconds is slow",
                        "Yes, because the picture itself is not changing",
                        "Not necessarily; the viewer keeps getting new information"
                    ],
                    answer: 2,
                    feedback: [
                        "There is no fixed length. A long shot is fine while it still gives the viewer something.",
                        "New information can come from the words or the sound, not only from the picture.",
                        ""
                    ],
                    explanation: "Pacing is how fast the video gives the viewer something new, and that can be a new picture, a new idea in the words, or a new sound."
                },
                "Pacing is how fast a video gives the viewer new information. Cut too late and people drift away. Cut too early and they cannot take it in. There is no right shot length, because the right length depends on what the shot is doing.",
                "A common rule of thumb is to change something every few seconds. The change can be a new shot, a closer angle, a caption or a new sound. It is a guide, not a law, and it does not mean cutting constantly. A shot earns its time for as long as it still shows or says something the viewer has not already got.",
                {
                    type: "choice", id: "shot-test",
                    question: "A shot of someone chopping onions has already shown the whole technique. It runs another 6 seconds. What is the problem?",
                    choices: [
                        "Any shot over 5 seconds is always too long",
                        "It is no longer giving the viewer anything new",
                        "Chopping is too boring to show on screen"
                    ],
                    answer: 1,
                    feedback: [
                        "There is no number that is always too long. The test is what the shot still shows.",
                        "",
                        "The subject is fine. The extra seconds are what slow it down."
                    ],
                    explanation: "Hold a shot while it still gives the viewer something. When it stops, cut."
                }
            ]
        },
        {
            heading: "Measuring it: average shot length",
            blocks: [
                "You can put a number on pacing. Average shot length is the total running time divided by the number of shots. A 45-second video made of 15 shots has an average shot length of 3 seconds. A lower number means faster cutting, and a higher number means slower.",
                {
                    type: "fill", id: "asl-basic",
                    question: "A 45-second video is made of 15 shots. What is the average shot length in seconds?",
                    answers: ["3"],
                    hint: "45 divided by 15.",
                    explanation: "45 / 15 = 3 seconds per shot on average."
                },
                "The average can mislead, because a few very long shots drag it up. Imagine seven shots of 2, 2, 2, 3, 3, 4 and 30 seconds. The mean is about 6.6 seconds, which suggests a fairly relaxed video. But six of the seven shots are 4 seconds or less. The median, the middle value when you line the shots up in order, is 3 seconds, and it describes the typical shot better. Film researchers report both for this reason.",
                {
                    type: "trace", id: "asl-trace",
                    question: "Seven shots last 2, 2, 2, 3, 3, 4 and 30 seconds. Work out the total, the mean (to one decimal place) and the median. The first row is done.",
                    columns: ["Measure", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Number of shots", "7"],
                        ["Total length (s)", { answer: "46" }],
                        ["Mean (s)", { answer: "6.6" }],
                        ["Median (s)", { answer: "3" }]
                    ],
                    hint: "Total is the sum. Mean is total divided by 7. The median is the 4th value in the sorted list.",
                    explanation: "2+2+2+3+3+4+30 = 46 seconds. 46 / 7 = 6.57, so 6.6. Sorted, the middle (4th) shot is 3 seconds. The one 30-second shot pulls the mean up to twice the median."
                }
            ]
        },
        {
            heading: "Tightening a slow edit",
            blocks: [
                "The fastest way to improve pacing is to remove what the viewer does not need: pauses before someone speaks, repeated takes, a long walk to a door. This is the job you did in the cutting lesson with ripple delete, and it adds up. Cutting six 1.5-second pauses from a 60-second clip removes 9 seconds, so the video is 51 seconds, and the viewer loses nothing they wanted.",
                {
                    type: "fill", id: "pause-math",
                    question: "A 60-second clip has six pauses of 1.5 seconds each. You ripple delete every pause. How many seconds long is the clip now?",
                    answers: ["51"],
                    hint: "Six pauses of 1.5 s is 9 s removed.",
                    explanation: "6 x 1.5 = 9 seconds removed, and 60 - 9 = 51. The speaker also sounds quicker and more confident."
                },
                "Do not tighten everything the same amount. A calm, serious story can breathe, and a quick tutorial should not. Match the speed to the feeling you want, and let the rhythm change on purpose, with a slower moment before a big reveal and a faster run through the steps.",
                {
                    type: "choice", id: "match-feeling",
                    question: "You are editing a quiet video about a grandparent's old house. Which approach fits it best?",
                    choices: [
                        "Cut every shot to 1 second to keep energy up",
                        "Let shots run longer, so the moment can breathe",
                        "Add a caption and a sound on every single cut"
                    ],
                    answer: 1,
                    feedback: [
                        "That would feel frantic and fight the feeling of the story.",
                        "",
                        "Too many changes at once is a loud pace that does not suit a quiet subject."
                    ],
                    explanation: "Pace serves the story. A calm subject asks for calm pacing."
                }
            ]
        },
        {
            heading: "Start with the moment that matters",
            blocks: [
                "Viewers decide quickly whether to stay. Open with the most interesting moment, the result, the question or the surprise, and then explain how you got there. A video that begins with a long introduction of who you are asks the viewer to wait before they have a reason to.",
                "A good opening gives a reason to keep watching, and then the rest of the video pays it off. If you show a finished dish first, the viewer stays to see how it was made.",
                {
                    type: "choice", id: "opening",
                    question: "You filmed a transformation: an empty room, then a finished one. Which opening is strongest?",
                    choices: [
                        "Show a quick look at the finished room, then go back to the start",
                        "Start with a full minute about the empty room's history",
                        "Open on a title card with your name and the date"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The viewer is asked to wait a long time before anything happens.",
                        "A title card gives no reason to stay for the rest."
                    ],
                    explanation: "A glimpse of the result gives the viewer a reason to see how it happened."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Cutting to a count instead of to what the shot is doing. Judging pacing by average shot length alone, when a few long shots can hide a fast edit. Tightening every pause so much that the speaker sounds breathless. Saving the best moment for the end of a video that most viewers will leave before then. Copying the pace of a very different kind of video."
                }
            ]
        }
    ],
    recap: [
        "Pacing is how fast a video gives new information. A shot earns its time while it still shows or says something new.",
        "Average shot length is running time divided by the number of shots: 45 s over 15 shots is 3 s. A few very long shots skew the mean, so check the median too.",
        "Cutting pauses adds up: six 1.5 s pauses removed from 60 s leaves 51 s.",
        "Match pace to the feeling. A calm story can breathe, and a quick tutorial should not.",
        "Open with the strongest moment or the result, then explain. Give a reason to keep watching."
    ],
    quiz: [
        {
            question: "What is pacing?",
            choices: ["How loud the audio is in the mix", "How long the export takes to finish", "How fast the video gives new information"],
            answer: 2,
            explanation: "Too slow and viewers drift, too fast and they cannot follow."
        },
        {
            question: "How is average shot length worked out?",
            choices: ["The length of the longest shot minus the shortest", "The number of shots divided by the running time", "Running time divided by the number of shots"],
            answer: 2,
            explanation: "A 60-second video with 20 shots has an average shot length of 3 seconds."
        },
        {
            question: "A 60-second video has 20 shots. What is the average shot length?",
            choices: ["0.33 seconds", "3 seconds", "20 seconds"],
            answer: 1,
            explanation: "60 / 20 = 3."
        },
        {
            question: "Shots last 1, 1, 2, 2 and 14 seconds. Which number best describes a typical shot?",
            choices: ["The median, 2 seconds", "The mean, 4 seconds", "The longest, 14 seconds"],
            answer: 0,
            explanation: "The one long shot pulls the mean up to 4 seconds. The middle value is 2."
        },
        {
            question: "Why can a long shot be fine?",
            choices: ["It can keep giving new information", "Viewers never mind long shots", "Long shots are cheaper to export"],
            answer: 0,
            explanation: "The test is whether the shot is still giving the viewer something."
        },
        {
            question: "A 90-second clip has four pauses of 2 seconds. You ripple delete them all. How long is it now?",
            choices: ["88 seconds", "86 seconds", "82 seconds"],
            answer: 2,
            explanation: "4 x 2 = 8 seconds removed, and 90 - 8 = 82."
        },
        {
            question: "Why open with the result or the most interesting moment?",
            choices: ["It makes the video shorter overall", "It gives viewers a reason to keep watching", "It hides how the thing was made"],
            answer: 1,
            explanation: "The rest of the video can then pay the opening off."
        },
        {
            question: "What does a very low average shot length tell you?",
            choices: ["The video is poor quality", "The shots are short, so the cutting is fast", "The video has little sound in it"],
            answer: 1,
            explanation: "Fewer seconds per shot means faster cutting, which is not good or bad by itself."
        },
        {
            question: "Which edit best fits a quiet, emotional story?",
            choices: ["Longer shots that let moments breathe", "A new cut every half second", "A loud sound effect on every cut"],
            answer: 0,
            explanation: "Pace should serve the feeling of the story."
        }
    ],
    lesson: "/lessons/tighten-pacing.html"
};
