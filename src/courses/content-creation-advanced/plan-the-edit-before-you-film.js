// Advanced, unit 1, lesson 4 (practice last): planning. A short script, a shot list, and the b-roll you need, before filming.
export const planTheEditBeforeYouFilm = {
    slug: "plan-the-edit-before-you-film",
    title: "Plan the edit before you film",
    summary: "A five-line plan and a shot list that tell you what to film, so editing starts with everything you need and nothing you do not.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Decide before you shoot",
            blocks: [
                "Most editing problems are filming problems in disguise. You need a shot that you did not film, a line you stumbled over, or an hour of footage where only a minute matters. A short plan avoids almost all of them, and it takes minutes.",
                "Start with five lines. Who the video is for. What they should know or feel by the end. The hook. The turn. The payoff. If you cannot write these, filming will not fix it.",
                "Then make a shot list: each shot you need, in order, with what it shows and what it is for. Add a list of the b-roll that will cover cuts or explain what you say. When you film, you are collecting a list, not guessing what might be useful.",
                {
                    type: "choice", id: "plan-why",
                    question: "You are about to film a long video with no plan. What is the most likely problem in the edit?",
                    choices: [
                        "Too much footage and missing shots",
                        "The camera will break",
                        "The video will be too short"
                    ],
                    answer: 0,
                    feedback: ["", "That is not something a plan affects.", "Without a plan, the problem is usually too much footage, not too little."],
                    explanation: "A plan tells you what to collect, so you do not shoot what you will never use or skip what you need."
                },
                "A plan is not a cage. If something better happens while you film, film it. The plan keeps you from forgetting what the video needs, and the edit decides what stays. Film a little extra of anything that covers a cut: a close-up, a reaction, the hands, the place.",
                {
                    type: "choice", id: "plan-change",
                    question: "While filming, something unplanned and better happens. What do you do?",
                    choices: [
                        "Ignore it, because it is not in the plan",
                        "Film it, and decide in the edit whether it fits",
                        "Stop filming"
                    ],
                    answer: 1,
                    feedback: ["A plan helps you, and does not stop you using a better moment.", "", "Stopping loses the moment."],
                    explanation: "Plans guide what to collect, but good surprises are worth filming."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-plan", title: "Plan it, film it, check it",
                    brief: "Choose a video about 30 seconds long that you could film today. Write the five-line plan and a shot list with b-roll, then film only what is on the list, plus one extra covering shot. Edit it, and note what the plan saved you.",
                    rules: [
                        "Write the five lines first: audience, end feeling, hook, turn, payoff",
                        "A shot list with what each shot shows and what it is for",
                        "Film the list, and add one extra covering shot per scene",
                        "After editing, write one line on what the plan saved you"
                    ],
                    lookFor: ["Did you use nearly all of what you filmed?", "Was there a shot you wished you had filmed?"],
                    push: "Edit the same plan with a different hook, using the same footage, and compare the two.",
                    reflect: {
                        question: "What did the plan do for you?",
                        options: [
                            { label: "Less footage to sort through", next: "That is the biggest gain. Next time, cut the shot list down again before you film, so you only shoot what does a job." },
                            { label: "I knew what shots I needed", next: "A list stops you forgetting things on location. Keep a standard list of covering shots you always get, like close-ups and the place." },
                            { label: "I changed the plan halfway", next: "That is fine, because a plan's job is to start you thinking. Note what changed and why, and use it to plan better next time." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Write five lines first: the audience, the feeling at the end, the hook, the turn and the payoff.",
        "Make a shot list and a b-roll list, so you film what the edit needs and nothing it does not.",
        "A plan guides you and does not limit you. Film a good surprise, and cover every scene with a close-up or a reaction."
    ],
    quiz: [
        {
            question: "You are in the edit and need a shot that covers a cut, but you did not film one. What could a plan have done?",
            choices: ["Listed shots to film as covers", "Made the cut unnecessary", "Made the camera cheaper"],
            answer: 0,
            explanation: "A b-roll list reminds you to film covers while you are there."
        },
        {
            question: "You cannot write the payoff of your video. What does that tell you?",
            choices: ["Filming more will fix it", "Decide what it is for before filming", "The camera needs upgrading"],
            answer: 1,
            explanation: "If the payoff is unclear, no amount of footage will make it clear."
        },
        {
            question: "Which is the best use of a shot list?",
            choices: ["Filming exactly the list and nothing else", "Knowing what each shot is for, and what you still need", "Making the video longer"],
            answer: 1,
            explanation: "The list tells you what each shot does and what is still missing."
        },
        {
            question: "Someone films two hours and uses one minute. What is the likely cause?",
            choices: ["No plan for what the video needed", "A microphone that was poor", "A video that ran too short"],
            answer: 0,
            explanation: "Without a plan, most of what you film has no job in the edit."
        }
    ]
};
