// "Spot the phishing" lesson: pure logic. The learner flags the parts of an email that look
// suspicious. Flag every real warning sign and nothing that is fine.

export const ITEMS = [
    { id: "sender", label: "From: support@paypa1-help.com", suspicious: true,
        why: "The sender address is a look-alike: \"paypa1\" uses the number 1 instead of the letter l, and the domain is not the real company's." },
    { id: "subject", label: "Subject: URGENT: your account will be closed in 24 hours", suspicious: true,
        why: "Urgency and threats are how scammers stop you from thinking." },
    { id: "greeting", label: "Dear customer,", suspicious: true,
        why: "A real company usually uses your name. A generic greeting suggests a mass message." },
    { id: "link", label: "Link: Verify now (goes to http://account-check.example-login.net)", suspicious: true,
        why: "The link goes to an unrelated website, not the company's own site." },
    { id: "attachment", label: "Attachment: invoice_2291.zip", suspicious: true,
        why: "An unexpected zip file can hide malware." },
    { id: "order", label: "Your order #4471 shipped on Tuesday.", suspicious: false,
        why: "Plain information with no request is not a warning sign by itself." },
    { id: "footer", label: "Footer: You can manage email preferences in your account settings.", suspicious: false,
        why: "A normal footer, and it asks you to do nothing." }
];

export const START = [];

const suspiciousIds = ITEMS.filter((item) => item.suspicious).map((item) => item.id);

export function toggle(flagged, id) {
    return flagged.includes(id) ? flagged.filter((x) => x !== id) : [...flagged, id];
}

export function check(flagged) {
    const messages = [];
    const missed = ITEMS.filter((item) => item.suspicious && !flagged.includes(item.id));
    const wrong = ITEMS.filter((item) => !item.suspicious && flagged.includes(item.id));
    if (missed.length) {
        messages.push(`You missed ${missed.length} warning sign${missed.length === 1 ? "" : "s"}. Look again at the sender address, the subject, the greeting, the link and the attachment.`);
    }
    for (const item of wrong) {
        messages.push(`"${item.label}" is fine. ${item.why}`);
    }
    return { passed: messages.length === 0, messages, missed: missed.map((i) => i.id), wrong: wrong.map((i) => i.id) };
}

// What to do next, used by the coach.
export function nextStep(flagged) {
    const { missed, wrong } = check(flagged);
    if (wrong.length) {
        return { type: "unflag", id: wrong[0] };
    }
    if (missed.length) {
        return { type: "flag", id: missed[0] };
    }
    return { type: "check" };
}

export function itemById(id) {
    return ITEMS.find((item) => item.id === id);
}

export { suspiciousIds };
