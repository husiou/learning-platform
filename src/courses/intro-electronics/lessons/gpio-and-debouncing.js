// Unit 7, step 1 of Intro Electronics: digital input and output pins, pull-ups, contact bounce and polling versus interrupts.
// Board-neutral worked numbers; the learner's own board, wiring and application are for the unit project.
export const gpioAndDebouncing = {
    unit: 7,
    order: 1,
    slug: "gpio-and-debouncing",
    title: "GPIO, buttons and debouncing",
    summary: "Reading a button and driving an LED from a pin: pull-ups, active-low inputs, contact bounce, and polling versus interrupts.",
    minutes: 60,
    lesson: "/lessons/debounce-lab.html",
    sections: [
        {
            heading: "Reading a button",
            blocks: [
                {
                    type: "choice", id: "pretest-gpio", pretest: true,
                    question: "Before we explain it: a button connects an input pin to ground when pressed. Nothing is connected to the pin when the button is released. What does the pin read when released?",
                    choices: [
                        "Unpredictable: it floats and can read high or low",
                        "Always low, since the pin is tied to ground",
                        "Always high, since the pin is tied to the supply"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "With no connection to ground, nothing pulls it low.",
                        "With no connection to the supply, nothing pulls it high."
                    ],
                    explanation: "A pin connected to nothing picks up noise and can read either value. It needs a resistor to hold it at a known level."
                },
                "A general-purpose input/output (GPIO) pin can be set as an input or an output. An input pin reads high or low by comparing its voltage to a threshold. To read a button reliably, add a pull-up resistor from the pin to the supply. Released, the resistor holds the pin high. Pressed, the button connects it to ground and it reads low. The signal is active-low: pressed is 0.",
                {
                    type: "trace", id: "pullup-trace", finish: { step: 1, of: 1 },
                    question: "A pin has a pull-up to 3.3 V. The button, when pressed, connects the pin straight to ground. Fill in the pin reading and the current that flows through the pull-up (in µA for the 45 kΩ internal one, in mA for the 10 kΩ external one). The first row is done.",
                    columns: ["Button", "Pull-up (Ω)", "Pin reads", "Current through pull-up"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["released", "10000", "1", "0"],
                        ["pressed", "10000", "0", { answer: "0.33 mA" }],
                        ["pressed", "45000", "0", { answer: "73 µA" }]
                    ],
                    hint: "Pressed, the whole 3.3 V is across the resistor. I = V / R.",
                    explanation: "3.3 / 10,000 = 0.33 mA and 3.3 / 45,000 = 73 µA. A bigger pull-up wastes less current while pressed, but it holds the pin less firmly, so it picks up noise more easily and rises more slowly after the button is released."
                },
                {
                    type: "choice", id: "active-low",
                    question: "With a pull-up, the code reads 0 from the pin. What does that mean?",
                    choices: ["The button is pressed", "The button is released", "The pin is broken"],
                    answer: 0,
                    feedback: [
                        "",
                        "Released, the pull-up holds the pin high, which reads 1.",
                        "0 is a valid reading for a pressed button."
                    ],
                    explanation: "Pressing connects the pin to ground, so pressed reads 0."
                }
            ]
        },
        {
            heading: "Contact bounce",
            blocks: [
                "A mechanical button does not make or break contact cleanly. The metal contacts bounce for a few milliseconds, so one press looks like several quick transitions. A microcontroller that counts transitions would see many presses. The figure shows one press sampled every millisecond.",
                { type: "figure", diagram: "button-bounce", caption: "One press produces several falling edges. The signal is only trustworthy once it has stayed constant for a while." },
                {
                    type: "fill", id: "edges",
                    question: "The sampled signal of one real press and release contains 6 falling edges (high to low). If your program counts falling edges, how many presses does it report? (A number.)",
                    answers: ["6"],
                    hint: "It counts every edge it sees.",
                    explanation: "6, though the user pressed once. That is the bug debouncing fixes."
                },
                "The simplest fix is to debounce in software: accept a new state only after the signal has been the same for N samples in a row. N must be longer than the bounce but shorter than a real press.",
                {
                    type: "trace", id: "debounce-trace",
                    question: "The same press is processed with different required stable times, sampled at 1 ms. The button was held for about 40 ms. How many presses does each setting report?",
                    columns: ["Samples that must agree (N)", "Presses counted"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", { answer: "6" }],
                        ["3", { answer: "1" }],
                        ["10", { answer: "1" }],
                        ["45", { answer: "0" }]
                    ],
                    hint: "Too small an N still sees bounces. Too large an N is longer than the press itself.",
                    explanation: "N = 1 is no debounce, so every edge counts. N = 3 to 10 reports exactly one press. N = 45 is longer than the 40 ms hold, so the press is never accepted at all."
                },
                {
                    type: "choice", id: "debounce-pick",
                    question: "The bounce lasts about 7 ms, and fast presses last at least 40 ms. Which debounce time is the best choice?",
                    choices: ["10 to 20 ms", "1 ms", "100 ms"],
                    answer: 0,
                    feedback: [
                        "",
                        "That is shorter than the bounce, so bounces still get through.",
                        "That is longer than a fast press, so quick presses would be missed."
                    ],
                    explanation: "Longer than the bounce with margin, shorter than the shortest real press. 10 to 20 ms fits."
                }
            ]
        },
        {
            heading: "Polling and interrupts",
            blocks: [
                "There are two ways for a program to notice an input. Polling means checking the pin repeatedly in a loop. It is simple, and a regular check also provides the sampling a debounce counter needs, but the program must come around often enough. An interrupt makes the hardware stop the main code and run a handler when the pin changes. It reacts immediately and lets the main code do other work. But an interrupt on a bouncy edge fires for every bounce, so it needs the debounce too, for example by starting a timer on the first edge and checking the pin again later.",
                {
                    type: "fill", id: "poll-period",
                    question: "A button press lasts at least 40 ms. If you poll every 10 ms, what is the most polls that could miss it entirely? (A number. Hint: how many polls fall inside a 40 ms press?)",
                    answers: ["0"],
                    hint: "A 40 ms press covers at least 4 polls spaced 10 ms apart.",
                    explanation: "Polls happen every 10 ms, so a 40 ms press always contains at least 3 and usually 4. It can never be missed. Polling every 100 ms could miss it."
                },
                {
                    type: "choice", id: "poll-vs-int",
                    question: "A program must read a rarely pressed button but spends most of its time in a long calculation. Which approach reacts fastest without the main code checking?",
                    choices: ["An interrupt on the pin's edge", "Polling once a second", "Polling in a tight loop that does nothing else"],
                    answer: 0,
                    feedback: [
                        "",
                        "That reacts up to a second late.",
                        "That reacts quickly but wastes the whole processor on one button."
                    ],
                    explanation: "The hardware interrupts the calculation only when the pin changes."
                }
            ]
        },
        {
            heading: "Driving an output",
            blocks: [
                "An output pin drives a voltage, but only a limited current, listed in the datasheet as the pin's maximum (say 8 mA) and a bigger absolute maximum for the whole chip. For an LED on a 3.3 V pin with a 2 V LED drop, the series resistor sets the current: I = (3.3 - 2) / R.",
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
                    hint: "(3.3 - 2) / R, then compare with 8 mA.",
                    explanation: "1.3 / 220 = 5.9 mA, 1.3 / 100 = 13 mA, which is too much, and 1.3 / 470 = 2.8 mA."
                }
            ]
        },
        {
            heading: "Thresholds and floating pins",
            blocks: [
                "An input pin does not read exactly 0 or 1. It has two thresholds: any voltage below VIL (the highest input still read as low) is a 0, any voltage above VIH (the lowest input still read as high) is a 1, and in between the result is not guaranteed. For a 3.3 V part, typical limits are VIL = 0.8 V and VIH = 2.0 V. The driver also has limits: a low output is at most VOL and a high output is at least VOH, say 0.4 V and 2.8 V. The gaps between them are the noise margins, which say how much noise a signal can pick up and still be read correctly: the high margin is VOH - VIH, and the low margin is VIL - VOL.",
                {
                    type: "trace", id: "margin-trace",
                    question: "Using VIL = 0.8 V, VIH = 2.0 V, VOL = 0.4 V and VOH = 2.8 V, find each noise margin in volts, to one decimal place.",
                    columns: ["Margin", "Formula", "Volts"],
                    rowLabels: ["high", "low"],
                    rows: [
                        ["High", "VOH - VIH", { answer: "0.8" }],
                        ["Low", "VIL - VOL", { answer: "0.4" }]
                    ],
                    hint: "2.8 - 2.0 for the high margin, and 0.8 - 0.4 for the low margin.",
                    explanation: "The high margin is 0.8 V and the low margin is 0.4 V. The smaller one, 0.4 V, is the most noise the link can take."
                },
                "A pin with nothing connected is said to float, and it is the most common cause of an input that seems to have a mind of its own. A floating pin sits at no particular voltage, so noise from nearby wires, or even your hand, pushes it above and below the thresholds and the reading flickers. A pull-up or pull-down resistor gives the pin a default level. Many microcontrollers have internal pull-ups you can switch on, which saves a part. Some inputs are Schmitt triggers, which have two thresholds close together so that a slow or noisy edge flips the reading once, not many times.",
                {
                    type: "choice", id: "floating-pin",
                    question: "A button wired from a pin to ground, with no pull-up anywhere, reads randomly 0 and 1 when it is not pressed. Why?",
                    choices: [
                        "The open button leaves the pin floating, so it picks up noise",
                        "The button is wired the wrong way round on the board",
                        "The microcontroller is running too slowly to read it in time"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A button has no direction. The problem is what the pin sees while it is open.",
                        "Speed does not matter here. A steady, defined voltage would read fine at any speed."
                    ],
                    explanation: "An open button leaves the pin undriven. A pull-up (or the internal one) gives it a definite high."
                }
            ]
        },
        {
            heading: "Setting one pin without disturbing the others",
            blocks: [
                "Pins are controlled in groups, called ports, through registers. Three are common: a direction register (a 1 makes that pin an output), an output register (what an output drives) and an input register (what the pins read). Each bit is one pin. Setting one pin must not change the others, so you read the register, change only your bit and write it back, using the bit operations from Unit 4. To set bit n, OR with a mask of 1 shifted left n places. To clear it, AND with the inverse of that mask. To toggle it, XOR with the mask.",
                {
                    type: "code",
                    text: "OUT |=  (1 << 3);    // set pin 3 high\nOUT &= ~(1 << 3);    // set pin 3 low\nOUT ^=  (1 << 3);    // flip pin 3"
                },
                {
                    type: "fill", id: "set-one-pin",
                    question: "The output register holds 0b00100001 (pins 5 and 0 are high). You run OUT |= (1 << 3). What does it hold now, in hex? (Two digits, such as 0x1F.)",
                    answers: ["0x29", "29"],
                    hint: "1 << 3 is 0b00001000. OR it into 0b00100001.",
                    explanation: "0b00100001 OR 0b00001000 is 0b00101001, which is 0x29. Only bit 3 changed."
                },
                {
                    type: "choice", id: "overwrite-port",
                    question: "To turn on pin 3 you write OUT = (1 << 3); instead of using OR. What goes wrong?",
                    choices: [
                        "All the other pins on the port go off, as the register is overwritten",
                        "Nothing goes wrong: it does the same job as using OR does",
                        "Pin 3 stays low, because an assignment cannot set one bit"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "OR keeps the other bits. Assignment replaces all eight of them.",
                        "The assignment does set pin 3. The trouble is what it does to the rest."
                    ],
                    explanation: "A plain assignment replaces the whole register, so pins 5 and 0 in the example above would be switched off. Use |= to set one bit and &= ~ to clear one."
                }
            ]
        },
        {
            heading: "Debouncing in hardware, and interrupt handlers",
            blocks: [
                "Bounce can also be filtered with a resistor and capacitor between the button and the pin. The capacitor cannot change voltage instantly, so the few-millisecond chatter is smoothed into one edge. The time constant is tau = R x C, and the voltage takes about 2.3 tau to travel 90% of the way. Choose tau a little larger than the bounce, but not so large that the button feels slow. Pair the filter with a Schmitt-trigger input, so the slowly moving voltage is read once.",
                {
                    type: "trace", id: "rc-debounce-trace",
                    question: "Find the time constant for each filter, in milliseconds, and the time to reach 90% (2.3 x tau, to one decimal place).",
                    columns: ["R", "C", "tau (ms)", "90% time (ms)"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["10 kΩ", "100 nF", { answer: "1" }, { answer: "2.3" }],
                        ["10 kΩ", "1 µF", { answer: "10" }, { answer: "23" }]
                    ],
                    hint: "tau = R x C: 10,000 x 100e-9 is 0.001 s. Multiply tau by 2.3 for the 90% time.",
                    explanation: "10 kΩ with 100 nF gives 1 ms and 2.3 ms to 90%, too quick to hide a 5 ms bounce. With 1 µF it is 10 ms and 23 ms, which hides the bounce, and a delay of a few tens of milliseconds is not noticeable for a button."
                },
                "In an interrupt handler, the main code stops wherever it is, so the handler must be short and must not wait. The usual pattern is to do the least possible: set a flag or note the time, and return. The main loop sees the flag and does the real work. A variable that a handler changes and the main code reads must be declared volatile in C, which tells the compiler it can change at any time and must be read from memory every time, not kept in a register.",
                {
                    type: "choice", id: "isr-short",
                    question: "Why should an interrupt handler be as short as possible?",
                    choices: [
                        "The main code is stopped while it runs, and other interrupts may be missed",
                        "The compiler rejects handlers that are over ten lines long",
                        "Handlers use more power the longer they run for"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "There is no such limit. It is a design rule, not a compiler rule.",
                        "Power is not the reason. The problem is what else cannot run meanwhile."
                    ],
                    explanation: "A long handler blocks everything else, so a second button press or a timer tick can be missed. Set a flag and get out."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Floating inputs",
                    text: "An input with nothing connected reads randomly. Use a pull-up or pull-down."
                },
                {
                    type: "note", title: "Counting raw edges",
                    text: "Without debouncing, one press can be counted several times."
                },
                {
                    type: "note", title: "Debouncing for too long",
                    text: "A window longer than a quick press makes the button feel dead."
                },
                {
                    type: "note", title: "Exceeding the pin's current limit",
                    text: "Check the datasheet and use a series resistor. The chip's total current limit matters as well as each pin's."
                }
            ]
        }
    ],
    recap: [
        "A GPIO input needs a defined level: a pull-up makes it read high when released and low (0) when pressed, so the button is active-low.",
        "Mechanical contacts bounce for a few milliseconds. Debounce by accepting a change only after N equal samples: longer than the bounce, shorter than a press.",
        "Polling is simple and gives regular samples. Interrupts react at once but also need debouncing.",
        "Output pins have a current limit. A series resistor sets an LED current: I = (supply - LED drop) / R.",
        "Inputs have thresholds (VIL and VIH) and noise margins (VOH - VIH and VIL - VOL). A floating pin picks up noise, so give every input a pull-up or pull-down.",
        "Change one pin with |= mask to set, &= ~mask to clear and ^= mask to toggle. Assigning the whole register switches the other pins off.",
        "An RC filter debounces in hardware (tau = R x C). Keep interrupt handlers short, set a flag, and mark shared variables volatile."
    ],
    quiz: [
        {
            question: "What does a pull-up resistor do?",
            choices: ["Holds the pin high when nothing pulls it low", "Pulls the pin to ground", "Limits the LED current"],
            answer: 0,
            explanation: "It gives the pin a defined high level."
        },
        {
            question: "With a pull-up, what does a pressed button read?",
            choices: ["0", "1", "It floats"],
            answer: 0,
            explanation: "It connects the pin to ground."
        },
        {
            question: "How much current flows through a 10 kΩ pull-up when 3.3 V is across it?",
            choices: ["0.33 mA", "3.3 mA", "33 µA"],
            answer: 0,
            explanation: "3.3 / 10,000."
        },
        {
            question: "Why does one press look like several?",
            choices: ["The contacts bounce", "The CPU is too fast", "The pull-up is too big"],
            answer: 0,
            explanation: "The metal contacts make and break briefly."
        },
        {
            question: "The example press has 6 falling edges. How many presses does a debounce of N = 10 report?",
            choices: ["1", "6", "0"],
            answer: 0,
            explanation: "Only the settled state counts."
        },
        {
            question: "What happens with N = 45 for a 40 ms press?",
            choices: ["The press is missed", "It counts one press", "It counts six"],
            answer: 0,
            explanation: "The signal never stays stable for 45 samples."
        },
        {
            question: "A 220 Ω resistor and a 2 V LED on a 3.3 V pin give what current?",
            choices: ["About 5.9 mA", "About 15 mA", "About 1.3 mA"],
            answer: 0,
            explanation: "1.3 / 220 = 5.9 mA."
        },
        {
            question: "A 100 Ω resistor in that circuit gives 13 mA. The pin limit is 8 mA. What is wrong?",
            choices: ["It exceeds the pin's limit", "Nothing, it is fine", "The LED is reversed"],
            answer: 0,
            explanation: "13 mA is more than 8 mA."
        },
        {
            question: "What is the advantage of an interrupt over polling?",
            choices: ["It reacts at once without the main code checking", "It needs no debouncing", "It uses more current"],
            answer: 0,
            explanation: "The hardware calls the handler on the edge."
        }
    ]
};
