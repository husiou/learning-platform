// Growth, unit 4, lesson 1 (practice last): turning viewers into a community through replies, questions and belonging.
export const buildingCommunity = {
    slug: "building-community",
    title: "Building a community",
    summary: "Turn viewers into people who come back, by replying, asking good questions and making them feel part of something.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "From viewers to people",
            blocks: [
                "A viewer watches a video. A community member comes back, talks to you and to others, and feels the channel is partly theirs. Communities grow slowly, and they are worth more than raw views, because members return, share your work and tell you what they want.",
                "You build one mostly by being present. Reply to good comments, especially the first ones after you post, and use names when you can. Ask real questions at the end of a video, such as \"what would you try first?\", because a specific question gets an answer and \"tell me what you think\" does not. Pin or feature a good comment, answer a question in a later video, and thank people who help each other.",
                {
                    type: "choice", id: "community-question",
                    question: "Which ending is more likely to start a conversation?",
                    choices: [
                        "Which of these tips would you try?",
                        "Like and subscribe to the channel",
                        "Tell me what you think below"
                    ],
                    answer: 0,
                    feedback: ["", "That asks for an action, not a conversation.", "It is too open, so most people do not know what to say."],
                    explanation: "A specific, easy question gives people something to answer."
                },
                "Set the tone early. Decide what is welcome and what is not, say it simply, and remove what breaks it. People join places that feel safe and friendly, and leave ones that feel hostile. Keep your own replies kind, even when you disagree. You do not need to be everywhere: one place where people gather, done well, beats five that you cannot keep up with.",
                {
                    type: "choice", id: "community-tone",
                    question: "A rude comment attacks another viewer. What helps the community most?",
                    choices: [
                        "Remove it, and keep the space welcoming",
                        "Leave it, because all comments are equal",
                        "Join in the argument"
                    ],
                    answer: 0,
                    feedback: ["", "Leaving it tells others that hostility is fine here.", "Arguing makes things worse and lowers the tone."],
                    explanation: "People stay where the space feels safe, so you protect it."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-community", title: "Start a conversation",
                    brief: "Make a video that ends with a specific, easy question. After posting, spend ten minutes replying to the first comments by name. Pick the best comment, and answer it in your next video. Note what changed in how people responded.",
                    rules: [
                        "End the video with one specific question, not a generic ask",
                        "Reply to the first comments, using names, within a short time",
                        "Write down the welcome and not-welcome rules in two or three lines",
                        "Answer one comment in your next video, and credit the person"
                    ],
                    lookFor: ["Did the specific question bring more replies than your usual ending?", "Do your rules say what is welcome in plain words?"],
                    push: "Find the three people who comment most often, and thank them in a way that is genuine and not a template.",
                    reflect: {
                        question: "What drew the most response?",
                        options: [
                            { label: "The specific question", next: "Easy, specific questions get answers. Keep a few ready, and match each to the video." },
                            { label: "Replying quickly by name", next: "Early replies show people they are heard. Try to set aside a short block of time right after posting." },
                            { label: "Featuring a viewer's comment", next: "Being featured makes people feel part of it. Do it often, and choose comments that help others." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A community member comes back, talks, and feels the channel is partly theirs. It is worth more than raw views.",
        "Build it by being present: reply to good comments, use names, ask specific questions, and feature what viewers say.",
        "Set a welcoming tone, remove what breaks it, and focus on one place where people gather."
    ],
    quiz: [
        {
            question: "You post, and the first comments come in. What helps most?",
            choices: ["Replying soon, by name", "Waiting a week", "Only liking them"],
            answer: 0,
            explanation: "Early, personal replies show people they are heard."
        },
        {
            question: "Your videos end with \"tell me what you think\" and get few replies. What do you try?",
            choices: ["A specific, easy question", "A longer outro", "A louder ending"],
            answer: 0,
            explanation: "Specific questions are easier to answer."
        },
        {
            question: "You are spread across five platforms and keep up with none. What is better?",
            choices: ["One place done well", "Six places done badly", "Quit them all"],
            answer: 0,
            explanation: "A community needs someone present, so focus where you can be."
        },
        {
            question: "A viewer gives a great tip in the comments. What do you do?",
            choices: ["Feature it and credit them", "Ignore it", "Use it without saying"],
            answer: 0,
            explanation: "Crediting people makes them feel part of the channel."
        }
    ]
};
