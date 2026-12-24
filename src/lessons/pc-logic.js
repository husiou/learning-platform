// "Build a PC" lesson: pure logic. Pick one part per slot; the build has to be compatible,
// powerful enough for video editing and games, powered safely, and under budget.

export const BUDGET = 750;
export const SPARE = 1.3; // a power supply should have about 30% spare
export const BASE_WATTS = 50; // motherboard, drives, fans

export const SLOTS = ["cpu", "board", "ram", "storage", "gpu", "psu"];

export const SLOT_NAMES = {
    cpu: "Processor (CPU)",
    board: "Motherboard",
    ram: "Memory (RAM)",
    storage: "Storage",
    gpu: "Graphics card",
    psu: "Power supply"
};

export const PARTS = {
    cpu: [
        { id: "cpuA", name: "6-core CPU, socket A", price: 110, watts: 65, socket: "A" },
        { id: "cpuB", name: "8-core CPU, socket B", price: 200, watts: 65, socket: "B" }
    ],
    board: [
        { id: "boardA", name: "Socket A motherboard, takes DDR4", price: 90, socket: "A", ram: "DDR4" },
        { id: "boardB", name: "Socket B motherboard, takes DDR5", price: 140, socket: "B", ram: "DDR5" }
    ],
    ram: [
        { id: "ram8d4", name: "8 GB DDR4", price: 22, gb: 8, type: "DDR4" },
        { id: "ram16d4", name: "16 GB DDR4", price: 40, gb: 16, type: "DDR4" },
        { id: "ram16d5", name: "16 GB DDR5", price: 60, gb: 16, type: "DDR5" }
    ],
    storage: [
        { id: "hdd", name: "500 GB hard drive (HDD)", price: 30, ssd: false },
        { id: "ssd500", name: "500 GB SSD", price: 45, ssd: true },
        { id: "ssd1t", name: "1 TB SSD", price: 75, ssd: true }
    ],
    gpu: [
        { id: "none", name: "No graphics card (built-in graphics)", price: 0, watts: 0, card: false },
        { id: "mid", name: "Mid-range graphics card", price: 250, watts: 200, card: true },
        { id: "high", name: "High-end graphics card", price: 380, watts: 320, card: true }
    ],
    psu: [
        { id: "psu450", name: "450 W power supply", price: 50, capacity: 450 },
        { id: "psu650", name: "650 W power supply", price: 75, capacity: 650 },
        { id: "psu850", name: "850 W power supply", price: 110, capacity: 850 }
    ]
};

// A messy first build: the CPU and board do not match, and several parts are too weak.
export const START = { cpu: "cpuB", board: "boardA", ram: "ram8d4", storage: "hdd", gpu: "none", psu: "psu450" };

// A build that passes every rule. The coach steers toward it.
export const CANONICAL = { cpu: "cpuA", board: "boardA", ram: "ram16d4", storage: "ssd500", gpu: "mid", psu: "psu450" };

export function part(slot, id) {
    return PARTS[slot].find((p) => p.id === id);
}

export function totalPrice(build) {
    return SLOTS.reduce((sum, slot) => sum + part(slot, build[slot]).price, 0);
}

export function draw(build) {
    return BASE_WATTS + part("cpu", build.cpu).watts + part("gpu", build.gpu).watts;
}

export function neededWatts(build) {
    return Math.ceil(draw(build) * SPARE);
}

// The rules, in the order the coach fixes them. Each says which slots it involves.
export const RULES = [
    {
        id: "socket", slots: ["cpu", "board"],
        ok: (b) => part("cpu", b.cpu).socket === part("board", b.board).socket,
        message: () => "The CPU and the motherboard use different sockets, so the CPU will not fit. They have to match."
    },
    {
        id: "ramtype", slots: ["board", "ram"],
        ok: (b) => part("board", b.board).ram === part("ram", b.ram).type,
        message: () => "The memory type does not fit the motherboard. DDR4 and DDR5 are different shapes and do not swap."
    },
    {
        id: "ramsize", slots: ["ram"],
        ok: (b) => part("ram", b.ram).gb >= 16,
        message: () => "8 GB of RAM is too little for editing video. Go for 16 GB."
    },
    {
        id: "storage", slots: ["storage"],
        ok: (b) => part("storage", b.storage).ssd,
        message: () => "A hard drive is too slow for editing video. Use an SSD."
    },
    {
        id: "gpu", slots: ["gpu"],
        ok: (b) => part("gpu", b.gpu).card,
        message: () => "Video editing and games lean on the graphics card. Built-in graphics is too weak for this build."
    },
    {
        id: "psu", slots: ["psu", "gpu", "cpu"],
        ok: (b) => part("psu", b.psu).capacity >= neededWatts(b),
        message: (b) => `The power supply is too small. This build can draw about ${draw(b)} W and a power supply needs about 30% spare, so ${neededWatts(b)} W or more.`
    },
    {
        id: "budget", slots: SLOTS,
        ok: (b) => totalPrice(b) <= BUDGET,
        message: (b) => `This build costs $${totalPrice(b)}, which is over the $${BUDGET} budget.`
    }
];

export function check(build) {
    const failed = RULES.filter((rule) => !rule.ok(build));
    return {
        passed: failed.length === 0,
        failed: failed.map((rule) => rule.id),
        messages: failed.map((rule) => rule.message(build))
    };
}

// What to do next, used by the coach: fix the first failing rule with one change.
export function nextStep(build) {
    const failed = RULES.find((rule) => !rule.ok(build));
    if (!failed) {
        return { type: "check" };
    }
    if (failed.id === "psu") {
        const needed = neededWatts(build);
        const smallest = PARTS.psu.find((p) => p.capacity >= needed);
        if (smallest) {
            return { type: "set", slot: "psu", id: smallest.id, rule: "psu" };
        }
    }
    let slots = failed.slots.filter((slot) => build[slot] !== CANONICAL[slot]);
    if (failed.id === "budget") {
        // Save the most money first.
        const saving = (slot) => part(slot, build[slot]).price - part(slot, CANONICAL[slot]).price;
        slots = slots.sort((a, b) => saving(b) - saving(a));
    }
    const slot = slots[0];
    return { type: "set", slot, id: CANONICAL[slot], rule: failed.id };
}
