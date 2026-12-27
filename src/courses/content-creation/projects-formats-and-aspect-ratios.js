// Basics, unit 1, lesson 2 (practice last): choose a shape, resolution and frame rate for a real purpose. The ideas, not the arithmetic.
export const projectsFormatsAndAspectRatios = {
    slug: "projects-formats-and-aspect-ratios",
    title: "Projects, formats and aspect ratios",
    summary: "Choose the shape, sharpness and smoothness of your video before you start, by making the same idea for two places.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "The three settings",
            blocks: [
                "Aspect ratio is the shape of the frame, width to height. 16:9 is wide and fits computers and TVs. 9:16 is tall and fits phone feeds. 1:1 is square. Choose it for where the video will be watched, because putting wide footage in a tall frame leaves black bars or crops the sides.",
                "Resolution is how much detail the picture holds, such as 1920 x 1080. More detail looks sharper and makes a bigger file. Past what the screen can show, extra detail is wasted, so match it to where the video will be watched.",
                "Frame rate is how many pictures are shown each second, in frames per second (fps). 24 looks filmic, 30 is common on phones, 60 is smooth for fast action. Pick one for the whole project, and keep it matching your footage so it does not stutter.",
                {
                    type: "choice", id: "shape-purpose",
                    question: "You are making a video for a phone feed. Which shape is the natural fit?",
                    choices: [
                        "16:9, wide",
                        "It does not matter",
                        "9:16, tall"
                    ],
                    answer: 2,
                    feedback: [
                        "On a phone that leaves black bars above and below, and the video looks small.",
                        "It matters: the wrong shape shrinks or crops your picture.",
                        ""
                    ],
                    explanation: "A tall frame fills a phone screen."
                },
                {
                    type: "choice", id: "fps-match",
                    question: "Your footage is 30 fps. What is the safest project frame rate?",
                    choices: [
                        "A different one, for variety",
                        "30 fps, to match",
                        "Whatever is highest"
                    ],
                    answer: 1,
                    feedback: [
                        "A mismatch can make motion stutter.",
                        "",
                        "Higher is not better if the footage does not have those frames."
                    ],
                    explanation: "Match the project to the footage."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-two-shapes", title: "One idea, two shapes",
                    brief: "Pick one simple idea, like a 10 second tour of your room. Shoot it twice: once tall for a phone feed, once wide for a computer screen. Edit both however you like, then look at them side by side.",
                    rules: [
                        "One idea, two versions: 9:16 tall and 16:9 wide",
                        "Each between 8 and 15 seconds",
                        "Set the project to the shape before you cut, not after",
                        "Do not simply crop one to make the other"
                    ],
                    lookFor: ["Does each version look composed for its own shape, with no stretched or awkward crop?", "Is anything important cut off or tiny in either version?"],
                    push: "Make a third, square version (1:1) and decide which of the three suits the idea best.",
                    reflect: {
                        question: "What did you have to change the most between the shapes?",
                        options: [
                            { label: "Where I put the subject", next: "Tall frames have little width, so the subject usually sits in the middle and close. Wide frames let you place things off to the side." },
                            { label: "How I filmed it", next: "Shooting in the shape you will post saves you from cropping away your picture later. Try holding the phone the way the video will be watched." },
                            { label: "Almost nothing, the idea worked in both", next: "That is a sign of a strong idea. Try one that only works in one shape and ask why." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Aspect ratio is the shape of the frame. Choose it for where the video will be watched, before you start.",
        "Resolution is detail. More than the screen can show is a bigger file for nothing.",
        "Frame rate is pictures per second. Pick one for the project and match your footage."
    ],
    quiz: [
        {
            question: "Your video will be watched on a TV. Which shape fits best?",
            choices: ["Tall, 9:16", "Wide, 16:9", "It makes no difference"],
            answer: 1,
            explanation: "16:9 is wide, 9:16 is tall, 1:1 is square."
        },
        {
            question: "Your footage is wide and your project is tall. What usually happens?",
            choices: ["Black bars, or cropped sides", "It fills the frame perfectly", "The footage turns tall"],
            answer: 0,
            explanation: "The shapes differ, so something has to give."
        },
        {
            question: "You want a video to look sharper on a big screen. What helps?",
            choices: ["A lower frame rate", "A different shape", "A higher resolution"],
            answer: 2,
            explanation: "It only helps while the screen can show the detail."
        }
    ]
};
