// Growth, unit 4, lesson 4 (practice last): handling criticism and pressure, and protecting your wellbeing.
export const handlingCriticismAndBurnout = {
    slug: "handling-criticism-and-burnout",
    title: "Criticism, pressure and burnout",
    summary: "Separate useful criticism from noise, notice the signs of burnout early, and protect the energy that keeps you creating.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Protect the person making it",
            blocks: [
                "Once people see your work, some will criticise it. Some of that is useful, and some is noise. Useful criticism is specific and about the work: \"the audio is hard to hear in the second half\". Noise is vague or personal: \"this is stupid\". Take the first kind seriously, learn from it, and let the second kind go.",
                "A useful habit is to wait before you respond. Read it, step away, and come back when your first reaction has passed. Then ask what is true in it, and what you can change. You are allowed not to reply, and to block or remove people who are abusive. You do not owe anyone access to you.",
                {
                    type: "choice", id: "criticism-kind",
                    question: "Which comment is useful criticism?",
                    choices: [
                        "The music drowns out your voice",
                        "This is a really stupid video",
                        "You should just quit for good"
                    ],
                    answer: 0,
                    feedback: ["", "It has no detail to act on.", "It is personal and gives you nothing to improve."],
                    explanation: "Specific, about the work, and fixable: that is what makes it useful."
                },
                "Creating on a schedule, with numbers to watch, can wear you down. The signs of burnout include dreading something you used to enjoy, feeling flat about results, being tired all the time, and losing interest. If you notice them, act early: slow the rhythm, take a break, use your buffer of videos, and talk to someone you trust. A channel that lasts is built by someone who stays well.",
                {
                    type: "choice", id: "burnout-sign",
                    question: "You dread editing, and feel flat about every result. What is a sensible step?",
                    choices: [
                        "Slow down and take a break",
                        "Post even more often",
                        "Ignore it and push on"
                    ],
                    answer: 0,
                    feedback: ["", "More pressure makes it worse.", "Pushing on tends to deepen it."],
                    explanation: "Early rest and a lighter rhythm help you recover."
                },
                "If things feel much worse than tiredness, such as persistent low mood or distress, please talk to a doctor, a counsellor or someone you trust. That is a normal and sensible thing to do, and the channel can wait."
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-wellbeing", title: "A plan for hard days",
                    brief: "Write a short plan for when criticism or pressure gets hard. List how you will sort criticism, what you will do before replying, your early signs of burnout, and three things you will do when you notice them. Then test the sorting on real comments.",
                    rules: [
                        "A rule for sorting criticism into useful and noise",
                        "A pause you will take before replying to anything that stings",
                        "Your own early signs of burnout",
                        "Three things you will do when you notice them, including a lighter schedule and someone to talk to"
                    ],
                    lookFor: ["Could you apply your sorting rule quickly to a real comment?", "Are your early signs specific to you, and not copied from a list?"],
                    push: "Tell one person you trust about your plan, so that they can notice if you forget it.",
                    reflect: {
                        question: "What will help you most?",
                        options: [
                            { label: "The pause before replying", next: "A pause stops a hurt reaction becoming a public one. Try waiting until the next day for anything that stings." },
                            { label: "Knowing my early signs", next: "Noticing early is the best protection. Check in with yourself once a week, in a few words." },
                            { label: "A lighter rhythm and a buffer", next: "A buffer lets you rest without guilt. Build it while you feel well, so that it is there when you need it." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Useful criticism is specific, about the work and fixable. Noise is vague or personal, and you can let it go or remove it.",
        "Pause before replying to anything that stings, and remember that you do not owe anyone access to you.",
        "Notice the early signs of burnout and act: slow down, rest, use your buffer, and talk to someone you trust."
    ],
    quiz: [
        {
            question: "A comment stings, and you want to reply at once. What helps?",
            choices: ["Wait until the feeling passes", "Reply at once", "Post a video about it"],
            answer: 0,
            explanation: "A pause keeps a hurt reaction from becoming a public one."
        },
        {
            question: "Someone is repeatedly abusive in your comments. What can you do?",
            choices: ["Block or remove them", "Reply to every message", "Stop making videos"],
            answer: 0,
            explanation: "You do not owe abusive people access to you."
        },
        {
            question: "You have a few finished videos in reserve and feel tired. What does the buffer let you do?",
            choices: ["Rest without breaking the schedule", "Post twice as much", "Skip editing for ever"],
            answer: 0,
            explanation: "A buffer makes a break possible."
        },
        {
            question: "You feel persistently low and not just tired. What is a good step?",
            choices: ["Talk to a doctor or someone you trust", "Push harder", "Wait for it to pass alone"],
            answer: 0,
            explanation: "Asking for help is sensible, and the channel can wait."
        }
    ]
};
