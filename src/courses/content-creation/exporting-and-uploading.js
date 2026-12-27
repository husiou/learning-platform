// Basics, unit 8, lesson 1: containers and codecs, resolution in pixels, and bitrate as file size.
// Recomputed independently in tests/content-creation-unit8-facts.test.js.
// Source to check: YouTube Help, "Recommended upload encoding settings" (MP4, H.264, AAC-LC, 48 kHz stereo, 384 kbps audio,
// about 8 Mbps for 1080p up to 30 fps and 12 Mbps at 48 to 60 fps). Those are recommendations, not limits.
export const exportingAndUploading = {
    slug: "exporting-and-uploading",
    title: "Exporting and uploading",
    summary: "What an export file is made of, how resolution and shape change the pixel count, how bitrate sets file size, and how to export once and upload with confidence.",
    minutes: 28,
    lesson: "/lessons/export-settings.html",
    sections: [
        {
            heading: "What an export is",
            blocks: [
                {
                    type: "choice", id: "pretest-container", pretest: true,
                    question: "Before we explain it: a video file ends in .mp4. What do you think that tells you?",
                    choices: [
                        "Exactly how sharp the video is",
                        "Which app made it",
                        "How the pieces are packed into one file, not how the video is compressed"
                    ],
                    answer: 2,
                    feedback: [
                        "Sharpness depends on the resolution and the bitrate, not the extension.",
                        "Many apps can make an MP4.",
                        ""
                    ],
                    explanation: ".mp4 names the container: the wrapper that holds the video, the audio and the information about them."
                },
                "Exporting, also called rendering, turns your timeline into one video file that plays without your editor. Two separate choices make up the file. The container, such as MP4, is the wrapper that holds the picture, the sound and details like the frame rate. The codec is how each stream is compressed. For video, H.264 is the codec that plays on almost every device, and for audio, AAC is the common one.",
                "A good default is an MP4 container with H.264 video and AAC audio. YouTube's own upload guidance recommends exactly this combination, with AAC-LC stereo audio at 48 kHz. Other containers exist, and some, like ProRes in a MOV, are made for editing: they are huge and many sites will not take them.",
                {
                    type: "choice", id: "default-format",
                    question: "You are exporting a video to upload to a platform and have no special requirements. Which is the safest choice?",
                    choices: [
                        "An uncompressed editing format",
                        "MP4 with H.264 video and AAC audio",
                        "Whichever format is fastest to render"
                    ],
                    answer: 1,
                    feedback: [
                        "Editing formats are very large and many sites reject or re-process them slowly.",
                        "",
                        "Speed is not the same as compatibility."
                    ],
                    explanation: "MP4 with H.264 and AAC is accepted nearly everywhere and is the format YouTube recommends."
                }
            ]
        },
        {
            heading: "Resolution, shape and pixels",
            blocks: [
                "Resolution is the number of pixels across and down. 1920 x 1080 is called 1080p and 1280 x 720 is 720p. The number of pixels in a frame is the width times the height, so 1920 x 1080 is 2,073,600 pixels and 1280 x 720 is 921,600. 1080p has 2.25 times as many pixels as 720p, which is why it looks sharper and needs more data.",
                "Shape is separate from sharpness. A vertical 9:16 video at 1080 x 1920 has exactly the same number of pixels as a horizontal 1920 x 1080 one, since it is the same two numbers multiplied the other way round. 4K (3840 x 2160) has 8,294,400 pixels, four times as many as 1080p.",
                {
                    type: "trace", id: "pixels-trace",
                    question: "Work out the pixels in a frame for each size. The first row is done.",
                    columns: ["Width", "Height", "Pixels"],
                    rowLabels: ["720p", "1080p", "Vertical 1080p", "4K"],
                    rows: [
                        ["1280", "720", "921600"],
                        ["1920", "1080", { answer: "2073600" }],
                        ["1080", "1920", { answer: "2073600" }],
                        ["3840", "2160", { answer: "8294400" }]
                    ],
                    hint: "Pixels = width x height.",
                    explanation: "1920 x 1080 = 2,073,600. 1080 x 1920 is the same product. 3840 x 2160 = 8,294,400."
                },
                {
                    type: "choice", id: "match-the-app",
                    question: "You are posting to a vertical short-video app that shows 9:16 at up to 1080 x 1920. Which export makes the most sense?",
                    choices: [
                        "A 4K 16:9 file",
                        "A 1080 x 1920 vertical file",
                        "A 480p file because it uploads fastest"
                    ],
                    answer: 1,
                    feedback: [
                        "The app will shrink it and the extra data is wasted, and 16:9 will not fill a tall screen.",
                        "",
                        "It will look soft on a phone."
                    ],
                    explanation: "Match the shape and size the app shows. More pixels than it displays only makes the file larger."
                }
            ]
        },
        {
            heading: "Bitrate and file size",
            blocks: [
                {
                    type: "choice", id: "pretest-bitrate", pretest: true,
                    question: "Before we explain it: you double the bitrate of an export and keep everything else the same. What most likely happens to the file size?",
                    choices: [
                        "It roughly doubles",
                        "It stays the same",
                        "It is cut in half"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Bitrate is the amount of data per second, so it sets the size directly.",
                        "More data per second means a bigger file."
                    ],
                    explanation: "File size is bitrate times duration, so doubling the bitrate doubles the size."
                },
                "Bitrate is how much data each second of video uses. It is measured in megabits per second (Mbps), and it sets both quality and file size. Since a byte is 8 bits, the file size in megabytes is the bitrate in Mbps times the length in seconds, divided by 8.",
                "At 8 Mbps, every second adds 8 / 8 = 1 megabyte. So a 30-second video at 8 Mbps is about 30 MB, and a 60-second one is about 60 MB. Audio adds a little: 384 kbps is 0.384 Mbps, about 0.048 MB a second.",
                {
                    type: "trace", id: "size-trace",
                    question: "A video is exported at 8 Mbps. Work out the file size in MB for each length, ignoring audio. The first row is done.",
                    columns: ["Length (s)", "Size (MB)"],
                    rowLabels: ["30 s", "60 s", "120 s", "300 s"],
                    rows: [
                        ["30", "30"],
                        ["60", { answer: "60" }],
                        ["120", { answer: "120" }],
                        ["300", { answer: "300" }]
                    ],
                    hint: "Size (MB) = Mbps x seconds / 8. At 8 Mbps that is one MB per second.",
                    explanation: "8 x 60 / 8 = 60. 8 x 120 / 8 = 120. 8 x 300 / 8 = 300."
                },
                {
                    type: "fill", id: "size-fill",
                    question: "A 60-second video is exported at 12 Mbps. How big is the file in MB, ignoring audio?",
                    answers: ["90", "90 mb", "90mb"],
                    hint: "12 x 60 / 8.",
                    explanation: "12 x 60 = 720 megabits, and 720 / 8 = 90 megabytes."
                },
                "Platforms publish limits, and the arithmetic runs backwards too. If a 30-second video has to stay under 50 MB, the average bitrate can be at most 50 x 8 / 30, which is about 13.3 Mbps. That is the same scenario as the interactive lesson: the file size is what the app checks, and the bitrate is what you control.",
                {
                    type: "fill", id: "max-bitrate-fill",
                    question: "A platform rejects files over 120 MB and your video is 60 seconds long. What is the highest average bitrate in Mbps?",
                    answers: ["16", "16 mbps", "16mbps"],
                    hint: "Bitrate = size x 8 / seconds.",
                    explanation: "120 x 8 = 960 megabits, and 960 / 60 = 16 Mbps."
                }
            ]
        },
        {
            heading: "Recommended settings and testing",
            blocks: [
                "Platforms publish recommendations, and they are worth reading for the one you use. YouTube's help page recommends about 8 Mbps for 1080p video at 24, 25 or 30 frames per second, and about 12 Mbps at 48 to 60 frames per second. These are recommendations to aim for, not hard limits, and they change from time to time, so check the current page.",
                "Keep the frame rate you shot in. Do not export a 25 fps video at 60 fps: it adds file size and no smoothness. Choose the average bitrate for the finished video, not the loudest or most detailed moment.",
                "Before the long final render, export a short stretch with fast motion and fine detail, then watch it on a phone. If it looks blocky or soft there, raise the bitrate. If it looks fine, you are done, and you have not wasted a long export.",
                {
                    type: "choice", id: "test-export",
                    question: "A 10-minute video takes a long time to export. What is the smartest way to check your settings first?",
                    choices: [
                        "Export it at the lowest quality and hope",
                        "Skip checking, since all settings look the same",
                        "Export a short, detailed section and watch it on a phone"
                    ],
                    answer: 2,
                    feedback: [
                        "Low quality tells you nothing about how your chosen settings will look.",
                        "Settings give visibly different results, especially on fast motion.",
                        ""
                    ],
                    explanation: "A short test shows the real result in seconds instead of a full render."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Uploading an editing format instead of MP4. Exporting 4K for an app that shows 1080p. Using a horizontal shape for a vertical app. Changing the frame rate for no reason. Setting the bitrate too low for fast motion. Waiting for a long render before checking a short test."
                }
            ]
        }
    ],
    recap: [
        "An export is a container (such as MP4) holding compressed streams. MP4 with H.264 video and AAC audio is the safe default and what YouTube recommends.",
        "Pixels in a frame = width x height. 1080p is 2,073,600 and 720p is 921,600, a factor of 2.25. Vertical 1080 x 1920 has the same pixels as 1920 x 1080. 4K has four times as many as 1080p.",
        "File size in MB = bitrate in Mbps x seconds / 8. At 8 Mbps that is 1 MB a second, so 60 seconds is 60 MB.",
        "Run it backwards for a limit: maximum bitrate = size limit x 8 / seconds.",
        "YouTube recommends about 8 Mbps for 1080p up to 30 fps and 12 Mbps at 48 to 60 fps. Test a short section on a phone before the full render."
    ],
    quiz: [
        {
            question: "What does the container (such as MP4) do?",
            choices: ["Sets how sharp the picture is", "Removes background noise", "Holds the video, audio and details in one file"],
            answer: 2,
            explanation: "It is the wrapper. The codecs handle compression."
        },
        {
            question: "Which pair is the safe default for uploading?",
            choices: ["A raw editing format", "MP4 with H.264 and AAC", "A zip of the project"],
            answer: 1,
            explanation: "It plays nearly everywhere."
        },
        {
            question: "How many pixels are in a 1920 x 1080 frame?",
            choices: ["2,073,600", "3,000", "1,920,000"],
            answer: 0,
            explanation: "1920 x 1080 = 2,073,600."
        },
        {
            question: "How does a 1080 x 1920 frame compare with a 1920 x 1080 frame in pixels?",
            choices: ["Exactly the same", "Twice as many", "Half as many"],
            answer: 0,
            explanation: "Same product, the factors are swapped."
        },
        {
            question: "About how many times as many pixels does 4K have compared with 1080p?",
            choices: ["2", "16", "4"],
            answer: 2,
            explanation: "8,294,400 / 2,073,600 = 4."
        },
        {
            question: "What is the file size of a 30-second video at 16 Mbps, ignoring audio?",
            choices: ["480 MB", "60 MB", "16 MB"],
            answer: 1,
            explanation: "16 x 30 / 8 = 60."
        },
        {
            question: "What is the size of a 120-second video at 4 Mbps, ignoring audio?",
            choices: ["480 MB", "60 MB", "30 MB"],
            answer: 1,
            explanation: "4 x 120 / 8 = 60."
        },
        {
            question: "A 40-second video must stay under 50 MB. What is the highest average bitrate?",
            choices: ["10 Mbps", "20 Mbps", "50 Mbps"],
            answer: 0,
            explanation: "50 x 8 / 40 = 10."
        },
        {
            question: "Why export a short test first?",
            choices: ["Because the platform requires it", "To make the final file smaller", "To check how it looks before a long render"],
            answer: 2,
            explanation: "It saves time if the settings need changing."
        },
        {
            question: "What is true of YouTube's published bitrates?",
            choices: ["They are exact limits that reject anything else", "They never change", "They are recommendations, not hard limits"],
            answer: 2,
            explanation: "Aim for them and check the current page."
        }
    ]
};
