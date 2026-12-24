// "Export for a short-form app" lesson: pure logic.
// Scenario: a 30 second vertical video going to an app with a 50 MB upload limit.

export const DURATION_SECONDS = 30;
export const MAX_MB = 50;
export const MIN_BITRATE = { "720p": 3, "1080p": 5 }; // Mbps below which it looks blocky

export const START = { format: "mov", aspect: "16:9", resolution: "4k", bitrate: 30 };

export function sizeMB(settings) {
    return Math.round(((settings.bitrate * DURATION_SECONDS) / 8) * 10) / 10;
}

export function check(settings) {
    const messages = [];
    if (settings.format !== "mp4") {
        messages.push("This app takes MP4 (H.264). Other formats are rejected or play on very few devices.");
    }
    if (settings.aspect !== "9:16") {
        messages.push("This is a vertical app, so export 9:16. Other shapes get black bars or are cropped.");
    }
    if (settings.resolution === "480p") {
        messages.push("480p is too low and will look soft. Use 720p or 1080p.");
    } else if (settings.resolution === "4k") {
        messages.push("4K is more than this app shows. It only makes the file bigger, so use 1080p.");
    }
    const size = sizeMB(settings);
    if (size > MAX_MB) {
        messages.push(`The file would be about ${size} MB, over the ${MAX_MB} MB limit. Lower the bitrate.`);
    } else if (MIN_BITRATE[settings.resolution] && settings.bitrate < MIN_BITRATE[settings.resolution]) {
        messages.push(`A bitrate of ${settings.bitrate} Mbps is too low for ${settings.resolution}. The picture will look blocky. Raise it to at least ${MIN_BITRATE[settings.resolution]}.`);
    }
    return { passed: messages.length === 0, messages };
}

// What to do next, used by the coach:
//   { type: "choose", control, value, label } | { type: "set", control: "bitrate", value } | { type: "check" }
export function nextStep(settings) {
    if (settings.format !== "mp4") {
        return { type: "choose", control: "format", value: "mp4", label: "MP4" };
    }
    if (settings.aspect !== "9:16") {
        return { type: "choose", control: "aspect", value: "9:16", label: "9:16" };
    }
    if (settings.resolution !== "720p" && settings.resolution !== "1080p") {
        return { type: "choose", control: "resolution", value: "1080p", label: "1080p" };
    }
    const size = sizeMB(settings);
    if (size > MAX_MB || settings.bitrate < MIN_BITRATE[settings.resolution]) {
        return { type: "set", control: "bitrate", value: 8, tooBig: size > MAX_MB };
    }
    return { type: "check" };
}
