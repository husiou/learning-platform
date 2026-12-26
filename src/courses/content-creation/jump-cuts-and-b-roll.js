// Basics, unit 2, lesson 3: jump cuts, the 30-degree rule, punch-ins, and covering cuts with B-roll. Definitions follow
// common editing guides (Adobe, Vimeo, Wikipedia). The 30-degree figure is a rule of thumb. Numbers are checked in
// tests/content-creation-unit2-facts.test.js.
export const jumpCutsAndBRoll = {
    slug: "jump-cuts-and-b-roll",
    title: "Jump cuts and B-roll",
    summary: "What a jump cut is, when it works, how a punch-in or B-roll can hide one, and what the numbers cost you.",
    minutes: 30,
    sections: [
        {
            heading: "What a jump cut is",
            blocks: [
                {
                    type: "choice", id: "pretest-jump", pretest: true,
                    question: "Before we explain it: you cut out a stumble in the middle of a talking-head shot, and the person seems to twitch slightly forward at the cut. What is that effect called?",
                    choices: [
                        "A match cut",
                        "A fade",
                        "A jump cut"
                    ],
                    answer: 2,
                    feedback: [
                        "A match cut links two different shots by something they share, such as a shape or a movement.",
                        "A fade gradually brightens or darkens the picture. This is an instant skip.",
                        ""
                    ],
                    explanation: "A jump cut is a cut inside one continuous shot, so the subject seems to leap forward in time."
                },
                "A jump cut is a cut within one shot, or between two shots from almost the same angle, so that the subject appears to jump. It happens all the time when you remove a mistake from a single locked-off camera, because the person's position changes a little between the two halves.",
                "Jump cuts are not wrong. Many online videos use them on purpose, because they cut out dead time and keep the pace high. They only become a problem when they look accidental. The viewer notices a skip they did not expect, and the video feels sloppy.",
                "If you cut between two shots of the same subject and want it to look smooth, a long-standing rule of thumb says to change the camera angle by at least 30 degrees between them. With less change, the two shots look too alike and the cut reads as a jump."
            ]
        },
        {
            heading: "Hide it with a punch-in",
            blocks: [
                "With only one camera angle, you can fake a second one. Scale the picture up a little on every other clip, for example to 120%. The cut now jumps between a wide and a slightly closer view, which reads as an intentional change of shot. This is called a punch-in.",
                "A punch-in costs picture. Scaling to 120% means you see only 1 / 1.2 of the width and height, which is 83% each way, and about 69% of the original area. A 1920 by 1080 clip scaled to 120% is using a 1600 by 900 piece of the original, stretched back up to 1920 by 1080. A little scaling is invisible. A lot starts to look soft, and footage shot in 4K has more room to spare.",
                {
                    type: "fill", id: "punch-width",
                    question: "A 1920-pixel-wide clip is scaled to 120% in a 1920 x 1080 project. How many pixels of the original width are now visible?",
                    answers: ["1600"],
                    hint: "1920 divided by 1.2.",
                    explanation: "1920 / 1.2 = 1600. The clip's other dimension drops from 1080 to 900, and the editor stretches that piece back to fill the frame."
                },
                {
                    type: "fill", id: "punch-area",
                    question: "A clip is scaled to 120%. About what percent of the original picture area is visible, to the nearest whole percent?",
                    answers: ["69"],
                    hint: "Both width and height shrink by 1 / 1.2, so the area shrinks by 1 / 1.44.",
                    explanation: "1 / 1.44 = 0.694, so about 69% of the original area remains."
                }
            ]
        },
        {
            heading: "Cover a cut with B-roll",
            blocks: [
                "The main footage, such as an interview or the person speaking to the camera, is called A-roll. Anything you place on top of it is B-roll. A cutaway to B-roll covers a cut: the viewer sees something related to what is being said, while the voice carries on underneath without a break. The jump in the picture is hidden, and the video becomes more interesting to look at.",
                "Put B-roll on a track above the A-roll, and leave the A-roll's audio untouched. The B-roll should show or support what is being said. A cutaway to a random pretty view only distracts.",
                {
                    type: "choice", id: "broll-pick",
                    question: "A speaker says: \"We tested three different brake pads on the same bike.\" Which B-roll is best?",
                    choices: [
                        "A sunset timelapse that looks impressive",
                        "Close shots of the bike and the brake pads being fitted",
                        "A logo animation from the start of the video"
                    ],
                    answer: 1,
                    feedback: [
                        "It looks nice, but it shows nothing about what was said.",
                        "",
                        "A logo has no link to the sentence, and it interrupts the point."
                    ],
                    explanation: "B-roll earns its place by showing what the voice is talking about."
                },
                {
                    type: "trace", id: "cover-trace",
                    question: "A 20-second talking shot has 4 jump cuts. You cover 3 of them with B-roll clips of 3 seconds each. Fill in the numbers. The first row is done.",
                    columns: ["Item", "Value"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["A-roll length (s)", "20"],
                        ["B-roll seconds on top", { answer: "9" }],
                        ["Share of the video showing B-roll (%)", { answer: "45" }],
                        ["Jump cuts still visible", { answer: "1" }]
                    ],
                    hint: "3 clips of 3 seconds each. Then divide by 20.",
                    explanation: "3 x 3 = 9 seconds of B-roll, which is 9 / 20 = 45% of the video. One of the four cuts is still uncovered, so it should be a punch-in or a place where a jump reads fine."
                }
            ]
        },
        {
            heading: "Choosing between them",
            blocks: [
                "A punch-in works when you only have one angle and want to keep the person on screen. B-roll works when there is something relevant to show. Use both in the same video, and let some jump cuts through. If every cut is hidden, the video feels slow, and if none are, it feels rough.",
                {
                    type: "choice", id: "which-hide",
                    question: "You have one camera angle and no spare footage. You must hide a jump cut. What do you do?",
                    choices: [
                        "Add a long dissolve across the cut",
                        "Scale the picture up on one side of the cut",
                        "Move the clips to a lower track"
                    ],
                    answer: 1,
                    feedback: [
                        "A dissolve between two nearly identical frames looks like a ghost, not a fix.",
                        "",
                        "A lower track changes nothing that the viewer can see."
                    ],
                    explanation: "A punch-in turns the jump into a change of shot, with no extra footage needed."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Punching in so far that the picture goes soft. Using B-roll that has nothing to do with what the speaker says. Putting B-roll over the A-roll's audio and cutting the voice by accident. Covering every single cut, so the video becomes slow and bland. Using a dissolve to hide a jump cut."
                }
            ]
        }
    ],
    recap: [
        "A jump cut is a cut inside one shot, so the subject seems to skip. It is fine on purpose, and a problem when it looks accidental.",
        "A rule of thumb for smooth cuts between shots of one subject: change the camera angle by at least 30 degrees.",
        "A punch-in scales every other clip up, such as to 120%, to fake a second angle. At 120% you see 83% of each side and about 69% of the area.",
        "B-roll placed over A-roll covers a cut, while the voice carries on underneath. It should show what is being said.",
        "Mix the tools: one punch-in and a few B-roll shots, and let some jump cuts through."
    ],
    quiz: [
        {
            question: "What is a jump cut?",
            choices: ["A cut within one shot that makes the subject skip", "A cut between two very different locations", "A cut that happens exactly on a musical beat"],
            answer: 0,
            explanation: "The subject seems to leap forward in time."
        },
        {
            question: "When is a jump cut usually a problem?",
            choices: ["When it is used in a short video", "When it removes a pause", "When it looks accidental"],
            answer: 2,
            explanation: "Deliberate jump cuts are common. Accidental ones look sloppy."
        },
        {
            question: "What does a rule of thumb suggest between two shots of one subject?",
            choices: ["Keep the camera exactly where it was", "Change the lens by less than 5 mm", "Change the camera angle by at least 30 degrees"],
            answer: 2,
            explanation: "A bigger change of angle makes the two shots look different enough."
        },
        {
            question: "What is a punch-in?",
            choices: ["Deleting a clip and closing the gap", "Scaling a clip up to fake a closer shot", "Adding a sound effect on a cut"],
            answer: 1,
            explanation: "Alternating wide and punched-in clips hides jump cuts on a single angle."
        },
        {
            question: "A 1920-pixel-wide clip is scaled to 150%. How much of its width is visible?",
            choices: ["1280 pixels", "1920 pixels", "2880 pixels"],
            answer: 0,
            explanation: "1920 / 1.5 = 1280."
        },
        {
            question: "Why can a big punch-in look soft?",
            choices: ["The editor stretches a smaller piece of the picture", "Scaling lowers the frame rate", "Scaled clips have less audio"],
            answer: 0,
            explanation: "Fewer original pixels are spread over the same frame."
        },
        {
            question: "What is A-roll?",
            choices: ["The cutaway footage placed on top", "The audio recorded afterwards", "The main footage, like the interview"],
            answer: 2,
            explanation: "B-roll is the footage laid over it."
        },
        {
            question: "A 30-second A-roll has B-roll clips of 4, 3 and 5 seconds over it. What share of the video shows B-roll?",
            choices: ["12%", "40%", "60%"],
            answer: 1,
            explanation: "4 + 3 + 5 = 12 seconds, and 12 / 30 = 40%."
        },
        {
            question: "What is the best B-roll for the sentence \"I sanded the table before painting\"?",
            choices: ["A shot of a mountain view", "Close shots of the sanding", "A moving title card"],
            answer: 1,
            explanation: "B-roll should show what the voice is describing."
        }
    ]
};
