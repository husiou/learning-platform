// Basics, unit 1, lesson 2 (make-first): choose a shape, resolution and frame rate for a real purpose. The ideas, not the arithmetic.
export const projectsFormatsAndAspectRatios = {
    slug: "projects-formats-and-aspect-ratios",
    title: "Projects, formats and aspect ratios",
    summary: "Choose the shape, sharpness and smoothness of your video before you start, by making the same idea for two places.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "Make it first",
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
        },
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
                        "9:16, tall",
                        "16:9, wide",
                        "It does not matter"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "On a phone that leaves black bars above and below, and the video looks small.",
                        "It matters: the wrong shape shrinks or crops your picture."
                    ],
                    explanation: "A tall frame fills a phone screen."
                },
                {
                    type: "choice", id: "res-wasted",
                    question: "You export at much higher resolution than the app will show. What do you get?",
                    choices: [
                        "A bigger file with no visible gain",
                        "A noticeably sharper video",
                        "A smaller file"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The app scales it down, so the extra detail is thrown away.",
                        "More detail means more data, not less."
                    ],
                    explanation: "Past what the screen shows, resolution is wasted."
                },
                {
                    type: "choice", id: "fps-match",
                    question: "Your footage is 30 fps. What is the safest project frame rate?",
                    choices: [
                        "30 fps, to match",
                        "A different one, for variety",
                        "Whatever is highest"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A mismatch can make motion stutter.",
                        "Higher is not better if the footage does not have those frames."
                    ],
                    explanation: "Match the project to the footage."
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
            question: "What is an aspect ratio?",
            choices: ["The shape of the frame, width to height", "How sharp the picture is", "How fast the video plays"],
            answer: 0,
            explanation: "16:9 is wide, 9:16 is tall, 1:1 is square."
        },
        {
            question: "Wide footage is placed in a tall project. What usually happens?",
            choices: ["Black bars, or cropped sides", "It fills the frame perfectly", "The footage turns tall"],
            answer: 0,
            explanation: "The shapes differ, so something has to give."
        },
        {
            question: "What does a higher resolution give you?",
            choices: ["More detail and a bigger file", "A smaller file", "A different shape"],
            answer: 0,
            explanation: "It only helps while the screen can show the detail."
        },
        {
            question: "What does frame rate measure?",
            choices: ["Pictures shown each second", "How big the file is", "How wide the frame is"],
            answer: 0,
            explanation: "It is measured in frames per second (fps)."
        }
    ]
};
