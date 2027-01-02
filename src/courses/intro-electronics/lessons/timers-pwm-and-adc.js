// Unit 7, step 3 of Intro Electronics: timers, PWM and the ADC, in the short task-first shape.
// Timer limits and interrupts, servo PWM and ADC error, aliasing and noise are in the next lesson.
export const timersPwmAndAdc = {
    unit: 7,
    order: 3,
    slug: "timers-pwm-and-adc",
    format: "task",
    title: "Timers, PWM and ADC",
    summary: "Count clock ticks with a timer, fake in-between voltages with PWM, and turn a voltage into a number with an ADC.",
    minutes: 13,
    lesson: "/lessons/pwm-lab.html",
    sections: [
        {
            heading: "A timer counts ticks",
            blocks: [
                "A hardware timer counts clock ticks on its own. The prescaler divides the clock so it counts more slowly: with a 16 MHz clock and a prescaler of 64 the timer ticks at 250,000 Hz, once every 4 µs. If the counter runs from 0 up to a top value and wraps, one period is top + 1 ticks. With top = 249 that is 250 × 4 µs = 1 ms, so it wraps 1000 times a second.",
                {
                    type: "trace", id: "timer-trace", finish: { step: 1, of: 1 },
                    question: "A 16 MHz clock with a prescaler of 64. For each top value, find the period in ms and the wrap frequency in Hz. The first row is done.",
                    columns: ["Top value", "Counts per period", "Period (ms)", "Frequency (Hz)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["249", "250", "1", "1000"],
                        ["124", { answer: "125" }, { answer: "0.5" }, { answer: "2000" }],
                        ["999", { answer: "1000" }, { answer: "4" }, { answer: "250" }]
                    ],
                    hint: "Counts are top + 1, and each tick is 4 µs.",
                    explanation: "125 counts × 4 µs = 0.5 ms (2000 Hz). 1000 counts × 4 µs = 4 ms (250 Hz)."
                },
                {
                    type: "fill", id: "prescale",
                    question: "A 16 MHz clock is divided by a prescaler of 8. How many kilohertz does the timer tick at? (A number.)",
                    answers: ["2000"],
                    hint: "16,000 kHz divided by 8.",
                    explanation: "2,000,000 Hz = 2000 kHz, one tick every 0.5 µs."
                }
            ]
        },
        {
            heading: "PWM: dimming with a fast switch",
            blocks: [
                "A pin is only high or low, but pulse-width modulation (PWM) makes it act as if it had in-between values. The pin switches on and off fast, and the fraction of each period it spends high is the duty cycle. A timer makes it easy: the pin is high while the counter is below a compare value. A slow load, such as an LED seen by the eye or a motor, sees the average voltage: the duty cycle times the supply.",
                { type: "figure", diagram: "pwm-duty", caption: "The same period, three duty cycles. A longer high time gives a higher average." },
                {
                    type: "trace", id: "pwm-trace",
                    question: "The timer has top = 249 (250 counts per period) and a 3.3 V pin. Find the duty cycle and the average voltage.",
                    columns: ["Compare value", "Duty cycle (%)", "Average (V)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["25", { answer: "10" }, { answer: "0.33" }],
                        ["125", { answer: "50" }, { answer: "1.65" }],
                        ["200", { answer: "80" }, { answer: "2.64" }]
                    ],
                    hint: "Duty is compare / 250. Average is duty × 3.3 V.",
                    explanation: "25 / 250 = 10%, so 0.33 V. 200 / 250 = 80%, so 2.64 V."
                },
                {
                    type: "fill", id: "compare-for-30",
                    question: "What compare value gives a 30% duty cycle with top = 249? (A number.)",
                    answers: ["75"],
                    hint: "0.30 × 250.",
                    explanation: "0.30 × 250 = 75."
                },
                {
                    type: "choice", id: "pwm-freq",
                    question: "Why is PWM for an LED run at 1 kHz and not at 5 Hz?",
                    choices: [
                        "The eye cannot follow 1000 flashes a second, so it sees the average",
                        "A 5 Hz signal cannot be made by a timer",
                        "An LED uses less current at 1 kHz than at 5 Hz"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A timer can make slow signals easily. The problem is what the eye sees.",
                        "The average current is set by the duty cycle, not the frequency."
                    ],
                    explanation: "At 5 Hz you would see each flash. At 1 kHz the eye sees the average."
                }
            ]
        },
        {
            heading: "ADC: voltage to number",
            blocks: [
                "An analog-to-digital converter (ADC) turns a voltage into an integer. An N-bit ADC splits 0 to Vref into 2^N steps. One step, the least significant bit (LSB), is Vref / 2^N, and the code is the input divided by that step, rounded down. With a 3.3 V reference, 10 bits gives 1024 steps of 3.22 mV, and 12 bits gives 4096 steps of 0.806 mV.",
                {
                    type: "trace", id: "adc-trace",
                    question: "A 3.3 V reference. Find the code (a whole number) each ADC reports for each input.",
                    columns: ["Input (V)", "Bits", "Code"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["1", "10", { answer: "310" }],
                        ["2.5", "10", { answer: "775" }],
                        ["1", "12", { answer: "1241" }],
                        ["3.3", "10", { answer: "1023" }]
                    ],
                    hint: "Input / 3.3 × 2^bits, rounded down, and never above 2^bits − 1.",
                    explanation: "1 / 3.3 × 1024 = 310.3, so 310. At 12 bits, 1241.2 gives 1241. A full-scale 3.3 V gives 1024 in theory, but the top code is 1023."
                },
                {
                    type: "fill", id: "lsb-10",
                    question: "What is one step of a 10-bit ADC with a 3.3 V reference, in millivolts, to two decimal places? (A number.)",
                    answers: ["3.22"],
                    hint: "3.3 V / 1024.",
                    explanation: "3.3 / 1024 = 0.003223 V, which is 3.22 mV."
                },
                {
                    type: "fill", id: "code-to-volts",
                    question: "A 10-bit ADC (3.3 V reference) reports code 310. What voltage does that represent, in volts, to three decimal places? (A number.)",
                    answers: ["0.999"],
                    hint: "310 × 0.003223.",
                    explanation: "310 × 0.003223 = 0.999 V. The true input was 1.0 V, so the error is within one step."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "task", id: "task-pwm-lab", title: "PWM lab",
                    goal: "Change the compare value and period in the PWM lab and watch the duty cycle, the average voltage and the brightness.",
                    page: "/lessons/pwm-lab.html"
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-timer", title: "Fade an LED with a pot",
                    brief: "Read a potentiometer with an ADC and use the reading to set the duty cycle of a PWM output that drives an LED, so turning the knob fades the LED. Choose the timer settings for a PWM frequency above 500 Hz, and work out by hand the duty cycle you expect for three knob positions before you try them. Print the ADC code and the compare value, and check that the LED's brightness follows.",
                    rules: [
                        "Choose the prescaler and top for a PWM frequency above 500 Hz, and show the arithmetic",
                        "Map the ADC code to the compare value, with the range of each stated",
                        "Predict the duty cycle for three knob positions, then measure and compare",
                        "Say what the smallest brightness change is, in terms of steps"
                    ],
                    lookFor: ["Does the LED fade smoothly, without flicker?", "Do the printed numbers match your predictions?"],
                    push: "Use a 12-bit ADC and an 8-bit PWM, and decide how to scale the codes.",
                    reflect: {
                        question: "What limits the smoothness of your fade?",
                        options: [
                            { label: "PWM resolution", next: "Resolution is top + 1 steps. Few steps means visible jumps at low brightness, where the eye is most sensitive." },
                            { label: "ADC noise", next: "Noise makes the last bits jump. Averaging several readings steadies it at the cost of speed." },
                            { label: "The LED's response", next: "Eyes see brightness on a curve, not a line. A correction table can make the fade look even." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A timer counts ticks from a clock divided by a prescaler. A period lasts top + 1 ticks.",
        "PWM switches a pin fast, and the duty cycle sets the average voltage a slow load sees: duty × supply.",
        "An N-bit ADC has 2^N steps of Vref / 2^N. The code is the input over the step, rounded down, and the top code is 2^N − 1."
    ],
    quiz: [
        {
            question: "You want a 1 ms period from a 16 MHz clock with a prescaler of 64. What top do you set?",
            choices: ["249", "250", "1000"],
            answer: 0,
            explanation: "Each tick is 4 µs, so 250 counts are needed, and top is one less."
        },
        {
            question: "Your PWM pin is at 40% duty on a 3.3 V supply. A slow motor sees what voltage?",
            choices: ["About 1.32 V", "3.3 V", "0.4 V"],
            answer: 0,
            explanation: "0.4 × 3.3 = 1.32 V on average."
        },
        {
            question: "Your 10-bit ADC reads 3.3 V as 1023 and not 1024. Why?",
            choices: ["The top code is 2^N − 1", "The ADC is faulty", "The reference is too low"],
            answer: 0,
            explanation: "Codes run from 0 to 1023, which is 1024 values."
        },
        {
            question: "You move from a 10-bit to a 12-bit ADC. How does the step size change?",
            choices: ["It becomes a quarter", "It halves", "It doubles"],
            answer: 0,
            explanation: "Two extra bits give four times as many steps."
        }
    ]
};
