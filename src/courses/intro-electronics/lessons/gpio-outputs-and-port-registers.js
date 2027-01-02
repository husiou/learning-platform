// Unit 7, step 2 of Intro Electronics: driving outputs, logic thresholds, floating pins, port registers, hardware debouncing and interrupt handlers,
// in the short task-first shape.
export const gpioOutputsAndPortRegisters = {
    unit: 7,
    order: 2,
    slug: "gpio-outputs-and-port-registers",
    format: "task",
    title: "GPIO outputs, thresholds and registers",
    summary: "Drive an LED within a pin's limit, understand logic thresholds and floating pins, set one pin safely, and keep interrupt handlers short.",
    minutes: 13,
    sections: [
        {
            heading: "Driving an output",
            blocks: [
                "An output pin drives a voltage but only a limited current, listed in the datasheet as the pin maximum (say 8 mA) and a bigger limit for the whole chip. For an LED on a 3.3 V pin with a 2 V drop, the series resistor sets the current: I = (3.3 − 2) / R.",
                {
                    type: "trace", id: "led-trace",
                    question: "A pin on a 3.3 V board can source at most 8 mA. The LED drops 2 V. For each resistor, find the current in mA (to one decimal place) and say whether it is within the limit.",
                    columns: ["Resistor (Ω)", "Current (mA)", "Within 8 mA?"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["220", { answer: "5.9" }, { answer: "yes" }],
                        ["100", { answer: "13" }, { answer: "no" }],
                        ["470", { answer: "2.8" }, { answer: "yes" }]
                    ],
                    hint: "1.3 V divided by the resistor.",
                    explanation: "1.3 / 220 = 5.9 mA, 1.3 / 100 = 13 mA, which is too much, and 1.3 / 470 = 2.8 mA."
                }
            ]
        },
        {
            heading: "Thresholds and floating pins",
            blocks: [
                "An input does not read exactly 0 or 1. Below VIL it is a 0, above VIH a 1, and in between is not guaranteed. The driver has limits too: a low output is at most VOL and a high at least VOH. The gaps are the noise margins: high is VOH − VIH, low is VIL − VOL. A pin with nothing connected floats, picking up noise so it flickers. A pull-up or pull-down gives it a default level, and many chips have internal pull-ups you can switch on.",
                {
                    type: "trace", id: "margin-trace",
                    question: "Using VIL = 0.8 V, VIH = 2.0 V, VOL = 0.4 V and VOH = 2.8 V, find each noise margin in volts, to one decimal place.",
                    columns: ["Margin", "Formula", "Volts"],
                    rowLabels: ["high", "low"],
                    rows: [
                        ["High", "VOH - VIH", { answer: "0.8" }],
                        ["Low", "VIL - VOL", { answer: "0.4" }]
                    ],
                    hint: "2.8 − 2.0 and 0.8 − 0.4.",
                    explanation: "The high margin is 0.8 V and the low margin is 0.4 V. The smaller one, 0.4 V, is the most noise the link can take."
                },
                {
                    type: "choice", id: "floating-pin",
                    question: "A button wired from a pin to ground, with no pull-up anywhere, reads randomly 0 and 1 when it is not pressed. Why?",
                    choices: [
                        "Nothing drives the pin, so it floats and picks up noise",
                        "The button is broken, so it sends random signals",
                        "The pin is stuck high by a fault inside the chip"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A button that works when pressed is not the problem here.",
                        "A stuck pin would not read randomly."
                    ],
                    explanation: "An open button leaves the pin undriven. A pull-up (or the internal one) gives it a definite high."
                }
            ]
        },
        {
            heading: "Setting one pin safely",
            blocks: [
                "Pins are controlled in groups, ports, through registers: a direction register (a 1 makes that pin an output), an output register and an input register. Each bit is one pin. To change one pin without disturbing the others, use the bit operations from unit 4.",
                {
                    type: "code",
                    text: "OUT |=  (1 << 3);    // set pin 3 high\nOUT &= ~(1 << 3);    // set pin 3 low\nOUT ^=  (1 << 3);    // flip pin 3"
                },
                {
                    type: "fill", id: "set-one-pin",
                    question: "The output register holds 0b00100001 (pins 5 and 0 are high). You run OUT |= (1 << 3). What does it hold now, in hex? (Two digits, such as 0x1F.)",
                    answers: ["0x29", "29"],
                    hint: "OR with 0b00001000.",
                    explanation: "0b00100001 OR 0b00001000 is 0b00101001, which is 0x29. Only bit 3 changed."
                },
                {
                    type: "choice", id: "overwrite-port",
                    question: "To turn on pin 3 you write OUT = (1 << 3); instead of using OR. What goes wrong?",
                    choices: [
                        "It replaces the whole register and switches every other pin off",
                        "Nothing goes wrong, because the two are the same thing",
                        "Pin 3 will not turn on, because the register is read-only"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Assignment replaces everything, while OR keeps the other bits.",
                        "Pin 3 does turn on. The damage is to the other pins."
                    ],
                    explanation: "A plain assignment replaces the register, so pins 5 and 0 would be switched off. Use |= to set one bit and &= ~ to clear one."
                }
            ]
        },
        {
            heading: "Hardware debounce and short handlers",
            blocks: [
                "Bounce can also be filtered with a resistor and capacitor: the capacitor smooths the chatter into one edge. τ = R × C, and about 2.3τ gets to 90%. Choose τ a little larger than the bounce, and pair it with a Schmitt-trigger input so the slow edge is read once. An interrupt handler stops the main code wherever it is, so keep it short: set a flag and return, and let the main loop do the work. A variable the handler changes must be declared volatile in C, so the compiler reads it from memory every time.",
                {
                    type: "trace", id: "rc-debounce-trace",
                    question: "Find the time constant for each filter, in milliseconds, and the time to reach 90% (2.3 × τ, to one decimal place).",
                    columns: ["R", "C", "tau (ms)", "90% time (ms)"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["10 kΩ", "100 nF", { answer: "1" }, { answer: "2.3" }],
                        ["10 kΩ", "1 µF", { answer: "10" }, { answer: "23" }]
                    ],
                    hint: "τ = R × C, then × 2.3.",
                    explanation: "10 kΩ with 100 nF gives 1 ms and 2.3 ms to 90%, too quick to hide a 5 ms bounce. With 1 µF it is 10 ms and 23 ms, which hides it."
                },
                {
                    type: "choice", id: "isr-short",
                    question: "Why should an interrupt handler be as short as possible?",
                    choices: [
                        "It blocks everything else, so other events can be missed",
                        "Long handlers use up much more of the chip's memory",
                        "The compiler refuses to build handlers that are long"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Length is about time, not memory.",
                        "The compiler accepts them. The trouble is at run time."
                    ],
                    explanation: "A long handler blocks everything else. Set a flag and get out."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-gpio", title: "Design a button-and-LED panel",
                    brief: "Design a small panel with four buttons and four LEDs on one 3.3 V port. Choose each LED resistor so no pin exceeds its current limit, and the total of all four lit stays within the chip's limit. Write the code so that pressing button n toggles LED n, using only bit operations on the port registers (no assignment that disturbs other pins), and keep any interrupt handler to a flag. Test that pressing two buttons at once toggles both.",
                    rules: [
                        "Choose the resistors and check each pin's current and the total against the datasheet",
                        "Use |=, &= ~ and ^= so that no other pin is disturbed",
                        "If you use interrupts, only set a flag inside the handler and declare the variable volatile",
                        "Test two buttons at once and explain the result"
                    ],
                    lookFor: ["Does toggling one LED leave the other three alone?", "Is the total current with all four on inside the chip limit?"],
                    push: "Add an RC filter on one button and compare it with the software debounce on another.",
                    reflect: {
                        question: "What would break this first?",
                        options: [
                            { label: "Exceeding a pin or chip current limit", next: "Add up the currents for the worst case, with every LED on, against both limits in the datasheet." },
                            { label: "Overwriting the port", next: "An assignment instead of OR or AND hits every other pin. Wrap the operations in tiny functions so you can't get it wrong." },
                            { label: "A long interrupt handler", next: "Handlers that do real work block other events. Set a flag and let the main loop act." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "An output pin sources only a limited current, so the LED resistor is I = (supply − drop) / R, checked against the pin and chip limits.",
        "Inputs have thresholds VIL and VIH, and the noise margins are VOH − VIH and VIL − VOL. A floating pin reads randomly, so use a pull-up or pull-down.",
        "Set one pin with OR, clear with AND and the inverse, toggle with XOR, and never assign the whole register. Keep interrupt handlers short, and declare shared variables volatile."
    ],
    quiz: [
        {
            question: "You add a fourth LED and the chip gets unreliable, although each pin is within its limit. What should you check?",
            choices: ["The chip's total current limit", "The value of the pull-up resistors", "The speed of the clock"],
            answer: 0,
            explanation: "There is a limit for the whole chip as well as for each pin."
        },
        {
            question: "You set one LED with OUT = (1 << 3); and all your other LEDs go dark. Why?",
            choices: ["The assignment overwrote the whole register", "Pin 3 is damaged and pulls the rest down", "The other LEDs are all fitted backwards"],
            answer: 0,
            explanation: "Use OUT |= (1 << 3) to change only bit 3."
        },
        {
            question: "Your interrupt handler sets a flag, but the main loop never sees it change. What is missing?",
            choices: ["volatile on the flag", "A bigger stack", "A pull-down"],
            answer: 0,
            explanation: "Without volatile the compiler may keep the old value in a register."
        },
        {
            question: "A hardware debounce filter has R = 10 kΩ and C = 1 µF. How long to reach 90%?",
            choices: ["23 ms", "10 ms", "2.3 ms"],
            answer: 0,
            explanation: "τ = 10 ms, and 2.3τ = 23 ms."
        }
    ]
};
