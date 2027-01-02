// Advanced, unit 2, lesson 2 (practice last): match cuts, matching on action and on shape, to make a cut feel like one continuous move.
export const matchCutsAndMotion = {
    slug: "match-cuts-and-motion",
    title: "Match cuts and motion",
    summary: "Connect two shots by an action, a shape or a direction, so the cut feels like one movement, and keep screen direction consistent.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Make the cut carry across",
            blocks: [
                "A match cut connects two shots by something they share, so the eye follows across the cut without noticing it. There are three common kinds. A match on action continues a movement across the cut, such as a hand reaching in one shot and closing on the handle in the next. A graphic match joins two shots with a similar shape, colour or position, such as a round wheel and a round clock. A match on idea links two things that rhyme, such as a closed door and a closed mouth.",
                "The most useful for everyday editing is matching on action. Cut in the middle of a movement, and start the next shot in the same movement, at the same speed and in the same direction. The viewer's eye follows the motion and does not notice the change. Cutting when the action has finished, or before it has started, leaves a gap the viewer does see.",
                {
                    type: "choice", id: "match-on-action",
                    question: "A person begins to stand up in a wide shot. Where do you cut to the close-up?",
                    choices: [
                        "While they rise, mid-movement",
                        "After they are standing still",
                        "Before they begin to move"
                    ],
                    answer: 0,
                    feedback: ["", "Once the action is over, there is nothing for the eye to follow across the cut.", "The movement has not started, so there is no action to match."],
                    explanation: "Cutting during the movement lets the eye follow it across the cut."
                },
                "Direction matters too. If a person walks from left to right in one shot, they should walk left to right in the next, or the viewer will think they turned around. This is called screen direction. Keep the camera on the same side of the action when you film, and you will avoid the problem.",
                {
                    type: "choice", id: "screen-direction",
                    question: "A car drives left to right in one shot, and right to left in the next. What does the viewer think?",
                    choices: [
                        "The car turned around",
                        "The car sped up",
                        "The car is a different car"
                    ],
                    answer: 0,
                    feedback: ["", "Direction has no effect on how fast the car seems to go.", "Viewers assume it is the same car, and think it changed direction."],
                    explanation: "A flipped direction reads as a change of direction, and it confuses people."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-match-cut", title: "Three match cuts",
                    brief: "Film a few simple actions from two positions, such as opening a door, picking up a cup, or sitting down. Cut them together with three match cuts: one on action, one graphic match, and one on an idea of your choice.",
                    rules: [
                        "Three match cuts, one of each kind: action, graphic and idea",
                        "For the action match, cut in the middle of the movement",
                        "Keep screen direction the same across the action cuts",
                        "Under 40 seconds in total, with at least one cut you would be proud to show"
                    ],
                    lookFor: ["Does the action cut feel like one smooth movement?", "Can someone tell what links the graphic match and the idea match without being told?"],
                    push: "Make a chain of five shots, each linked to the next by a match, so the whole thing feels like one flowing move.",
                    reflect: {
                        question: "Which match was hardest to make work?",
                        options: [
                            { label: "Matching on action", next: "Film the movement twice from each angle, so you have choices for where to cut. Matching speed is usually the hard part, so watch for the moment a hand or foot starts to move." },
                            { label: "The graphic match", next: "A graphic match needs two shots with a similar shape in the same part of the frame. Try composing the second shot so its shape lands where the first shot's shape was." },
                            { label: "Finding an idea match", next: "Idea matches are the most creative and the least forgiving. Start with an opposite or a rhyme, like a full glass and an empty one, and build from there." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A match cut links two shots by something they share: a movement, a shape, or an idea.",
        "To match on action, cut in the middle of a movement and continue it at the same speed and direction in the next shot.",
        "Keep screen direction consistent, or viewers think the subject has turned around."
    ],
    quiz: [
        {
            question: "You cut between a wide shot and a close-up of the same handshake. Where do you make the cut?",
            choices: ["Midway through the movement", "After the hands part", "Before they reach"],
            answer: 0,
            explanation: "Cutting during the action hides the cut, because the eye follows the movement."
        },
        {
            question: "Two shots of a runner show them going in opposite directions. What is the likely result?",
            choices: ["Viewers think they turned around", "It looks faster", "Viewers do not notice"],
            answer: 0,
            explanation: "A flipped screen direction reads as a change of direction."
        },
        {
            question: "You join a spinning record with a spinning fan. What kind of match is this?",
            choices: ["A graphic match", "A match on action", "A jump cut"],
            answer: 0,
            explanation: "The two shots share a shape and a movement, which makes it a graphic match."
        },
        {
            question: "Which of these helps keep screen direction the same when you film?",
            choices: ["Always moving to the other side", "Staying on one side of the action", "Using a wider lens"],
            answer: 1,
            explanation: "Staying on one side stops the direction from flipping between shots."
        }
    ]
};
