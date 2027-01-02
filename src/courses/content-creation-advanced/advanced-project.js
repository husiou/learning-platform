// Advanced, unit 5, lesson 5 (capstone): one open-ended project that uses the whole Advanced course. Structured brief and rules, no right answer.
export const advancedProject = {
    slug: "advanced-project",
    title: "Advanced project: a one-minute story",
    summary: "Plan, shoot, edit and deliver a one-minute video that uses a hook, a story shape, sharper cuts, motion, layered sound and a clean delivery.",
    minutes: 12,
    format: "task",
    sections: [
        {
            heading: "The brief",
            blocks: [
                "The project is a one-minute video with a real story: a setup, a turn and a payoff. It is about something you care about or know well. It uses the whole course: a planned hook, cuts that flow, at least one piece of motion or an effect that earns its place, a layered soundtrack mixed for a phone, and a master with a tall and a wide delivery.",
                "Work in this order, which follows the course. Write the five-line plan and a shot list, then film what is on the list plus covering shots. Rough cut for the story and show it to someone. Fine cut with J-cuts and L-cuts, and a speed ramp or a match cut if it helps. Grade it, build the sound in layers and mix it on a phone. Export a master, make the deliveries, and check each one.",
                {
                    type: "choice", id: "adv-first",
                    question: "You are about to start. What comes first?",
                    choices: [
                        "Write the plan and the shot list",
                        "Start grading colour",
                        "Export a master"
                    ],
                    answer: 0,
                    feedback: ["", "Colour comes late, after the story is cut.", "Export is the last stage, after the checks."],
                    explanation: "A short plan decides what to film, so the edit starts with what it needs."
                },
                {
                    type: "choice", id: "adv-feedback",
                    question: "Your rough cut is done, with no music or colour yet. What do you do?",
                    choices: [
                        "Show it and ask if the story is clear",
                        "Ask if the colour looks right",
                        "Wait until it is polished"
                    ],
                    answer: 0,
                    feedback: ["", "There is no colour yet to judge.", "Waiting makes problems more expensive to fix."],
                    explanation: "A rough cut is for the story, and early feedback is cheap to act on."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-advanced-project", title: "Your one-minute story",
                    brief: "Make a one-minute video with a setup, a turn and a payoff, about something you know well. Use the whole Advanced course: a planned hook, flowing cuts, one motion or effect that earns its place, layered sound mixed for a phone, and a master with a tall and a wide delivery.",
                    rules: [
                        "A written five-line plan and shot list before filming",
                        "A hook in the first seconds, and a clear setup, turn and payoff",
                        "At least one J-cut or L-cut, and one motion, mask or speed effect that earns its place",
                        "Layered sound with ambience and effects, and a voice that is clear on a phone",
                        "A master, a tall version and a wide version, checked before you post"
                    ],
                    lookFor: ["Could a stranger describe the setup, the turn and the payoff after one watch?", "Does every effect and sound have a reason, and can you understand every word on a phone?"],
                    push: "Show the rough cut to two people and the fine cut to the same two, and keep every version.",
                    reflect: {
                        question: "Which part of the course mattered most for this video?",
                        options: [
                            { label: "The plan and the story shape", next: "Most of a video is decided before you cut. Try writing the five lines for your next three videos in one sitting and pick the strongest." },
                            { label: "Cuts and sound", next: "Flowing cuts and layered sound are what make a video feel crafted. Try removing the sound layers in one scene and feel how much they were doing." },
                            { label: "Feedback and delivery", next: "Showing early and delivering cleanly is what turns a good edit into a finished piece. Make the checklist part of every video you post." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A finished video is planned, given a story shape, cut with intent, polished with motion and sound, and delivered cleanly.",
        "Show the rough cut for the story and the fine cut for the pace, and keep every version.",
        "Export one master and make each platform's version from it, then check each one where it will be seen."
    ],
    quiz: [
        {
            question: "Your one-minute video drags in the middle. Where do you look first?",
            choices: ["At what each shot does", "At the music volume level", "At the export settings used"],
            answer: 0,
            explanation: "Shots with no job for the setup, turn or payoff slow a video down."
        },
        {
            question: "You want the opening to work better. What do you try?",
            choices: ["Move the best moment first", "Add a longer intro first", "Add a title card first"],
            answer: 0,
            explanation: "A hook usually comes from moving the good moment up."
        },
        {
            question: "Your mix is clear on headphones but lost on a phone. What do you do?",
            choices: ["Lower the music, recheck", "Turn the whole mix up", "Add a lot more bass"],
            answer: 0,
            explanation: "The voice has to be clear on a phone speaker, so adjust against that."
        },
        {
            question: "You need a tall and a wide version. Where do you start from?",
            choices: ["The project or the master", "A downloaded copy of it", "A screen recording of it"],
            answer: 0,
            explanation: "Starting from the best source avoids stacking quality loss."
        }
    ]
};
