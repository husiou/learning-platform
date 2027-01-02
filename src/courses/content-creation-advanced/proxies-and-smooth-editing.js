// Advanced, unit 5, lesson 1 (practice last): proxies and making heavy footage edit smoothly, without losing quality on export.
export const proxiesAndSmoothEditing = {
    slug: "proxies-and-smooth-editing",
    title: "Proxies and smooth editing",
    summary: "Edit heavy footage smoothly with small stand-in copies, and know that the final export still uses the originals.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Edit light, export heavy",
            blocks: [
                "High-resolution footage, especially from modern phones and cameras, can be very heavy for a computer to play back. The timeline stutters, scrubbing lags, and editing becomes a chore. The cause is that your computer has to decode a lot of data for every frame.",
                "A proxy is a small, light copy of a clip that the editor uses in place of the original while you edit. Your computer plays the proxy smoothly, and you make every cut and change as normal. When you export, the editor goes back to the original, full-quality files. So you edit with light files, and the result is still made from the best ones.",
                {
                    type: "choice", id: "proxy-export",
                    question: "You edit with proxies. What does your export use?",
                    choices: [
                        "The original, full-quality clips",
                        "The small proxy copies",
                        "A mix of both"
                    ],
                    answer: 0,
                    feedback: ["", "Exporting from the proxies would lose quality. Editors are designed to switch back to the originals.", "Each clip is used once, and the export uses the originals."],
                    explanation: "Proxies are only for editing. The export is made from the original files."
                },
                "Proxies have a few rules. The proxy and the original must stay linked, so do not rename or move the originals in the middle of a project. Turn the proxies on while editing and switch them off to check the final quality, and before export if your editor asks. Other tricks help too: editing from a fast drive, closing other heavy programs, and keeping projects tidy.",
                {
                    type: "choice", id: "move-originals",
                    question: "You rename the folder holding your original clips in the middle of a project. What is the likely result?",
                    choices: [
                        "The clips show as missing",
                        "The proxies get sharper",
                        "Nothing changes at all"
                    ],
                    answer: 0,
                    feedback: ["", "Proxies do not change in quality when files move.", "The project remembers where files were, so moving them breaks the link."],
                    explanation: "A project points at files by their location, so moving or renaming them breaks the link."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-proxies", title: "Make heavy footage feel light",
                    brief: "Take your heaviest footage, such as a high-resolution or high-frame-rate clip. Try editing it directly, then create proxies and edit with them. Export a short test, and check the export looks as sharp as the original.",
                    rules: [
                        "Start with the heaviest footage you have",
                        "Edit a few cuts directly, and note how smooth or laggy it feels",
                        "Create proxies and edit the same cuts with them",
                        "Export a short test and check that it uses the original quality"
                    ],
                    lookFor: ["Does scrubbing feel clearly smoother with proxies on?", "Does the exported test look as sharp as the original footage?"],
                    push: "Move the originals to another folder on purpose, and see how your editor tells you the clips are missing and how to relink them.",
                    reflect: {
                        question: "What did you notice?",
                        options: [
                            { label: "Proxies made editing much smoother", next: "That is the point. Make proxies a default for any project with heavy footage, and create them as part of importing." },
                            { label: "It made little difference", next: "If your footage is not heavy, proxies may not help. The next thing to check is the drive it is stored on, and what else is running." },
                            { label: "The export looked the same", next: "That is what you want. It shows the export used the originals, so the proxies only helped while you worked." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Heavy footage makes the timeline stutter because the computer has to decode a lot of data for every frame.",
        "A proxy is a light stand-in copy used while you edit. The export goes back to the original, full-quality files.",
        "Keep proxies linked to the originals: do not rename or move them mid-project, and check final quality with proxies off."
    ],
    quiz: [
        {
            question: "Your timeline stutters with 4K clips. What is a good first fix?",
            choices: ["Make proxies and edit with those", "Lower the volume", "Delete the effects"],
            answer: 0,
            explanation: "Light stand-in copies play smoothly, and the export still uses the originals."
        },
        {
            question: "A project opens with red warnings on every clip. What probably happened?",
            choices: ["The originals were moved or renamed", "The proxies were too small", "The export was too large"],
            answer: 0,
            explanation: "A project finds its files by location, so moving them breaks the link."
        },
        {
            question: "You want to judge final sharpness while you edit. What do you do?",
            choices: ["Turn the proxies off and check", "Turn the volume up", "Trust the proxies"],
            answer: 0,
            explanation: "Proxies are lower quality, so check the originals for final quality."
        },
        {
            question: "Editing is smooth now, but the export is slow. Is that a problem?",
            choices: ["No, export uses the heavy originals", "Yes, the proxies failed", "Yes, the project is corrupt"],
            answer: 0,
            explanation: "The export works from the full-quality files, and that takes longer."
        }
    ]
};
