// Growth, unit 3, lesson 3 (practice last): reading comments and audience feedback for signals, without chasing every voice.
export const learningFromComments = {
    slug: "learning-from-comments",
    title: "Learning from comments",
    summary: "Sort what people say into questions, requests, confusion and criticism, and use it to make better videos without chasing every voice.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Read for signals",
            blocks: [
                "Comments are free research, if you read them for signals instead of praise or insults. Sort what you see into a few kinds. Questions show you what viewers want to know, and are ideas for your next videos. Confusion, such as \"wait, how did you do that step?\", shows you where the video was unclear. Requests tell you what people would watch. Praise shows what landed. Criticism, when it is specific, shows what to fix.",
                "Not every comment deserves equal weight. One loud voice is not your audience. Look for the same thing said by several people, and weigh comments from the viewers you want most, such as the people who watch your videos regularly, above passing opinions. A comment that is just unkind and has nothing to learn from can be ignored, or removed.",
                {
                    type: "choice", id: "comment-confusion",
                    question: "Three viewers ask the same question about step four of your tutorial. What does that tell you?",
                    choices: [
                        "Step four was unclear in the video",
                        "Those viewers were not paying attention",
                        "Tutorials should not have steps"
                    ],
                    answer: 0,
                    feedback: ["", "When several people stumble at the same place, the cause is usually the video.", "Steps are useful, but the way step four was shown needs work."],
                    explanation: "Repeated confusion at the same place points at a problem in the video."
                },
                "Use what you learn without letting comments run your work. If a request does not fit your promise, you can say no, or say \"maybe later\". You do not have to reply to everything, but replying to good questions builds community, and it shows you are listening. Protect yourself too: you can filter, hide or remove abuse, and it is fine to step away from comments when they wear you down.",
                {
                    type: "choice", id: "comment-weight",
                    question: "One commenter demands you change your whole style. Nobody else says so. What do you do?",
                    choices: [
                        "Note it, and wait for more people to say it",
                        "Change your style at once",
                        "Delete the comment and feel bad"
                    ],
                    answer: 0,
                    feedback: ["", "One voice is not your audience, so changing everything would be an overreaction.", "There is no need to feel bad. Just weigh it properly."],
                    explanation: "A pattern across several viewers is more reliable than one opinion."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-comments", title: "Sort your comments",
                    brief: "Take the comments from your last five videos, or from a few videos like yours. Sort them into questions, confusion, requests, praise and criticism. Find the three most repeated things, and turn them into one change and one new video idea.",
                    rules: [
                        "Use comments from at least five videos",
                        "Sort every comment into a kind, ignoring anything only unkind",
                        "Find the three things said most often",
                        "Turn them into one change to your videos and one new idea"
                    ],
                    lookFor: ["Are your three things said by several different people, and not one?", "Does your change fit your promise, and not only one viewer's taste?"],
                    push: "Reply to the best ten questions, and make one video that answers the most repeated one.",
                    reflect: {
                        question: "What did the comments show you most?",
                        options: [
                            { label: "Where people were confused", next: "Confusion is a gift, because it shows exactly what to make clearer. Try adding a short explanation or on-screen label at that point." },
                            { label: "What people want next", next: "Questions and requests are a ready list of ideas. Keep them in a running list, and pick the ones that fit your promise." },
                            { label: "That most were praise or silence", next: "Praise shows what landed, but it is thin feedback. Ask a direct question at the end of a video to get more useful answers." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Read comments as signals: questions are ideas, confusion shows where a video was unclear, requests show what people would watch.",
        "Weigh patterns over single voices, and the people you want most over passing opinions. Ignore or remove abuse.",
        "Use feedback without letting it run your work: you can say no, and you can step away."
    ],
    quiz: [
        {
            question: "Several people ask how you did the same effect. What is a good response?",
            choices: ["Make a video explaining it", "Ignore them", "Delete the comments"],
            answer: 0,
            explanation: "A repeated question is a ready-made idea for your audience."
        },
        {
            question: "A comment is just insulting, with nothing to learn. What do you do?",
            choices: ["Ignore or remove it", "Reply angrily", "Change your video"],
            answer: 0,
            explanation: "You do not have to engage with abuse, and you can remove it."
        },
        {
            question: "A viewer asks for a video far outside your promise. What is a good reply?",
            choices: ["Thank them and say it is not for this channel", "Make it straight away for them", "Say nothing to them at all"],
            answer: 0,
            explanation: "You can say no, or maybe later, and keep your promise clear."
        },
        {
            question: "Comments are getting you down. What is reasonable?",
            choices: ["Filter them or step away", "Read every single one each night", "Stop making any videos at all"],
            answer: 0,
            explanation: "Protecting yourself helps you keep going."
        }
    ]
};
