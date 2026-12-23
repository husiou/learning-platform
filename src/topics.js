// All topic content lives here, so changing a lesson never means touching HTML.
// Loaded as a normal script (not a module) so index.html also works when you
// double-click it; Phase 3 (Vite) switches this to import/export.

const TOPICS = [
    {
        id: "content-creation",
        title: "Content Creation",
        description: "Learn about editing, uploading, and algorithms",
        // DRAFT: written by Claude, waiting for the site owner's review (their expertise).
        subtopics: [
            { title: "Video editing basics", summary: "Cuts, trims, the timeline and layers: how existing footage becomes an edit people enjoy watching.", lesson: "lessons/video-cut.html" },
            { title: "Storytelling and pacing", summary: "Where to cut, how long to hold a shot, and how rhythm keeps people watching." },
            { title: "Photo editing", summary: "Cropping, exposure and color correction, and why editing in layers keeps your original safe." },
            { title: "Audio cleanup", summary: "Levels, noise removal and EQ, and why bad audio loses viewers faster than bad video." },
            { title: "Exporting and uploading", summary: "Formats, resolution and bitrate, and how each platform's upload limits change what you export." },
            { title: "How feed algorithms work", summary: "What recommendation systems measure, and how that shapes what creators make." }
        ]
    },
    {
        id: "hardware",
        title: "Hardware",
        description: "Learn about hardware components and how they work",
        subtopics: [
            { title: "CPUs", summary: "What the processor does, and what cores and clock speed really mean." },
            { title: "GPUs", summary: "Why graphics cards do many small jobs at once, for games, video and AI." },
            { title: "Memory vs. storage", summary: "RAM is short-term and fast; SSDs and hard drives keep your files when the power is off." },
            { title: "Cables and ports", summary: "HDMI, DisplayPort, USB-C and Ethernet: what each carries and when to use it." }
        ]
    },
    {
        id: "cybersecurity",
        title: "Cybersecurity",
        description: "Learn about online safety and encryption",
        subtopics: [
            { title: "Passwords and two-factor login", summary: "What makes a password hard to crack, and why a second step stops most account takeovers." },
            { title: "Spotting phishing", summary: "The signs of a scam message: urgency, odd links and look-alike addresses." },
            { title: "Encryption", summary: "How data is scrambled so only the right person can read it, and what the lock in your browser means." },
            { title: "Updates and safe browsing", summary: "Why patches matter and how to avoid risky downloads." }
        ]
    },
    {
        id: "coding",
        title: "Coding",
        description: "Learn various programming languages, their core structures, and differences",
        subtopics: [
            { title: "What each language is made for", summary: "JavaScript for the web, Python for data and scripting, C for systems, SQL for databases." },
            { title: "Variables and data types", summary: "How programs store numbers, text and true/false values." },
            { title: "Loops and functions", summary: "Repeating work and packaging steps you can reuse." },
            { title: "Real-world applications", summary: "How websites, apps, games and automation scripts are built from these pieces." }
        ]
    }
];
