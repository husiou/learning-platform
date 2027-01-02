// Advanced, unit 1, lesson 1 (practice last): the hook. What makes a viewer stay past the first seconds, with no numbers to memorise.
export const hooksAndTheFirstSeconds = {
    slug: "hooks-and-the-first-seconds",
    title: "Hooks and the first seconds",
    summary: "Why the opening decides whether anyone watches the rest, four hooks you can reuse, and how to cut a weak opening into a strong one.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "The opening is the video",
            blocks: [
                "In a feed, a viewer decides within moments whether to stay or scroll. They have not chosen your video yet, so the opening has to earn the rest. A hook is whatever in those first seconds gives someone a reason to keep watching.",
                "A good hook does one of three jobs: it shows something surprising or interesting, it raises a question the viewer wants answered, or it promises a result they want. A weak opening does none of them. It greets the viewer, explains who you are, or spends the first seconds warming up.",
                "Four hooks work again and again. Show the result first, then go back and show how. Start in the middle of the action. State a problem the viewer has. Make a bold claim, then back it up. Whichever you use, the rule is the same: the hook must be honest. If the opening promises something the video never delivers, viewers leave feeling tricked, and they remember it.",
                {
                    type: "choice", id: "weak-opening",
                    question: "A video opens with three seconds of \"Hey guys, welcome back to my channel\". What is the main problem?",
                    choices: [
                        "It gives the viewer no reason to stay",
                        "Greetings are against the rules",
                        "The audio is too quiet"
                    ],
                    answer: 0,
                    feedback: ["", "Nothing forbids it. It just does not earn attention.", "Nothing says the audio is quiet. The problem is what the opening says."],
                    explanation: "A hook has to give a reason to keep watching. A greeting does not."
                },
                "Editing is where most hooks are made. You often already have the good moment somewhere in the footage, so move it to the front. Cut the run-up, and trim the first shot so it starts on the interesting part, not just before it. Often the strongest opening is the result you were saving for the end.",
                {
                    type: "choice", id: "hook-honest",
                    question: "You open with a dramatic clip, but the video never explains it. What happens?",
                    choices: [
                        "Viewers trust you more and stay longer",
                        "The hook worked, so it is fine",
                        "Viewers feel tricked and trust you less"
                    ],
                    answer: 2,
                    feedback: ["A promise that is not kept costs trust.", "A hook that is not delivered on works once and then backfires.", ""],
                    explanation: "A hook is a promise. Keep it, or viewers learn to ignore your openings."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-hook", title: "Rebuild a weak opening",
                    brief: "Take a video you have already made, or any clip of yourself explaining something, and rebuild its first few seconds. Make three different openings for the same video, using three different kinds of hook, and keep the one you would watch past.",
                    rules: [
                        "Use three different hooks: result first, mid-action, problem, or bold claim",
                        "Each opening is a few seconds long and starts on something interesting, not a greeting",
                        "The hook you keep must be something the video really delivers",
                        "Cut the run-up, so the first frame is already the good part"
                    ],
                    lookFor: ["Would you keep watching after the first few seconds if you did not know the video?", "Does the rest of the video deliver what the opening promised?"],
                    push: "Show your three openings to someone for a few seconds each and ask which they would keep watching, without telling them which you picked.",
                    reflect: {
                        question: "Which hook felt strongest for this video?",
                        options: [
                            { label: "Result first", next: "Showing the payoff early is the easiest hook to make because you already have the footage. Try it on your next video, then go back and show how you got there." },
                            { label: "Starting mid-action", next: "Mid-action hooks work because the viewer has to catch up. Make sure the first frame is already moving, and trim any still shot before the action." },
                            { label: "A problem or a claim", next: "Problem and claim hooks work when the viewer recognises it. Keep it one sentence, and back it up quickly so it does not feel like bait." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "The opening decides whether people stay. A hook shows something interesting, raises a question, or promises a result.",
        "Four reusable hooks: result first, mid-action, a problem, or a bold claim. Whichever you use, the video must deliver it.",
        "Hooks are usually made in the edit: move the good moment to the front and trim the run-up."
    ],
    quiz: [
        {
            question: "You have a strong clip near the end of your video. How can you use it for the hook?",
            choices: ["Delete it so it does not spoil the end", "Move a short version to the front", "Leave it where it is at the end"],
            answer: 1,
            explanation: "Moving the payoff up front gives viewers a reason to stay."
        },
        {
            question: "Your first shot starts a few seconds before anything happens. What do you do?",
            choices: ["Trim it so it starts on the action", "Add a title card over it", "Slow it down"],
            answer: 0,
            explanation: "Cutting the run-up makes the first frame the good part."
        },
        {
            question: "A video promises a surprising result but never shows it. What is the likely effect?",
            choices: ["Viewers stay longer than before", "Viewers feel tricked and trust you less", "Nothing changes for the viewer"],
            answer: 1,
            explanation: "A hook is a promise, so break it and people learn to scroll past."
        },
        {
            question: "Which of these is a hook?",
            choices: ["Hi, I'm back again, everyone", "Please subscribe to my channel", "Here is the result, and how I got there"],
            answer: 2,
            explanation: "It promises something the viewer wants, and a greeting does not."
        }
    ]
};
