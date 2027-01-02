// Growth, unit 1, lesson 1 (practice last): audience, niche and the promise of a channel.
export const whoItsForAndThePromise = {
    slug: "who-its-for-and-the-promise",
    title: "Who it is for, and the promise",
    summary: "Pick one audience and one promise for your videos, so a new viewer knows in a moment why to follow you.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "One audience, one promise",
            blocks: [
                "Great editing does not grow an audience by itself. People follow a channel when they know what they will get from it. That starts with two decisions: who the videos are for, and what they promise. Without them, each video is a new guess, and viewers who liked one have no reason to expect the next.",
                "An audience is a specific kind of person with a specific interest or problem: beginners learning to cook on a budget, people who fix their own bikes, students who want to study better. The narrower it is, the easier it is to make something they feel was made for them. A promise is what they can expect every time: quick recipes, honest bike repairs, study methods that really work. A niche is where the two meet.",
                {
                    type: "choice", id: "audience-narrow",
                    question: "Which is the better starting audience?",
                    choices: [
                        "Students who study on a tight schedule",
                        "Everyone who likes videos",
                        "People between the ages of 13 and 65"
                    ],
                    answer: 0,
                    feedback: ["", "That is so broad that nothing is made for anyone in particular.", "An age range is not an interest or a problem you can make something for."],
                    explanation: "A specific group with a specific need is easier to serve, and easier to recognise yourself in."
                },
                "Narrow does not mean small forever. Most channels start specific and widen later, once people trust them. Starting broad usually means being forgettable. You are also allowed to change your mind. A promise is tested by making videos for it, and you can adjust it when you see what people respond to.",
                {
                    type: "choice", id: "promise-test",
                    question: "A new visitor reads your profile and your last three videos. What should they be able to tell?",
                    choices: [
                        "Who it is for and what to expect",
                        "Everything you have ever made",
                        "How many videos you post"
                    ],
                    answer: 0,
                    feedback: ["", "Nobody needs that. They need a reason to follow.", "A number does not say what they would get."],
                    explanation: "A clear promise lets someone decide to follow in a few seconds."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-promise", title: "Write your audience and promise",
                    brief: "Write who your videos are for, and what they can expect, in one sentence each. Then check your last three videos against them, and make a one-minute video that fits the promise as closely as you can.",
                    rules: [
                        "One sentence for the audience: a specific person with a specific interest or problem",
                        "One sentence for the promise: what they can expect every time",
                        "Check your last three videos against both, and note which fit",
                        "Make one video that fits the promise closely"
                    ],
                    lookFor: ["Could a stranger tell who the video is for within its first few seconds?", "Would someone who liked this one know what to expect from the next?"],
                    push: "Show the two sentences to three people, and ask them to describe who it is for. Compare their answers with yours.",
                    reflect: {
                        question: "What did you find?",
                        options: [
                            { label: "My videos were all over the place", next: "That is the usual starting point. Choose the type that felt best to make and got the best reaction, and make the next five like it." },
                            { label: "It was hard to be specific", next: "Try finishing the sentence \"I help ... who want to ...\" with the smallest true group you can. You can widen it later." },
                            { label: "Some already fit well", next: "Good. Look at what those share, such as the topic, the tone or the length, and make that your recipe." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Editing alone does not grow an audience. People follow a channel when they know what to expect from it.",
        "Decide who the videos are for, a specific person with a specific interest or problem, and what they promise every time.",
        "Start narrow, because broad is forgettable, and widen later. You can change the promise as you see what works."
    ],
    quiz: [
        {
            question: "A viewer enjoyed one of your videos but never came back. What might be missing?",
            choices: ["A clear promise to expect", "A longer opening intro", "More effects and filters"],
            answer: 0,
            explanation: "Without a promise, there is no reason to expect the next one."
        },
        {
            question: "You make cooking, gaming and travel videos on one channel. What is the likely problem?",
            choices: ["Nobody knows what to expect", "The videos are too short", "The colours are inconsistent"],
            answer: 0,
            explanation: "A channel with no clear audience is hard to follow."
        },
        {
            question: "Which sentence is a clearer promise?",
            choices: ["Quick dinners for people who hate cooking", "Videos about food and life in general", "Whatever I happen to feel like posting"],
            answer: 0,
            explanation: "It says who it is for and what to expect."
        },
        {
            question: "You want to grow beyond your niche later. What is the usual approach?",
            choices: ["Start narrow, then widen later", "Start as broad as you possibly can", "Never change the topic you chose"],
            answer: 0,
            explanation: "Trust first, then a wider reach, is how most channels grow."
        }
    ]
};
