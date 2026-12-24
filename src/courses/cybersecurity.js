export const cybersecurity = {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Learn about online safety and encryption",
    subtopics: [
        {
            slug: "passwords-and-two-factor-login",
            title: "Passwords and two-factor login",
            summary: "What makes a password hard to crack, and why a second step stops most account takeovers.",
            body: [
                "A strong password is long and unique. Length matters most: a few random words strung together is harder to crack than a short word with a letter swapped for a symbol.",
                "Never reuse a password. When one site is breached, attackers try that password on other sites. A password manager can create and remember a different one for every account.",
                "Two-factor login adds a second step, such as a code from an app or a security key. Even if someone learns your password, they still can't get in."
            ],
            takeaway: "Long, unique passwords plus a second step stop most account takeovers."
        },
        {
            slug: "spotting-phishing",
            title: "Spotting phishing",
            summary: "The signs of a scam message: urgency, odd links and look-alike addresses.",
            body: [
                "Phishing is a message that pretends to be someone you trust, to get you to click a link or hand over information.",
                "Warning signs include urgency (\"act now or lose your account\"), unexpected attachments, a link whose address doesn't match the real site, and a sender address that looks almost right.",
                "If you're unsure, don't click. Go to the website yourself, or contact the company another way."
            ],
            takeaway: "Pause on any message that pushes you to act fast."
        },
        {
            slug: "encryption",
            title: "Encryption",
            summary: "How data is scrambled so only the right person can read it, and what the lock in your browser means.",
            body: [
                "Encryption scrambles data using a secret key so that only someone with the right key can read it. Without the key it looks like random noise.",
                "The lock in your browser means the connection to the website is encrypted (HTTPS), so others on the network can't read what you send. It doesn't prove the site itself is trustworthy.",
                "Messaging apps with end-to-end encryption keep messages readable only by you and the person you send them to."
            ],
            takeaway: "Encryption protects data on its way, but it doesn't tell you the other side is honest."
        },
        {
            slug: "updates-and-safe-browsing",
            title: "Updates and safe browsing",
            summary: "Why patches matter and how to avoid risky downloads.",
            body: [
                "Updates fix security holes that attackers may already know about. Turning on automatic updates is one of the easiest ways to stay safe.",
                "Download apps from official stores or the maker's own website. Free copies of paid software and unknown \"players\" are a common way for malware to spread.",
                "Be careful with browser extensions and with pop-ups that ask you to install something."
            ],
            takeaway: "Keep things updated and get software only from sources you trust."
        }
    ]
};
