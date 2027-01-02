// Advanced, unit 5, lesson 2 (practice last): a repeatable workflow. Templates, naming, and reusing the parts of an edit you make every time.
export const templatesAndRepeatableWorkflow = {
    slug: "templates-and-repeatable-workflow",
    title: "Templates and a repeatable workflow",
    summary: "Save the parts of an edit you make every time, name things so you can find them, and start each project faster.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Do it once, reuse it",
            blocks: [
                "If you make videos regularly, most of each edit repeats: the same frame size, the same intro, the same caption style, the same lower third, the same colour look, the same export settings. Rebuilding those each time wastes time and makes your videos drift out of step with each other.",
                "A template is a project you save with the repeating parts already set up: the right settings, your tracks named and laid out, placeholders for the intro and captions, your graphics, and your look ready on an adjustment layer. Start each new video from a copy of the template, and you begin with everything in place. Presets work the same way for a single effect, such as a caption style or a colour look.",
                {
                    type: "choice", id: "template-why",
                    question: "You start every video with the same frame size, intro and caption style. What saves the most time?",
                    choices: [
                        "A saved template you copy for each video",
                        "Remembering it each time",
                        "Rebuilding it from scratch"
                    ],
                    answer: 0,
                    feedback: ["", "Remembering is slow and easy to get slightly wrong.", "Rebuilding repeats the same work and invites small differences."],
                    explanation: "A template stores the repeating setup, so each project starts ready."
                },
                "Names and folders matter as much as templates. Use a simple, predictable structure: a folder per project with subfolders for footage, audio, graphics and exports. Name files with a date or a number and a clear label, and name versions in order. When you come back to a project in six months, or hand it to someone else, you should be able to find everything without guessing.",
                {
                    type: "choice", id: "naming",
                    question: "You have files called final, final2 and really_final. What is the problem?",
                    choices: [
                        "You cannot tell which is the latest",
                        "The names are too short",
                        "They take more space"
                    ],
                    answer: 0,
                    feedback: ["", "Length is not the issue. The names do not show an order.", "The file names do not affect the size."],
                    explanation: "Names should show order, such as a version number or a date, so the latest is obvious."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-template", title: "Build a template and use it twice",
                    brief: "Look at the last two videos you made and list what repeats. Build a template that has those parts set up, with a tidy folder structure and a naming rule. Make a short video from it, then another, and note how long each took.",
                    rules: [
                        "List what repeats between your last two videos",
                        "A template with settings, tracks, intro, captions style and look set up",
                        "A folder structure and a naming rule, written down in a line or two",
                        "Two short videos made from the template, with the time each took"
                    ],
                    lookFor: ["Did the second video take noticeably less time than the first?", "Could someone else find every file in your project without asking you?"],
                    push: "Write your workflow as a checklist, from importing to export, and follow it on your next video.",
                    reflect: {
                        question: "What saved the most time?",
                        options: [
                            { label: "The template setup", next: "Starting ready is the biggest gain. Keep improving the template whenever you find yourself changing the same thing twice." },
                            { label: "The folder and naming rule", next: "Finding things quickly adds up. Try naming exports with a date and a version so you never wonder which is the latest." },
                            { label: "Reusing the caption and look presets", next: "Presets keep your videos consistent as well as fast. Try making a preset for each repeating choice, and name them clearly." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Save the parts of an edit you repeat, such as settings, intro, caption style and look, in a template, and start each project from a copy.",
        "Presets do the same for a single effect. Together they save time and keep your videos consistent.",
        "A predictable folder structure and version names mean you can always find the files and the latest version."
    ],
    quiz: [
        {
            question: "You apply the same caption style by hand in every video and sometimes get it slightly wrong. What helps?",
            choices: ["Save it as a preset", "Write it on paper", "Use a different style each time"],
            answer: 0,
            explanation: "A preset applies the exact same style every time."
        },
        {
            question: "A client asks for a change to a video you finished months ago. What makes it easy?",
            choices: ["A tidy folder and version names", "A very large hard drive", "A much faster computer"],
            answer: 0,
            explanation: "You can find the project and its files without guessing."
        },
        {
            question: "Which file name shows order best?",
            choices: ["holiday_v3_2027-01-05", "holiday_final", "holiday_new_really"],
            answer: 0,
            explanation: "A version number and a date show which is the latest."
        },
        {
            question: "You find yourself changing the same setting in every new project. What should you do?",
            choices: ["Put it in your template", "Remember it harder", "Stop changing it"],
            answer: 0,
            explanation: "A template fixes repeating choices once."
        }
    ]
};
