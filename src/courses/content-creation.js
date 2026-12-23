// One course. Each subtopic is one lesson page: `body` is a list of paragraphs,
// `takeaway` is the one-line key idea, and `lesson` (optional) is an interactive page.
export const contentCreation = {
    id: "content-creation",
    title: "Content Creation",
    description: "Learn about editing, uploading, and algorithms",
    subtopics: [
        {
            slug: "video-editing-basics",
            title: "Video editing basics",
            summary: "Cuts, trims, the timeline and layers: how existing footage becomes an edit people enjoy watching.",
            body: [
                "Editing starts with footage you already have. A timeline lays your clips out in order, left to right, and you decide what stays, what goes and what comes next.",
                "The most useful move is the cut: split a clip at the playhead, then delete the piece you don't want. Most edits are a series of small cuts that remove dead air, mistakes and anything that slows the video down.",
                "Deleting in the timeline usually closes the gap for you, which editors call a ripple delete. Your original footage is never changed, so you can always undo."
            ],
            takeaway: "Cut the parts that don't earn their time, and keep the ones people came for.",
            lesson: "/lessons/video-cut.html"
        },
        {
            slug: "storytelling-and-pacing",
            title: "Storytelling and pacing",
            summary: "Where to cut, how long to hold a shot, and how rhythm keeps people watching.",
            body: [
                "Pacing is how fast a video gives the viewer new information. Cut too late and people drift away; cut too early and they can't follow.",
                "A good rule is to change something every few seconds. That can be a new shot, a closer angle, a caption or a sound. It doesn't mean cutting constantly: a shot should last as long as it still has something to show.",
                "Start with the most interesting moment, then explain. Viewers decide within the first few seconds whether to stay."
            ],
            takeaway: "Hold a shot only while it is still giving the viewer something."
        },
        {
            slug: "photo-editing",
            title: "Photo editing",
            summary: "Cropping, exposure and color correction, and why editing in layers keeps your original safe.",
            body: [
                "Most photo fixes come from three controls. Cropping changes what is in the frame. Exposure sets how light or dark the image is. Color correction makes whites look white and skin look natural.",
                "Edit in layers, or with non-destructive tools, so each change sits on top of the original instead of replacing it. You can then switch a change off or adjust it later.",
                "Make small changes. Heavy filters hide detail and are hard to undo."
            ],
            takeaway: "Keep your original safe and edit on top of it."
        },
        {
            slug: "audio-cleanup",
            title: "Audio cleanup",
            summary: "Levels, noise removal and EQ, and why bad audio loses viewers faster than bad video.",
            body: [
                "Viewers forgive rough video much sooner than rough sound. If they can't hear or understand the speaker, they leave.",
                "Three basics cover most problems. Set levels so speech is clear but not distorted (distortion from too much volume is called clipping). Remove steady background noise like a fan or hiss. Use EQ to cut low rumble and bring out the voice.",
                "Always listen on headphones and on a phone speaker, because that is where most people will hear it."
            ],
            takeaway: "Clear, even sound keeps viewers watching."
        },
        {
            slug: "exporting-and-uploading",
            title: "Exporting and uploading",
            summary: "Formats, resolution and bitrate, and how each platform's upload limits change what you export.",
            body: [
                "Exporting turns your timeline into a single video file. Three choices matter: the format (MP4 with H.264 plays almost everywhere), the resolution (1080p is a safe default) and the bitrate, which is how much data each second of video uses and sets both quality and file size.",
                "Each platform has its own limits and recommended settings, such as maximum file size, length and aspect ratio. Vertical 9:16 suits short-form apps; widescreen 16:9 suits most other places.",
                "Export a short section first as a test, so you can check quality before waiting for the whole video."
            ],
            takeaway: "Match your export to where it will be watched."
        },
        {
            slug: "how-feed-algorithms-work",
            title: "How feed algorithms work",
            summary: "What recommendation systems measure, and how that shapes what creators make.",
            body: [
                "A feed algorithm is a recommendation system. It predicts which videos you are likely to watch and shows you those.",
                "It learns from signals such as how long people watch, whether they finish, and whether they like, share, comment or skip. Content that keeps people watching tends to be shown to more people.",
                "This shapes what creators make: strong openings, clear topics and good pacing all help. It can also nudge everyone toward the same kinds of videos, so it's worth thinking about what you actually want to see."
            ],
            takeaway: "Algorithms reward what people respond to, so watch time and clarity matter."
        }
    ]
};
