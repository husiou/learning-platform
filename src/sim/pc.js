// Pure helpers for the numbers in the PC basics lessons. Lessons, diagrams and tests share them,
// so a number printed in a lesson is always one the code agrees with.

// Equal tasks that can run at the same time, spread over a number of cores.
export function taskTime(tasks, minutesEach, cores) {
    return Math.ceil(tasks / cores) * minutesEach;
}

// Clock speed in GHz -> how long one cycle takes, in nanoseconds.
export function cycleNs(ghz) {
    return 1 / ghz;
}

// How many pixels a screen shows, and how many a second at a frame rate.
export function pixels(width, height) {
    return width * height;
}

export function pixelsPerSecond(width, height, fps) {
    return pixels(width, height) * fps;
}

// Copying a file: size in gigabytes (1 GB = 1000 MB), speed in megabytes per second.
export function copySeconds(gigabytes, megabytesPerSecond) {
    return (gigabytes * 1000) / megabytesPerSecond;
}

// Sending data over a link rated in gigabits per second (1 byte = 8 bits). Best case: real speeds are lower.
export function transferSeconds(gigabytes, gigabitsPerSecond) {
    return (gigabytes * 8) / gigabitsPerSecond;
}

// Seconds to do a job when a few big workers (CPU cores) or many small ones (GPU cores) share it.
// `perItemMs` is how long one worker takes for one item; items are shared out evenly in rounds.
export function jobMs(items, perItemMs, workers) {
    return Math.ceil(items / workers) * perItemMs;
}
