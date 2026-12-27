// Basics, unit 6, lesson 4 (practice last): photo editing safely. The interactive exposure lab is the task; cropping and exposure by idea, not arithmetic.
export const photoEditing = {
    slug: "photo-editing",
    title: "Photo editing",
    summary: "Crop without losing quality, fix exposure and colour, and edit so the original stays safe, then fix a real photo.",
    minutes: 11,
    format: "task",
    lesson: "/lessons/photo-exposure.html",
    sections: [
        {
            heading: "Keep the original safe",
            blocks: [
                "Most photo fixes come from three controls: cropping, exposure and colour. Edit non-destructively: keep the original file untouched, and make each change as a separate layer or adjustment you can switch off or change later. Then a mistake costs nothing. Make small changes, because a heavy filter hides detail and is hard to undo.",
                "Cropping changes what is in the frame, and it also throws away pixels. Crop for the shape the photo will be shown in, and check that what remains has enough detail for that use. A small crop of a small photo shown big goes soft.",
                {
                    type: "choice", id: "crop-cost",
                    question: "You crop a photo tightly. What else besides the framing changes?",
                    choices: [
                        "The photo gets brighter",
                        "The file is renamed",
                        "You throw away pixels, so there is less detail"
                    ],
                    answer: 2,
                    feedback: [
                        "Cropping does not change brightness.",
                        "The name does not change.",
                        ""
                    ],
                    explanation: "A tight crop keeps fewer pixels, which can leave it too soft for its use."
                },
                "Exposure is how much light the photo holds. A small move, up to about one stop, is usually safe. Brightening a very dark photo by a lot brings up noise and flattens the colour, because the information was never recorded. It is easier to rescue a photo that is a bit dark than one that is far too dark or blown out.",
                {
                    type: "choice", id: "big-brighten",
                    question: "A photo is very dark. What does brightening it a lot usually cause?",
                    choices: [
                        "A sharper picture",
                        "Noise and flat colour",
                        "A smaller file"
                    ],
                    answer: 1,
                    feedback: [
                        "Brightening does not add detail that was never recorded.",
                        "",
                        "The file size does not shrink."
                    ],
                    explanation: "The detail was never captured, so lifting it exposes noise."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-photo", title: "Fix the exposure",
                    goal: "This photo came out dark and flat. Fix the exposure and contrast so you can see detail everywhere, without blowing out the sky or turning the shadows solid black.",
                    page: "/lessons/photo-exposure.html"
                },
                {
                    type: "make", id: "make-edit-photo", title: "Edit a photo you took",
                    brief: "Take a photo of your own that is not quite right. Crop it for the shape you will post, fix the exposure and colour with small changes, and keep the original untouched so you can compare.",
                    rules: [
                        "Your own photo, kept as an untouched original",
                        "Edits as separate adjustments or layers, not saved over the original",
                        "Small changes only",
                        "Crop it for the shape you will post it in"
                    ],
                    lookFor: ["Is your original file untouched?", "Could you switch off any edit and get back to where you started?"],
                    push: "Compare your edit with the original after a day, and decide if you would undo anything.",
                    reflect: {
                        question: "What helped the photo most?",
                        options: [
                            { label: "Cropping", next: "Framing is powerful. Check you kept enough detail for where it will be shown." },
                            { label: "Exposure", next: "Small moves are safest. Check the brightest and darkest parts still have detail." },
                            { label: "Colour", next: "A neutral colour often matters more than a bold one. Check skin looks natural." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Edit non-destructively, in small steps, and keep the original untouched.",
        "Cropping throws away pixels, so crop for the shape you will show it in.",
        "Small exposure moves are safe. Big brightening brings noise."
    ],
    quiz: [
        {
            question: "What does non-destructive editing mean?",
            choices: ["You edit a copy of the copy", "The original stays untouched and every change can be undone", "Edits are permanent"],
            answer: 1,
            explanation: "Then a mistake costs nothing."
        },
        {
            question: "Why does cropping matter beyond framing?",
            choices: ["It throws away pixels", "It brightens the photo", "It adds colour"],
            answer: 0,
            explanation: "Fewer pixels means less detail."
        },
        {
            question: "What is safest for exposure?",
            choices: ["Brightening a very dark photo a lot", "Skipping exposure", "Small changes"],
            answer: 2,
            explanation: "Big changes bring up noise and flatten the colour."
        }
    ]
};
