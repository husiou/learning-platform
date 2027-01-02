// Advanced, unit 5, lesson 3 (practice last): getting useful feedback and handling revisions in stages.
export const feedbackAndRevisions = {
    slug: "feedback-and-revisions",
    title: "Feedback and revisions",
    summary: "Show a cut at the right stage, ask questions that get useful answers, and take feedback without losing the video.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Show it early and ask well",
            blocks: [
                "By the end of an edit you cannot see your own video any more. You know what comes next, so a confusing part feels clear to you. Fresh eyes catch what you cannot, and showing your work before it is finished costs far less than finding the problem after you post.",
                "Work in stages, and ask for a different kind of feedback at each one. A rough cut has the shots in order and the story clear, but no polish. Ask: is it clear, and where did you get bored? A fine cut has the timing tightened. Ask: does anything drag or rush? A polished cut has the sound, colour and text done. Ask about details last. Giving someone a polished video to comment on when the story is wrong wastes both your time.",
                {
                    type: "choice", id: "stage-question",
                    question: "You show a rough cut with no music or colour yet. What is the best thing to ask?",
                    choices: [
                        "Was it clear, and where did you get lost?",
                        "Is the colour grade right?",
                        "Is the music loud enough?"
                    ],
                    answer: 0,
                    feedback: ["", "Colour has not been done yet, so there is nothing to judge.", "There is no music yet."],
                    explanation: "A rough cut is for the story. Save the polish questions for later."
                },
                "Ask specific questions, because \"what do you think?\" gets \"it's good\". Ask where they stopped paying attention, what they thought the video was about, or what they remember afterwards. Watch them watch, if you can, and do not explain while they do. The moments they look at their phone tell you more than what they say.",
                "When feedback arrives, look for patterns. If one person dislikes a part, it may be taste. If three people stumble in the same place, it is a problem. Change one thing at a time, save each version under a new name, and keep the old one, so you can go back if a change makes it worse.",
                {
                    type: "choice", id: "feedback-pattern",
                    question: "Three different viewers all say they got lost at the same moment. What does that tell you?",
                    choices: [
                        "That part needs fixing",
                        "Those viewers were not paying attention",
                        "It is only a matter of taste"
                    ],
                    answer: 0,
                    feedback: ["", "When several people stumble in the same place, the cause is usually in the video.", "One opinion may be taste, but the same comment from three people is a pattern."],
                    explanation: "A problem several people hit in the same place is a real one."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-feedback", title: "Two rounds of feedback",
                    brief: "Take a video you are working on. Show the rough cut to two people and ask only about the story. Revise it, then show the fine cut to the same two and ask about pace. Keep every version under its own name.",
                    rules: [
                        "Show the rough cut and ask about the story, not the details",
                        "Write the questions down in advance, and do not explain while they watch",
                        "Make changes one at a time, and save each version under a new name",
                        "Show the fine cut and ask where it drags or rushes"
                    ],
                    lookFor: ["Did two people get stuck in the same place?", "Is the later version better than the first, and could you go back to the first if you needed to?"],
                    push: "Ask each viewer to say in one sentence what the video was about, and compare it with what you meant.",
                    reflect: {
                        question: "What was most useful?",
                        options: [
                            { label: "Watching them watch", next: "Behaviour shows what words do not. Try noting the exact time someone looks away, then look at what is on screen at that moment." },
                            { label: "Their one-sentence summary", next: "If their summary differs from your intent, the video is not saying what you think. Use the gap to decide what to cut or clarify." },
                            { label: "Asking about the right stage", next: "Asking the right question at the right time saves rework. Keep a short list of questions for each stage of an edit." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Show your work in stages, and ask different questions at each: the story for a rough cut, the pace for a fine cut, and the details for a polished one.",
        "Ask specific questions, and watch them watch. The moments they look away tell you more than what they say.",
        "Look for patterns in feedback, change one thing at a time, and save every version under a new name so you can go back."
    ],
    quiz: [
        {
            question: "A friend says your video is \"good\" and nothing else. What do you ask next?",
            choices: ["Where did your attention drop?", "Was it really that good?", "Would you post it yourself?"],
            answer: 0,
            explanation: "A specific question gets a useful answer."
        },
        {
            question: "You changed five things at once, and the video got worse. What makes that easier to fix?",
            choices: ["Having saved the earlier version", "A faster computer", "More feedback"],
            answer: 0,
            explanation: "A saved version lets you go back, and changing one thing at a time shows what mattered."
        },
        {
            question: "One person dislikes your music choice. Two others love it. What do you do?",
            choices: ["Treat it as taste and keep it", "Change it at once", "Ask everyone again"],
            answer: 0,
            explanation: "A single opinion is not a pattern."
        },
        {
            question: "When should you start showing a video to others?",
            choices: ["At the rough cut stage", "Only when it is perfect", "After it has been posted"],
            answer: 0,
            explanation: "Early feedback is cheap to act on, and late feedback costs rework."
        }
    ]
};
