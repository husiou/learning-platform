// Unit 7, step 2 of Intro Electronics: timers, PWM and the analog-to-digital converter. Board-neutral worked numbers;
// the learner's own timer, PWM demo and sensor reading are for the unit project.
export const timersPwmAndAdc = {
    unit: 7,
    order: 2,
    slug: "timers-pwm-and-adc",
    title: "Timers, PWM and ADC",
    summary: "Counting clock ticks to measure time, switching an output fast to dim it, and turning a voltage into a number.",
    minutes: 65,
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
                        "Only the clock frequency, by swapping the crystal itself",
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
                        "The duty cycle changes whenever the frequency is changed at all"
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
                        "It stays the same",
                        "It becomes about 1.3 °C per code: four times coarser than before"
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
            heading: "Timer limits and interrupts",
            blocks: [
                "A timer has a fixed width. A 16-bit counter can only count 65,536 ticks before it wraps, so the longest period you can time is 65,536 ticks times the tick length. With the 16 MHz clock and the largest prescaler, 1024, a tick is 64 µs and the longest period is about 4.19 seconds. To time something longer, you count several wraps in software.",
                "Rather than make the processor watch the counter, you let the timer raise an interrupt when it wraps (an overflow) or when it reaches a chosen value (a compare match). The processor stops what it was doing, runs a short handler, and returns. That is how a program keeps exact time while doing other work. To get one interrupt per second from a 16 MHz clock with a 16-bit timer, a prescaler of 256 gives 62,500 ticks per second, so counting up to 62,500 takes exactly one second.",
                {
                    type: "fill", id: "longest-period",
                    question: "A 16-bit timer runs from a 16 MHz clock with a prescaler of 1024. What is the longest period it can time before wrapping, in seconds? (To two decimal places.)",
                    answers: ["4.19"],
                    hint: "Tick = 1024 / 16,000,000 s. Multiply by 65,536 ticks.",
                    explanation: "65,536 x 1024 / 16,000,000 = 4.194 s, so 4.19 s to two decimals. That is the most you can time without counting wraps in software."
                },
                {
                    type: "fill", id: "one-second-top",
                    question: "With a prescaler of 256 on a 16 MHz clock, the timer ticks 62,500 times a second. Counting from 0, what top value makes the timer wrap once per second? (A whole number.)",
                    answers: ["62499"],
                    hint: "A period lasts top + 1 ticks, and you want 62,500 ticks.",
                    explanation: "The period is top + 1 ticks, so top = 62,500 - 1 = 62,499. Forgetting the plus one is a classic off-by-one error that gives a timer slightly too fast."
                },
                {
                    type: "choice", id: "why-interrupt",
                    question: "Why use a timer interrupt instead of a loop that keeps checking the counter?",
                    choices: [
                        "The processor can do other work and still be called at exactly the right moment",
                        "The timer cannot be read by a program, so an interrupt is the only way",
                        "Interrupts make the timer count faster than a loop would allow"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A program can read a timer register. The point of an interrupt is not wasting time doing so.",
                        "The timer counts at the same rate either way. An interrupt only changes who watches it."
                    ],
                    explanation: "Polling occupies the processor. An interrupt lets it work on something else and be called exactly when needed."
                }
            ]
        },
        {
            heading: "PWM in practice",
            blocks: [
                "Two numbers define PWM: how often it repeats and how finely the duty cycle can be set. The resolution is the number of distinct duty steps, which is top + 1: an 8-bit timer (top = 255) has 256 steps. The frequency is the tick rate divided by those steps. With a 16 MHz clock, a prescaler of 64 and top = 255 the PWM runs at 16,000,000 / 64 / 256 = 976.6 Hz. Fast enough that an LED does not visibly flicker, but within hearing range, which is why some motors whine.",
                "Servo motors use PWM as a signal rather than as power. A hobby servo expects a pulse every 20 ms (50 Hz) and reads its width as the position: 1 ms is one end, 1.5 ms is the centre, and 2 ms is the other end. With a prescaler of 8 on 16 MHz, a tick is 0.5 µs, so top = 39,999 gives the 20 ms period, and a compare value of 3,000 gives a 1.5 ms pulse.",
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
                    hint: "Compare = pulse width / 0.5 µs. Duty = compare / 40,000, as a percentage.",
                    explanation: "1.0 ms is 2000 ticks (5%) and 2.0 ms is 4000 ticks (10%). The whole sweep of a servo uses only 5% to 10% of the duty cycle, so a timer with finer resolution gives smoother positioning."
                },
                {
                    type: "choice", id: "pwm-frequency",
                    question: "A PWM at 30 Hz dims an LED, and a slow wave of the hand across it shows flicker. What is the best fix?",
                    choices: [
                        "Raise the PWM frequency to several hundred hertz or more, keeping the duty cycle",
                        "Raise the duty cycle to 100%, since a brighter LED flickers less",
                        "Use a smaller resistor so that the LED draws more current"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "At 100% there is no dimming at all. The flicker comes from the repetition rate, not the duty cycle.",
                        "More current changes the brightness but does not change how often the light switches."
                    ],
                    explanation: "The eye sees flicker when the pulses repeat slowly. The average brightness depends on the duty cycle and the flicker on the frequency, so raise the frequency without changing the duty."
                }
            ]
        },
        {
            heading: "ADC in practice: error, aliasing and noise",
            blocks: [
                "An ADC rounds, so it always has a quantisation error of up to half an LSB: with 10 bits and 3.3 V, the LSB is 3.22 mV, so the error is within about 1.6 mV. A code of 775 means the input was between 775 and 776 steps, so the voltage it reports is a little below the middle of that interval. Real converters also add noise, so the last bit or two are not trustworthy.",
                "Sampling in time has its own trap. A signal must be sampled at more than twice its highest frequency, the Nyquist rate. If not, it shows up as a false lower frequency, an alias: a 900 Hz tone sampled at 1000 Hz appears as 1000 - 900 = 100 Hz, and nothing in the samples can tell the two apart. The fix is an analogue low-pass filter before the ADC.",
                {
                    type: "fill", id: "adc-code-2v5",
                    question: "A 10-bit ADC has a 3.3 V reference. What code does it give for an input of 2.5 V? Round down. (A whole number.)",
                    answers: ["775"],
                    hint: "Code = 2.5 / 3.3 x 1024, rounded down.",
                    explanation: "2.5 / 3.3 x 1024 = 775.76, and the code is rounded down to 775. Converting back gives 775 x 3.223 mV = 2.4975 V, a quarter of an LSB or so below the true value."
                },
                {
                    type: "fill", id: "alias-freq",
                    question: "A 900 Hz tone is sampled at 1000 Hz. At what frequency does it appear in the samples, in hertz? (A whole number.)",
                    answers: ["100"],
                    hint: "The alias is the distance from the tone to the nearest multiple of the sample rate.",
                    explanation: "1000 - 900 = 100 Hz. The sample rate of 1000 Hz can only represent frequencies up to 500 Hz, so the 900 Hz tone folds down to 100 Hz."
                },
                {
                    type: "choice", id: "adc-noise",
                    question: "The last two bits of your ADC readings jump around. How can you get a steadier value from a signal that is not moving?",
                    choices: [
                        "Take many readings and average them, which averages the random noise down",
                        "Use a larger resistor in the circuit, which removes the noise",
                        "Read once and wait, since the converter needs time to settle"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A bigger resistor usually adds noise. It does not remove it.",
                        "Waiting does not average anything. The noise changes from reading to reading."
                    ],
                    explanation: "Random noise averages out: sixteen readings cut it by a factor of four (the square root of 16). The cost is speed, since the readings take time."
                },
                {
                    type: "fill", id: "divider-12v",
                    question: "A 12 V battery is measured through a divider of 10 kΩ on top and 3.3 kΩ on the bottom, into a pin that tolerates 3.3 V. What voltage reaches the pin, in volts? (To two decimal places.)",
                    answers: ["2.98"],
                    hint: "Vout = 12 x 3.3 / (10 + 3.3).",
                    explanation: "12 x 3.3 / 13.3 = 2.977 V, safely below 3.3 V. The program multiplies the reading by 13.3 / 3.3 to recover the battery voltage. A voltage above the pin's limit can damage it."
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
        "More bits means finer steps (10 mV per degree: 0.32 °C per code at 10 bits, 0.08 °C at 12) but not less noise.",
        "A timer is limited by its width: 16 bits at 16 MHz with prescaler 1024 times at most 4.19 s. Interrupts let the processor do other work and still be called on time. A period of N ticks needs top = N - 1.",
        "PWM has a frequency (tick rate / steps) and a resolution (top + 1 steps). A servo reads the pulse width, 1 to 2 ms every 20 ms, so it uses only 5% to 10% duty.",
        "ADC error is up to half an LSB. Sample above twice the signal frequency or it aliases (900 Hz at 1000 Hz appears as 100 Hz), average readings to cut noise, and divide down any input above the reference."
    ],
    quiz: [
        {
            question: "What does a prescaler do?",
            choices: ["Divides the clock so the timer counts more slowly", "Raises the clock frequency so the timer counts faster", "Sets the duty cycle"],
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
