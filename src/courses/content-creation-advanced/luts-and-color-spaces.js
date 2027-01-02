// Advanced, unit 4, lesson 2 (practice last): LUTs, log footage and why the colour profile of a camera matters. Concepts only.
export const lutsAndColorSpaces = {
    slug: "luts-and-color-spaces",
    title: "LUTs, log footage and color spaces",
    summary: "What a LUT is, why flat log footage needs one, and how to avoid the wrong profile making your colour look off.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Flat footage and the look-up",
            blocks: [
                "A LUT, short for look-up table, is a saved rule that maps the colours in a picture to new colours. It is how a preset can turn a flat picture into a finished look in one click. Creators download LUTs for film looks, and cameras have ones to make their own footage look right.",
                "Many cameras can record in a log profile. Log footage is deliberately flat, low in contrast and colour, because it holds as much detail as possible in the bright and dark parts. It looks dull straight from the camera, and it is meant to be graded. Normal footage is already shaped to look right on a standard screen. Log gives you more room to work, but it needs more work.",
                {
                    type: "choice", id: "log-flat",
                    question: "Footage from your camera looks grey and washed out. It was recorded in a log profile. What is wrong?",
                    choices: [
                        "Nothing, log is flat until graded",
                        "The camera is broken right now",
                        "The screen is far too bright"
                    ],
                    answer: 0,
                    feedback: ["", "Flat footage is how log is meant to look.", "The screen is not the cause. The footage itself is flat."],
                    explanation: "Log footage is designed to be flat, so it keeps detail for grading."
                },
                "A LUT for log footage converts it to a normal-looking picture, and it has to match the camera's profile. The wrong LUT gives wrong colours, and applying a LUT to footage that is already normal makes it too contrasty and over-saturated. A color space is the range of colours a picture or a screen can show. Most videos for phones and the web use a standard one. Mixing footage from different profiles in one edit causes shots that will not match, so note what each camera recorded in.",
                {
                    type: "choice", id: "wrong-lut",
                    question: "You apply a LUT for log footage to clips that were not recorded in log. What happens?",
                    choices: [
                        "The picture looks harsh and over-saturated",
                        "The picture looks exactly right",
                        "Nothing changes"
                    ],
                    answer: 0,
                    feedback: ["", "A LUT built for flat footage pushes normal footage too far.", "A LUT changes every colour it is applied to."],
                    explanation: "A LUT built to lift flat footage pushes normal footage past what it needs."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-lut", title: "Normal, flat and a LUT",
                    brief: "Film the same scene in your camera's normal mode and, if it has one, a flat or log mode. If not, use a photo's raw file or a free sample clip. Compare them, grade the flat one to match the normal one, then try a LUT on each and see which holds up.",
                    rules: [
                        "Two versions of one scene: normal, and flat or log",
                        "Grade the flat one by hand to look like the normal one",
                        "Try the same LUT on both, and note what differs",
                        "Write down which profile each clip came from"
                    ],
                    lookFor: ["Did the LUT look the same on both clips, or too strong on one?", "Did you lose any detail in the bright or dark parts of either version?"],
                    push: "Apply one look to both clips using a LUT, then fine-tune each clip so they match each other.",
                    reflect: {
                        question: "What did you find?",
                        options: [
                            { label: "Flat footage gave me more room", next: "That is the point of log. The cost is time, so use it on scenes where you will grade carefully and need the extra detail." },
                            { label: "The LUT was too strong", next: "Most LUTs have an intensity control. Lower it until the picture looks natural, and then adjust exposure underneath it." },
                            { label: "Matching the clips was hard", next: "Matching is the real work of colour. Choose one clip as your reference, and adjust the others until their skin and whites sit in the same place." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A LUT maps colours to new colours, so one click can turn a flat picture into a finished look.",
        "Log footage is flat on purpose, to keep detail for grading. It needs converting or grading, and it looks dull without it.",
        "Use a LUT that matches the camera's profile, and note what each camera recorded in, so shots from different cameras can match."
    ],
    quiz: [
        {
            question: "Your log footage looks dull in the timeline. What should you do?",
            choices: ["Apply a LUT or grade it", "Re-film the whole thing", "Export it just as it is"],
            answer: 0,
            explanation: "Log footage is meant to be converted or graded."
        },
        {
            question: "A downloaded LUT makes your footage look harsh. What is a likely reason?",
            choices: ["It was made for another profile", "The LUT file is too small", "The clip is a bit too long"],
            answer: 0,
            explanation: "A LUT has to match the profile the footage was recorded in."
        },
        {
            question: "You mix clips from two cameras that recorded in different profiles. What do you expect?",
            choices: ["Shots that do not match yet", "A perfect match at once", "A much smaller file"],
            answer: 0,
            explanation: "Different profiles give different looks, so convert them to one base."
        },
        {
            question: "Why would someone film in log on purpose?",
            choices: ["To keep more detail for grading later", "To save space", "To make the video look finished"],
            answer: 0,
            explanation: "A flat log picture holds more detail in the lights and darks."
        }
    ]
};
