// Unit 7, step 2 of Intro Electronics: timers, PWM and the analog-to-digital converter. Board-neutral worked numbers;
// the learner's own timer, PWM demo and sensor reading are for the unit project.
export const timersPwmAndAdc = {
    unit: 7,
    order: 2,
    slug: "timers-pwm-and-adc",
    title: "Timers, PWM and ADC",
    summary: "Counting clock ticks to measure time, switching an output fast to dim it, and turning a voltage into a number.",
    minutes: 50,
    lesson: "/lessons/pwm-lab.html",
    sections: [
        {
            heading: "A timer counts ticks",
            blocks: [
                {
                    type: "choice", id: "pretest-timer", pretest: true,
                    question: "Before we explain it: a microcontroller runs from a 16 MHz clock. A timer counts clock ticks and wraps back to zero after counting to its top value. If you want a period of exactly 1 ms, which do you think you can change?",
                    choices: [
                        "How fast the timer counts, and how high it counts before wrapping",
                        "Only the clock frequency",
                        "Nothing: a timer's period is fixed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The clock is usually fixed. The timer has its own divider and top value to let you choose.",
                        "A timer is configurable. That is what makes it useful."
                    ],
                    explanation: "A prescaler divides the clock to slow the counting, and the top value sets how many counts make a period."
                },
                "A hardware timer counts clock ticks on its own, without the program doing anything. The prescaler divides the clock so it counts more slowly: with a 16 MHz clock and a prescaler of 64, the timer ticks at 16,000,000 / 64 = 250,000 Hz, once every 4 µs. If the counter runs from 0 up to a top value and then wraps, one period lasts (top + 1) ticks. With top = 249 that is 250 ticks x 4 µs = 1 ms, so the timer wraps 1000 times a second.",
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
                    hint: "Counts = top + 1. Each count is 4 µs, so the period in ms is counts x 0.004.",
                    explanation: "125 counts x 4 µs = 0.5 ms (2000 Hz). 1000 counts x 4 µs = 4 ms (250 Hz)."
                },
                {
                    type: "fill", id: "prescale",
                    question: "A 16 MHz clock is divided by a prescaler of 8. How many kilohertz does the timer tick at? (A number.)",
                    answers: ["2000"],
                    hint: "16,000,000 / 8 = 2,000,000 Hz.",
                    explanation: "2,000,000 Hz = 2000 kHz, one tick every 0.5 µs."
                }
            ]
        },
        {
            heading: "PWM: dimming with a fast switch",
            blocks: [
                "A microcontroller pin is only high or low, but pulse-width modulation (PWM) can make it act as if it had in-between values. The pin is switched on and off fast, and the fraction of each period it spends high is the duty cycle. A timer makes this easy: the pin is high while the counter is below a compare value. A load that responds slowly, such as an LED seen by the eye or a motor, sees the average voltage, which is the duty cycle times the supply.",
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
                    hint: "Duty = compare / 250. Average = duty x 3.3 V.",
                    explanation: "25 / 250 = 10%, so 0.33 V. 200 / 250 = 80%, so 2.64 V."
                },
                {
                    type: "fill", id: "compare-for-30",
                    question: "What compare value gives a 30% duty cycle with top = 249? (A number.)",
                    answers: ["75"],
                    hint: "0.30 x 250.",
                    explanation: "0.30 x 250 = 75."
                },
                {
                    type: "choice", id: "pwm-freq",
                    question: "Why is PWM for an LED run at 1 kHz and not at 5 Hz?",
                    choices: [
                        "At 5 Hz the eye sees flicker; at 1 kHz it blends into steady brightness",
                        "At 5 Hz the LED would burn out",
                        "The duty cycle changes with frequency"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The LED current is the same in each on pulse at any frequency.",
                        "Duty cycle is the high fraction of each period, whatever the frequency."
                    ],
                    explanation: "The eye cannot follow 1000 flashes a second, so it sees the average."
                }
            ]
        },
        {
            heading: "ADC: voltage to number",
            blocks: [
                "An analog-to-digital converter (ADC) turns a voltage into an integer. An N-bit ADC splits the range 0 to Vref into 2^N steps. One step, the least significant bit (LSB), is Vref / 2^N, and the code is the input divided by that step, rounded down. With a 3.3 V reference and 10 bits there are 1024 steps of 3.22 mV. With 12 bits there are 4096 steps of 0.806 mV.",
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
                    hint: "code = floor(input / 3.3 x 2^bits). The highest code is 2^bits - 1.",
                    explanation: "1 / 3.3 x 1024 = 310.3, so 310. At 12 bits, 1241.2 rounds down to 1241. A full-scale 3.3 V gives 1024 in theory, but the top code is 1023."
                },
                {
                    type: "fill", id: "lsb-10",
                    question: "What is one step of a 10-bit ADC with a 3.3 V reference, in millivolts, to two decimal places? (A number.)",
                    answers: ["3.22"],
                    hint: "3.3 / 1024 x 1000.",
                    explanation: "3.3 / 1024 = 0.003223 V, which is 3.22 mV."
                },
                {
                    type: "choice", id: "bits-resolution",
                    question: "A sensor gives 10 mV per degree. With a 3.3 V reference, how does the temperature step per code change from a 10-bit to a 12-bit ADC?",
                    choices: [
                        "From about 0.32 °C to about 0.08 °C per code: four times finer",
                        "It stays the same, since the supply did not change",
                        "It becomes about 1.3 °C per code"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "More bits means more codes across the same voltage range, so finer steps.",
                        "That would be coarser, not finer."
                    ],
                    explanation: "3.22 mV / 10 mV = 0.32 °C at 10 bits. 0.806 mV / 10 mV = 0.08 °C at 12 bits. Two extra bits gives four times as many codes."
                },
                {
                    type: "fill", id: "code-to-volts",
                    question: "A 10-bit ADC (3.3 V reference) reports code 310. What voltage does that represent, in volts, to three decimal places? (A number.)",
                    answers: ["0.999"],
                    hint: "310 x 3.3 / 1024.",
                    explanation: "310 x 0.003223 = 0.999 V. The true input was 1.0 V, so the quantization error is one step at most."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Off by one in the timer period",
                    text: "A counter that runs 0 to top has top + 1 counts per period, not top."
                },
                {
                    type: "note", title: "Confusing duty cycle with voltage",
                    text: "The pin is still only high or low. The average voltage appears only to a slow load, or after filtering."
                },
                {
                    type: "note", title: "Using the wrong ADC reference",
                    text: "The code is relative to Vref. A different reference changes every conversion."
                },
                {
                    type: "note", title: "Expecting more bits to remove noise",
                    text: "More bits give finer steps, but noise in the signal can be larger than a step."
                }
            ]
        }
    ],
    recap: [
        "A timer counts clock ticks divided by a prescaler. A counter running 0 to top has top + 1 counts per period: 16 MHz, prescaler 64, top 249 gives 1 ms.",
        "PWM switches a pin fast. The duty cycle is compare / (top + 1) and a slow load sees the average, duty x supply.",
        "An N-bit ADC has 2^N steps of Vref / 2^N. The code is the input divided by one step, rounded down, with a top code of 2^N - 1.",
        "More bits means finer steps (10 mV per degree: 0.32 °C per code at 10 bits, 0.08 °C at 12) but not less noise."
    ],
    quiz: [
        {
            question: "What does a prescaler do?",
            choices: ["Divides the clock so the timer counts more slowly", "Raises the clock frequency", "Sets the duty cycle"],
            answer: 0,
            explanation: "It slows the tick rate."
        },
        {
            question: "A 16 MHz clock with prescaler 64 gives what tick rate?",
            choices: ["250 kHz", "1 MHz", "64 kHz"],
            answer: 0,
            explanation: "16,000,000 / 64 = 250,000."
        },
        {
            question: "With that timer and top = 249, what is the period?",
            choices: ["1 ms", "250 µs", "4 ms"],
            answer: 0,
            explanation: "250 counts x 4 µs."
        },
        {
            question: "What duty cycle does compare = 125 give with top = 249?",
            choices: ["50%", "25%", "125%"],
            answer: 0,
            explanation: "125 / 250."
        },
        {
            question: "What is the average of that PWM signal on a 3.3 V pin?",
            choices: ["1.65 V", "3.3 V", "0.5 V"],
            answer: 0,
            explanation: "0.5 x 3.3."
        },
        {
            question: "How many codes does a 10-bit ADC have?",
            choices: ["1024", "10", "100"],
            answer: 0,
            explanation: "2 to the power 10."
        },
        {
            question: "What is the highest code of a 10-bit ADC?",
            choices: ["1023", "1024", "512"],
            answer: 0,
            explanation: "Codes run from 0 to 2^10 - 1."
        },
        {
            question: "What code does a 10-bit ADC (3.3 V reference) give for 1.0 V?",
            choices: ["310", "1000", "100"],
            answer: 0,
            explanation: "1 / 3.3 x 1024 = 310.3, rounded down."
        },
        {
            question: "What is one step of a 12-bit ADC with a 3.3 V reference?",
            choices: ["About 0.81 mV", "About 3.2 mV", "About 8 mV"],
            answer: 0,
            explanation: "3.3 / 4096."
        }
    ]
};
