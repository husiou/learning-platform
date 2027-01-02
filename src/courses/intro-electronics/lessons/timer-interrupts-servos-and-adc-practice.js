// Unit 7, step 4 of Intro Electronics: timer limits and interrupts, servo PWM, and ADC error, aliasing and noise, in the short task-first shape.
export const timerInterruptsServosAndAdcPractice = {
    unit: 7,
    order: 4,
    slug: "timer-interrupts-servos-and-adc-practice",
    format: "task",
    title: "Timer interrupts, servos and ADC in practice",
    summary: "Timing beyond one wrap with interrupts, PWM as a servo signal, and the ADC's real limits: error, aliasing and noise.",
    minutes: 13,
    sections: [
        {
            heading: "Timer limits and interrupts",
            blocks: [
                "A 16-bit counter wraps after 65,536 ticks, so the longest period it can time is 65,536 × the tick length. With a 16 MHz clock and a prescaler of 1024 a tick is 64 µs and the longest period is about 4.19 s. Rather than watch the counter, let the timer raise an interrupt on overflow or compare match, so the program keeps exact time while doing other work. A prescaler of 256 gives 62,500 ticks a second, and because a period is top + 1 ticks, a one-second period needs top = 62,499. Forgetting the plus one makes the timer slightly fast.",
                {
                    type: "fill", id: "longest-period",
                    question: "A 16-bit timer runs from a 16 MHz clock with a prescaler of 1024. What is the longest period it can time before wrapping, in seconds? (To two decimal places.)",
                    answers: ["4.19"],
                    hint: "65,536 × 1024 / 16,000,000.",
                    explanation: "65,536 × 1024 / 16,000,000 = 4.194 s. For longer you count wraps in software."
                },
                {
                    type: "fill", id: "one-second-top",
                    question: "With a prescaler of 256 on a 16 MHz clock, the timer ticks 62,500 times a second. Counting from 0, what top value makes the timer wrap once per second? (A whole number.)",
                    answers: ["62499"],
                    hint: "The period is top + 1 ticks.",
                    explanation: "top = 62,500 − 1 = 62,499. Forgetting the plus one is a classic off-by-one error."
                },
                {
                    type: "choice", id: "why-interrupt",
                    question: "Why use a timer interrupt instead of a loop that keeps checking the counter?",
                    choices: [
                        "The processor can do other work and is called exactly when needed",
                        "The interrupt makes the timer count faster",
                        "Loops cannot read a timer"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The timer counts at the same rate either way.",
                        "A loop can read a timer. It just occupies the processor while it does."
                    ],
                    explanation: "Polling occupies the processor. An interrupt frees it to do other things."
                }
            ]
        },
        {
            heading: "PWM in practice",
            blocks: [
                "Resolution is the number of distinct duty steps, top + 1, and the frequency is the tick rate divided by it: a prescaler of 64 and top = 255 gives 976.6 Hz. Servo motors use PWM as a signal: a pulse every 20 ms (50 Hz) whose width is the position, 1 ms at one end, 1.5 ms at the centre, 2 ms at the other. With a prescaler of 8 a tick is 0.5 µs, so top = 39,999 gives 20 ms and a compare value of 3,000 gives 1.5 ms.",
                {
                    type: "trace", id: "servo-trace",
                    question: "A servo timer uses a 0.5 µs tick and top = 39,999 (a 20 ms period). Find the compare value and the duty cycle for each pulse width.",
                    columns: ["Pulse width", "Compare value (ticks)", "Duty cycle (%)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["1.0 ms", { answer: "2000" }, { answer: "5" }],
                        ["1.5 ms", "3000", "7.5"],
                        ["2.0 ms", { answer: "4000" }, { answer: "10" }]
                    ],
                    hint: "Ticks are the pulse width divided by 0.5 µs.",
                    explanation: "1.0 ms is 2000 ticks (5%) and 2.0 ms is 4000 ticks (10%). The whole sweep uses only 5% to 10% of the duty cycle, so finer resolution gives smoother positioning."
                },
                {
                    type: "choice", id: "pwm-frequency",
                    question: "A PWM at 30 Hz dims an LED, and a slow wave of the hand across it shows flicker. What is the best fix?",
                    choices: [
                        "Raise the PWM frequency and keep the same duty cycle",
                        "Change the duty cycle and keep the same frequency",
                        "Use a brighter LED at the same settings"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The average brightness follows the duty cycle, but the flicker follows the frequency.",
                        "A brighter LED does not stop it flickering."
                    ],
                    explanation: "The eye sees flicker when pulses repeat slowly, so raise the frequency without changing the duty."
                }
            ]
        },
        {
            heading: "ADC error, aliasing and noise",
            blocks: [
                "An ADC rounds, so it has a quantisation error of up to half an LSB: with 10 bits and 3.3 V that is about 1.6 mV. Real converters add noise, so the last bit or two are not trustworthy, and averaging sixteen readings cuts random noise by four (the square root of 16), at the cost of speed. Sampling has a trap too: a signal must be sampled at more than twice its highest frequency (Nyquist), or it appears as a false lower frequency. A 900 Hz tone sampled at 1000 Hz appears as 1000 − 900 = 100 Hz. The fix is an analogue low-pass filter before the ADC.",
                {
                    type: "fill", id: "adc-code-2v5",
                    question: "A 10-bit ADC has a 3.3 V reference. What code does it give for an input of 2.5 V? Round down. (A whole number.)",
                    answers: ["775"],
                    hint: "2.5 / 3.3 × 1024.",
                    explanation: "2.5 / 3.3 × 1024 = 775.76, rounded down to 775. Converting back gives 2.4975 V, a little below the true value."
                },
                {
                    type: "fill", id: "alias-freq",
                    question: "A 900 Hz tone is sampled at 1000 Hz. At what frequency does it appear in the samples, in hertz? (A whole number.)",
                    answers: ["100"],
                    hint: "1000 − 900.",
                    explanation: "1000 − 900 = 100 Hz. A 1000 Hz sample rate can only represent up to 500 Hz, so the 900 Hz tone folds down to 100 Hz."
                },
                {
                    type: "choice", id: "adc-noise",
                    question: "The last two bits of your ADC readings jump around on a steady signal. How can you get a steadier value?",
                    choices: [
                        "Average several readings, which cuts random noise at the cost of speed",
                        "Use a bigger reference voltage to make the bits larger",
                        "Read only once, because the first reading is the most accurate"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A bigger reference makes the steps larger but does not remove noise.",
                        "A single reading carries the full noise, so it is the least accurate."
                    ],
                    explanation: "Random noise averages out: sixteen readings cut it by four."
                },
                {
                    type: "fill", id: "divider-12v",
                    question: "A 12 V battery is measured through a divider of 10 kΩ on top and 3.3 kΩ on the bottom, into a pin that tolerates 3.3 V. What voltage reaches the pin, in volts? (To two decimal places.)",
                    answers: ["2.98"],
                    hint: "12 × 3.3 / 13.3.",
                    explanation: "12 × 3.3 / 13.3 = 2.977 V, safely below 3.3 V. The program multiplies the reading by 13.3 / 3.3 to recover the battery voltage."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-battery", title: "Build a battery monitor with a one-second tick",
                    brief: "Measure a battery (up to 12 V) through a voltage divider into a 3.3 V ADC, and print the battery voltage once a second, timed by a timer interrupt (not a delay loop). Choose the divider so the pin never exceeds 3.3 V even at 14 V, work out the timer prescaler and top for exactly one second, and average sixteen readings to steady the number. Record the noise with and without the averaging.",
                    rules: [
                        "Choose the divider resistors and show that 14 V gives under 3.3 V at the pin",
                        "Work out the prescaler and top for a one-second timer interrupt, remembering top + 1",
                        "Average sixteen ADC readings and convert the code back to the battery voltage",
                        "Compare the spread of readings with and without averaging"
                    ],
                    lookFor: ["Does the printed battery voltage match a multimeter?", "Is the spread visibly smaller with averaging?"],
                    push: "Estimate the error from the ADC step size after scaling back up by the divider ratio.",
                    reflect: {
                        question: "Where did the biggest error come from?",
                        options: [
                            { label: "Resistor tolerance", next: "A 5% resistor gives roughly 5% error in the divider. Calibrate against a meter, or use 1% parts." },
                            { label: "ADC noise", next: "Averaging helps, but a little filter capacitor at the pin helps the noise at its source too." },
                            { label: "The reference voltage", next: "The ADC code is relative to Vref. If the supply moves, so does every reading, so a stable reference matters." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A 16-bit timer wraps after 65,536 ticks, and a timer interrupt keeps exact time while the program does other work. A period is top + 1 ticks.",
        "A servo reads the width of a pulse every 20 ms: 1 to 2 ms across a 5% to 10% duty cycle. Raise the PWM frequency to stop flicker.",
        "The ADC has a quantisation error of half an LSB and noise, which averaging reduces. Sample above twice the highest frequency, or it aliases."
    ],
    quiz: [
        {
            question: "You need a 10 second delay from a 16-bit timer that wraps every 4 seconds. What do you do?",
            choices: ["Count wraps in software", "Use a bigger prescaler only", "Lower the clock"],
            answer: 0,
            explanation: "The largest prescaler still wraps at 4.19 s, so count the wraps."
        },
        {
            question: "A servo sits at the centre on a 50 Hz signal. What is the pulse width?",
            choices: ["1.5 ms", "1 ms", "20 ms"],
            answer: 0,
            explanation: "1 ms and 2 ms are the ends, and 1.5 ms is the centre."
        },
        {
            question: "Your sampled signal shows a 100 Hz tone that the source does not have. What is likely?",
            choices: ["Aliasing from sampling too slowly", "Quantisation error", "A faulty reference"],
            answer: 0,
            explanation: "A 900 Hz tone at a 1000 Hz sample rate folds down to 100 Hz."
        },
        {
            question: "A 14 V battery goes through a divider to a 3.3 V ADC. What must you check?",
            choices: ["The pin never exceeds 3.3 V", "The ADC has 12 bits", "The timer is 16-bit"],
            answer: 0,
            explanation: "A voltage above the pin's limit can damage it."
        }
    ]
};
