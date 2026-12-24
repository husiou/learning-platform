// "Fix the audio levels" lesson: pure logic. Levels are 0 to 100.
// The mix starts with a quiet voice, loud music and a background hum.

export const START = { voice: 30, music: 80, hum: 45, noiseRemoval: false };

export const VOICE_MIN = 60;
export const VOICE_MAX = 85; // above this the voice distorts (clipping)
export const MUSIC_GAP = 20; // music must sit at least this far below the voice
export const MUSIC_MIN = 10; // but still be audible
export const HUM_MAX = 10;

// Noise removal turns the hum down to a tenth of its level.
export function effectiveHum(mix) {
    return mix.noiseRemoval ? Math.round(mix.hum / 10) : mix.hum;
}

export function check(mix) {
    const messages = [];
    if (mix.voice < VOICE_MIN) {
        messages.push(`The voice is too quiet. Viewers need to hear it clearly, so bring it up to at least ${VOICE_MIN}.`);
    } else if (mix.voice > VOICE_MAX) {
        messages.push(`The voice is clipping (distorting) above ${VOICE_MAX}. Bring it down a little.`);
    }
    if (mix.music > mix.voice - MUSIC_GAP) {
        messages.push(`The music is fighting the voice. Keep it at least ${MUSIC_GAP} points below the voice.`);
    } else if (mix.music < MUSIC_MIN) {
        messages.push(`The music has almost vanished. Keep it audible, at ${MUSIC_MIN} or more.`);
    }
    if (effectiveHum(mix) > HUM_MAX) {
        messages.push("There is still a background hum. Turn on noise removal, or lower the hum.");
    }
    return { passed: messages.length === 0, messages };
}

// What to do next, used by the coach:
//   { type: "set", control, value, name } | { type: "toggle", control, value, name } | { type: "check" }
export function nextStep(mix) {
    if (mix.voice < VOICE_MIN || mix.voice > VOICE_MAX) {
        return { type: "set", control: "voice", value: 72, name: "the voice" };
    }
    if (mix.music > mix.voice - MUSIC_GAP || mix.music < MUSIC_MIN) {
        return { type: "set", control: "music", value: Math.max(MUSIC_MIN + 5, mix.voice - 40), name: "the music" };
    }
    if (effectiveHum(mix) > HUM_MAX) {
        return { type: "toggle", control: "noiseRemoval", value: true, name: "the hum" };
    }
    return { type: "check" };
}
