// "Core lab" lesson: pure logic. The learner finds how many cores a job needs, and sees that a job
// that cannot be split up is helped by a faster clock, not by more cores.
import { taskTime } from "../sim/pc.js";

export const SPEEDS = [1, 1.25, 1.5, 2]; // relative clock speed
export const MAX_CORES = 16;

export const JOBS = [
    { id: "a", tasks: 8, minutes: 2, target: 4, prompt: "Job 1: 8 tasks of 2 minutes each, all able to run at the same time. Find the fewest cores that finish everything in 4 minutes or less." },
    { id: "b", tasks: 12, minutes: 3, target: 6, prompt: "Job 2: 12 tasks of 3 minutes each, all able to run at the same time. Find the fewest cores that finish in 6 minutes or less." },
    { id: "c", tasks: 1, minutes: 10, target: 8, prompt: "Job 3: one task of 10 minutes that cannot be split up. First try adding cores and watch the time. Then get it down to 8 minutes or less another way." }
];

export const START = { goal: 0, cores: 1, speed: 0, touchedCores: false };

export const job = (state) => JOBS[state.goal];
export const isDone = (state) => state.goal >= JOBS.length;

export function totalTime(state) {
    const j = job(state);
    return Math.round((taskTime(j.tasks, j.minutes, state.cores) / SPEEDS[state.speed]) * 100) / 100;
}

export function fewestCores(j) {
    for (let c = 1; c <= MAX_CORES; c++) {
        if (taskTime(j.tasks, j.minutes, c) <= j.target) return c;
    }
    return MAX_CORES;
}

export function stepCores(state, by) {
    return { ...state, cores: Math.min(MAX_CORES, Math.max(1, state.cores + by)), touchedCores: true };
}

export function stepSpeed(state, by) {
    return { ...state, speed: Math.min(SPEEDS.length - 1, Math.max(0, state.speed + by)) };
}

export function met(state) {
    const j = job(state);
    if (totalTime(state) > j.target) return false;
    if (j.id === "c") return state.touchedCores;
    return state.cores === fewestCores(j) && state.speed === 0;
}

export function check(state) {
    if (met(state)) return { passed: true, message: "That is right." };
    const j = job(state);
    const t = totalTime(state);
    if (t > j.target) {
        return { passed: false, message: `Too slow: ${t} minutes, and the target is ${j.target}.` };
    }
    if (j.id === "c") {
        return { passed: false, message: "That works, but first try adding cores to see whether they help this job." };
    }
    if (state.speed !== 0) {
        return { passed: false, message: "Leave the clock speed alone for this one: find the fewest cores." };
    }
    return { passed: false, message: `It meets the target, but you are using more cores than needed. Can you do it with fewer?` };
}

export function advance(state) {
    return { ...START, goal: state.goal + 1 };
}

export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    const j = job(state);
    if (j.id === "c") {
        if (!state.touchedCores) return { type: "cores", by: 1 };
        if (totalTime(state) > j.target) return { type: "speed", by: 1 };
        return { type: "check" };
    }
    if (state.speed !== 0) return { type: "speed", by: -1 };
    const need = fewestCores(j);
    if (state.cores < need) return { type: "cores", by: 1 };
    if (state.cores > need) return { type: "cores", by: -1 };
    return { type: "check" };
}
