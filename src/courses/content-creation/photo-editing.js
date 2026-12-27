// Basics, unit 6, lesson 4: photo editing (rewritten into the section format). Exposure in stops is standard
// photography: one stop doubles or halves the light. Crop arithmetic is checked in
// tests/content-creation-unit6-facts.test.js. Keeps its interactive lab.
export const photoEditing = {
    slug: "photo-editing",
    title: "Photo editing",
    summary: "Cropping without losing quality, exposure measured in stops, colour fixes, and editing in layers so the original stays safe.",
    minutes: 28,
    sections: [
        {
            heading: "Keep the original safe",
            blocks: [
                {
                    type: "choice", id: "pretest-photo", pretest: true,
                    question: "Before we explain it: you crop and brighten a photo, save over the file, and later want the original framing back. What is the problem?",
                    choices: [
                        "Nothing, because you can always undo after saving",
                        "The photo is now a different file type",
                        "The original pixels are gone, because you saved over them"
                    ],
                    answer: 2,
                    feedback: [
                        "Undo history is usually lost once you close the file.",
                        "The type does not change. The pixels do.",
                        ""
                    ],
                    explanation: "Saving over the original destroys it. Keep the original and save edits as a separate file or as adjustment layers."
                },
                "Most photo fixes come from three controls: cropping, exposure and colour. Edit non-destructively: keep the original file untouched, and make each change as a separate layer or adjustment that you can switch off or change later. Then a mistake costs nothing.",
                "Make small changes. A heavy filter hides detail and is hard to undo, and a photo you keep over-editing slowly gets worse.",
                {
                    type: "choice", id: "non-destructive",
                    question: "What does non-destructive editing mean?",
                    choices: [
                        "Changes are applied only to part of the photo",
                        "Changes sit on top, so the original stays intact",
                        "The editor refuses to save the file"
                    ],
                    answer: 1,
                    feedback: [
                        "That describes a mask or selection, not whether the original is kept.",
                        "",
                        "Saving still works. It is about how the edits are stored."
                    ],
                    explanation: "The original stays safe, and each edit can be changed or removed."
                }
            ]
        },
        {
            heading: "Cropping and pixels",
            blocks: [
                "Cropping changes what is in the frame, and it also throws away pixels. A 4000 x 3000 photo has 12,000,000 pixels. Cropping it to a square keeps 3000 x 3000 = 9,000,000, which is 75 percent. Cropping to a tall 4:5 shape keeps 2400 x 3000 = 7,200,000, which is 60 percent.",
                "Crop for the shape the photo will be shown in, and check that what remains has enough pixels for that use. A 1080 x 1920 vertical video frame needs at least 1080 pixels across and 1920 tall to show the photo at full size without enlarging it.",
                {
                    type: "trace", id: "crop-trace",
                    question: "Starting from a 4000 x 3000 photo (12,000,000 pixels), the tallest crop that fits keeps the full 3000-pixel height. Work out each result. The first row is done.",
                    columns: ["Crop", "Width x height", "Pixels", "Kept (%)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["Original", "4000 x 3000", "12000000", "100"],
                        ["Square (1:1)", "3000 x 3000", { answer: "9000000" }, { answer: "75" }],
                        ["4:5", "2400 x 3000", { answer: "7200000" }, { answer: "60" }]
                    ],
                    hint: "Multiply width by height, then divide by 12,000,000.",
                    explanation: "3000 x 3000 = 9,000,000, which is 75 percent. 2400 x 3000 = 7,200,000, which is 60 percent."
                },
                {
                    type: "fill", id: "crop-width",
                    question: "A 4:5 crop of full height 3000 pixels is how many pixels wide?",
                    answers: ["2400"],
                    hint: "Height x 4 / 5.",
                    explanation: "3000 x 4 / 5 = 2400."
                }
            ]
        },
        {
            heading: "Exposure in stops",
            blocks: [
                "Photographers measure exposure in stops. One stop is a doubling or halving of the light reaching the sensor. Plus one stop doubles the light, plus two stops makes it four times as much, and minus one stop halves it. So the light changes as 2 raised to the number of stops.",
                "Editing sliders are often marked in stops too. A small move, up to about a stop, is usually safe. Brightening a very dark photo by several stops brings up noise and can flatten the colour, because the information was never recorded.",
                {
                    type: "fill", id: "stops-fill",
                    question: "You raise exposure by 3 stops. How many times more light is that?",
                    answers: ["8"],
                    hint: "2 raised to the power 3.",
                    explanation: "2 x 2 x 2 = 8 times as much light."
                },
                {
                    type: "choice", id: "stops-down",
                    question: "You lower exposure by 2 stops. What happens to the light?",
                    choices: [
                        "It drops to a half",
                        "It drops to a quarter",
                        "It drops to an eighth"
                    ],
                    answer: 1,
                    feedback: [
                        "That would be one stop down.",
                        "",
                        "That would be three stops down."
                    ],
                    explanation: "Each stop halves the light, and two halvings make a quarter."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Saving over the original. Cropping until too few pixels remain. Brightening a dark photo by several stops. Over-saturating. Using a heavy filter that hides detail. Forgetting that edited photos in a vertical video may need the app's safe zones."
                }
            ]
        }
    ],
    recap: [
        "Keep the original safe. Edit on top of it with layers or adjustments, and save edits as a separate file.",
        "Cropping discards pixels. A square crop of a 4000 x 3000 photo keeps 75 percent, and a 4:5 crop keeps 60 percent.",
        "Check that a crop still has enough pixels for where the photo will be shown.",
        "One stop of exposure doubles or halves the light: +3 stops is 8 times, and -2 stops is a quarter.",
        "Make small changes, because heavy edits hide detail and are hard to undo."
    ],
    quiz: [
        {
            question: "Why keep the original photo file untouched?",
            choices: ["So you can always return to it", "To make edited files smaller", "Because editors need two copies to open it"],
            answer: 0,
            explanation: "Saving over it destroys the original pixels."
        },
        {
            question: "What does cropping do to the pixel count?",
            choices: ["Adds new pixels", "Leaves it unchanged", "Throws away the pixels outside the crop"],
            answer: 2,
            explanation: "Only the pixels inside the crop remain."
        },
        {
            question: "A 4000 x 3000 photo is cropped to a 3000 x 3000 square. What share of pixels is kept?",
            choices: ["50 percent", "90 percent", "75 percent"],
            answer: 2,
            explanation: "9,000,000 / 12,000,000 = 0.75."
        },
        {
            question: "How wide is a 1:1 crop with full height 3000?",
            choices: ["4000 pixels", "3000 pixels", "1500 pixels"],
            answer: 1,
            explanation: "Square means equal width and height."
        },
        {
            question: "What does one stop of exposure do?",
            choices: ["Doubles or halves the light", "Adds 10 percent more light", "Changes the colour only"],
            answer: 0,
            explanation: "Stops are powers of two."
        },
        {
            question: "How many times more light is +2 stops?",
            choices: ["4", "2", "8"],
            answer: 0,
            explanation: "2 x 2 = 4."
        },
        {
            question: "Why is it risky to brighten a very dark photo by many stops?",
            choices: ["It removes all colour", "It makes the file smaller", "It brings up noise, since the detail was never recorded"],
            answer: 2,
            explanation: "Amplifying dark areas amplifies their noise."
        },
        {
            question: "What does a heavy filter often do?",
            choices: ["Restores lost pixels", "Hides detail and is hard to undo", "Improves every photo"],
            answer: 1,
            explanation: "Subtle edits are easier to adjust."
        },
        {
            question: "What does a layer-based edit let you do?",
            choices: ["Make the photo larger without loss", "Switch a change off or adjust it later", "Skip exporting"],
            answer: 1,
            explanation: "Each change sits on top of the original."
        }
    ],
    lesson: "/lessons/photo-exposure.html"
};
