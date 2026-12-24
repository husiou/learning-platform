// "Fix the exposure" lesson: pure logic. Sliders run from -100 to 100.
// The photo starts dark and flat; the sliders map to CSS filter values.

export const START = { exposure: 0, contrast: 0 };

export const BRIGHTNESS_MIN = 0.9;
export const BRIGHTNESS_MAX = 1.15;
export const CONTRAST_MIN = 0.95;
export const CONTRAST_MAX = 1.25;

// The photo as shot: brightness 0.6 and contrast 0.8 (dark and flat).
export function brightness(edit) {
    return Math.round((0.6 + edit.exposure * 0.006) * 1000) / 1000;
}

export function contrast(edit) {
    return Math.round((0.8 + edit.contrast * 0.006) * 1000) / 1000;
}

export function filterFor(edit) {
    return `brightness(${brightness(edit)}) contrast(${contrast(edit)})`;
}

export function check(edit) {
    const messages = [];
    const b = brightness(edit);
    const c = contrast(edit);
    if (b < BRIGHTNESS_MIN) {
        messages.push("The photo is still too dark. Raise Exposure until the sky and ground both show detail.");
    } else if (b > BRIGHTNESS_MAX) {
        messages.push("The photo is too bright and the sky is losing its detail (blown out). Lower Exposure a little.");
    }
    if (c < CONTRAST_MIN) {
        messages.push("The photo still looks flat. Add Contrast so the light and dark areas separate.");
    } else if (c > CONTRAST_MAX) {
        messages.push("There is too much contrast: the shadows are turning solid black. Lower Contrast a little.");
    }
    return { passed: messages.length === 0, messages };
}

// What to do next, used by the coach.
export function nextStep(edit) {
    const b = brightness(edit);
    const c = contrast(edit);
    if (b < BRIGHTNESS_MIN || b > BRIGHTNESS_MAX) {
        return { type: "set", control: "exposure", value: 67, tooDark: b < BRIGHTNESS_MIN };
    }
    if (c < CONTRAST_MIN || c > CONTRAST_MAX) {
        return { type: "set", control: "contrast", value: 50, tooFlat: c < CONTRAST_MIN };
    }
    return { type: "check" };
}
