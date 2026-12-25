// Unit 7, step 3 of Intro Electronics: three common serial interfaces. Worked numbers only; the learner's own board,
// device choice and wiring notes are for the unit project.
export const uartI2cAndSpi = {
    unit: 7,
    order: 3,
    slug: "uart-i2c-and-spi",
    title: "UART, I2C and SPI",
    summary: "How chips talk with few wires: the signals, the cost in time and the wiring trade-offs of each.",
    minutes: 50,
    sections: [
        {
            heading: "Why serial?",
            blocks: [
                {
                    type: "choice", id: "pretest-serial", pretest: true,
                    question: "Before we explain it: you want to send one byte (8 bits) from one chip to another. You could use 8 wires, one per bit, or 1 wire that sends the bits one after another. What do you gain by using one wire?",
                    choices: [
                        "Far fewer wires and pins, at the cost of taking longer per byte",
                        "Faster transfer, because the wires carry more bits",
                        "Nothing at all, because the wire alone is enough"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "One wire sends the bits one at a time, so each byte takes longer, not shorter.",
                        "You save pins, wiring and board space, which matters a lot on small chips."
                    ],
                    explanation: "Serial links trade time for wires. Most sensors and peripherals use serial because pins are scarce."
                },
                "Three serial interfaces cover most small devices. UART is a simple point-to-point link between two devices, with no shared clock. I2C is a two-wire bus where many devices share the lines and are told apart by an address. SPI uses a shared clock plus a select line per device for fast transfers. All three need a common ground.",
                {
                    type: "trace", id: "wires-trace",
                    question: "How many signal wires, not counting ground, does each interface need to talk to one device? How many more does each extra device add?",
                    columns: ["Interface", "Wires for 1 device", "Extra wires per added device"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["UART (TX, RX)", { answer: "2" }, { answer: "2" }],
                        ["I2C (SDA, SCL)", { answer: "2" }, { answer: "0" }],
                        ["SPI (SCLK, MOSI, MISO, CS)", { answer: "4" }, { answer: "1" }]
                    ],
                    hint: "UART pairs are point to point, I2C shares both wires, SPI shares three and adds a select line.",
                    explanation: "UART needs a new pair per link. I2C devices all sit on the same two wires. SPI shares the clock and data lines and adds one chip-select per device."
                }
            ]
        },
        {
            heading: "UART",
            blocks: [
                "A UART sends each byte as a frame. The line idles high. A start bit (low) tells the receiver a byte is coming, then the data bits follow, least significant first, and a stop bit (high) ends the frame. The most common format, 8N1, is eight data bits, no parity and one stop bit: 10 bits for each byte. Both ends must agree on the baud rate (bits per second), because there is no clock wire.",
                { type: "figure", diagram: "uart-frame", caption: "One frame of the letter A. The receiver samples near the middle of each bit." },
                {
                    type: "fill", id: "uart-bytes",
                    question: "At 9600 baud with 8N1, how many bytes per second can be sent? (A number.)",
                    answers: ["960"],
                    hint: "Each byte uses 10 bits.",
                    explanation: "9600 / 10 = 960 bytes per second."
                },
                {
                    type: "trace", id: "uart-trace",
                    question: "How long does it take to send the 6-byte message \"hello\\n\" over a UART at each baud rate? Give milliseconds to two decimal places.",
                    columns: ["Baud rate", "Bytes per second", "Time for 6 bytes (ms)"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["9600", { answer: "960" }, { answer: "6.25" }],
                        ["115200", { answer: "11520" }, { answer: "0.52" }]
                    ],
                    hint: "6 bytes x 10 bits, divided by the baud rate.",
                    explanation: "60 bits / 9600 = 6.25 ms. 60 bits / 115200 = 0.52 ms."
                },
                {
                    type: "choice", id: "baud-mismatch",
                    question: "The sender and receiver are set to different baud rates. What happens?",
                    choices: [
                        "The receiver samples at the wrong moments and reads garbage",
                        "Nothing, the start bit fixes it",
                        "The receiver slows down to match"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The start bit only marks where a frame begins. Bit timing still comes from the baud rate.",
                        "A UART has no way to adjust to the sender's rate by itself."
                    ],
                    explanation: "With no clock wire, the timing is only the agreed baud rate. A small error is fine, but a large one drifts out of the middle of each bit."
                },
                {
                    type: "fill", id: "baud-tolerance",
                    question: "The receiver samples the stop bit 9.5 bit times after the start edge, and must land within half a bit of its middle. What is the largest speed error, as a percentage, to two decimal places? (A number.)",
                    answers: ["5.26"],
                    hint: "0.5 / 9.5 x 100.",
                    explanation: "0.5 / 9.5 = 0.0526, so about 5.26%. In practice, keep it under 2 to 3% to leave a margin for noise and edge timing."
                }
            ]
        },
        {
            heading: "I2C",
            blocks: [
                "I2C uses two wires shared by every device: SDA for data and SCL for the clock. Both are open-drain, so devices only pull the line low, and pull-up resistors bring it back high. A controller starts a transaction, sends a 7-bit address plus a read/write bit, and the device with that address answers with an acknowledge bit. Every byte, address or data, is 8 bits followed by an acknowledge, so 9 clock cycles each.",
                {
                    type: "trace", id: "i2c-trace", finish: { step: 1, of: 1 },
                    question: "Writing data bytes to one device: the address byte costs 9 clocks, and so does each data byte. Find the clocks and the time at 100 kHz and 400 kHz, in microseconds. The first row is done.",
                    columns: ["Data bytes", "Clock cycles", "Time at 100 kHz (µs)", "Time at 400 kHz (µs)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["1", "18", "180", "45"],
                        ["2", { answer: "27" }, { answer: "270" }, { answer: "67.5" }],
                        ["6", { answer: "63" }, { answer: "630" }, { answer: "157.5" }]
                    ],
                    hint: "Clocks = 9 x (1 + data bytes). Time = clocks / frequency.",
                    explanation: "9 x 3 = 27 clocks, 270 µs at 100 kHz. 9 x 7 = 63 clocks, 157.5 µs at 400 kHz. Start and stop conditions add a little more."
                },
                {
                    type: "trace", id: "rise-trace",
                    question: "The pull-up resistor and the wire's capacitance set how fast the line rises. Rise time is about 0.85 x R x C. Standard-mode I2C allows up to 1000 ns. Find each rise time in ns, to the nearest ns, and say whether it passes.",
                    columns: ["Pull-up (Ω)", "Bus capacitance", "Rise time (ns)", "Passes 1000 ns?"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["4700", "100 pF", { answer: "398" }, { answer: "yes" }],
                        ["10000", "400 pF", { answer: "3389" }, { answer: "no" }]
                    ],
                    hint: "0.8473 x R x C. 100 pF is 100e-12 F.",
                    explanation: "0.8473 x 4700 x 100e-12 = 398 ns. A 10 kΩ pull-up with 400 pF gives 3389 ns, too slow. Use a smaller pull-up, but keep the current it draws in mind."
                },
                {
                    type: "choice", id: "i2c-share",
                    question: "Two I2C sensors on the same bus both have address 0x48. What goes wrong?",
                    choices: [
                        "Both answer at once, so the controller cannot talk to just one",
                        "Nothing, the controller takes turns automatically",
                        "The bus gets faster"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The controller selects by address, so two with the same address cannot be told apart.",
                        "Clashing addresses do not speed anything up."
                    ],
                    explanation: "Addresses must be unique on a bus. Many parts have address pins to choose from a few values, or you use a second bus."
                }
            ]
        },
        {
            heading: "SPI",
            blocks: [
                "SPI has four wires: a clock (SCLK) from the controller, MOSI (controller out) and MISO (controller in) for data, and a chip select (CS) for each device, pulled low to select it. Data goes both ways at once on every clock. There are no start or acknowledge bits, so almost every clock carries data, and the clock can run fast, often several MHz.",
                {
                    type: "trace", id: "spi-trace",
                    question: "Time to transfer bytes over SPI is bytes x 8 / clock. Fill in the times in microseconds.",
                    columns: ["Bytes", "Time at 1 MHz (µs)", "Time at 8 MHz (µs)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["2", { answer: "16" }, { answer: "2" }],
                        ["16", { answer: "128" }, { answer: "16" }],
                        ["100", { answer: "800" }, { answer: "100" }]
                    ],
                    hint: "bits = bytes x 8, then divide by the clock in MHz to get µs.",
                    explanation: "2 x 8 = 16 clocks, so 16 µs at 1 MHz. 100 bytes is 800 bits, 800 µs at 1 MHz and 100 µs at 8 MHz."
                },
                {
                    type: "choice", id: "pick-interface",
                    question: "You need to read a fast display or flash chip that moves many bytes per second. Which interface fits best?",
                    choices: [
                        "SPI, because it has no per-byte overhead and runs at high clock speeds",
                        "I2C, because it uses the fewest wires",
                        "A UART, because it needs no clock"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "I2C saves wires, but its 9 clocks per byte and slower clock make it the slower choice.",
                        "A UART at common rates is far slower than SPI."
                    ],
                    explanation: "SPI gives the most throughput of the three. I2C is best for several slow devices on a few wires."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Crossing TX to TX",
                    text: "A UART's transmit pin goes to the other device's receive pin, and the other way round."
                },
                {
                    type: "note", title: "Forgetting the pull-ups on I2C",
                    text: "The lines are open-drain. Without pull-ups they never go high."
                },
                {
                    type: "note", title: "Mixing logic levels",
                    text: "Connecting a 5 V output to a 3.3 V input can damage it. Check both devices' levels first."
                },
                {
                    type: "note", title: "Forgetting a common ground",
                    text: "All three interfaces measure voltages against ground, so the devices must share it."
                }
            ]
        }
    ],
    recap: [
        "Serial links trade time for wires. UART is point to point with no clock, I2C shares two wires among addressed devices, and SPI uses a clock plus a chip select per device.",
        "A UART 8N1 frame is 10 bits per byte, so 9600 baud is 960 bytes per second, and the baud rates must match within a few percent.",
        "I2C costs 9 clocks per byte, address included, and needs pull-ups whose rise time (about 0.85 x R x C) meets the mode's limit.",
        "SPI has no per-byte overhead: bytes x 8 / clock. It is the fastest of the three, at the cost of more wires."
    ],
    quiz: [
        {
            question: "How many bits does a UART 8N1 frame use for each byte?",
            choices: ["10", "8", "9"],
            answer: 0,
            explanation: "Start, 8 data and stop."
        },
        {
            question: "At 9600 baud, how many bytes per second?",
            choices: ["960", "9600", "96"],
            answer: 0,
            explanation: "9600 / 10."
        },
        {
            question: "What is the time to send 6 bytes at 115200 baud?",
            choices: ["About 0.52 ms", "About 6.25 ms", "About 5.2 ms"],
            answer: 0,
            explanation: "60 / 115200 = 0.52 ms."
        },
        {
            question: "How many wires does I2C need, not counting ground?",
            choices: ["2", "4", "1"],
            answer: 0,
            explanation: "SDA and SCL."
        },
        {
            question: "How many clock cycles does an I2C write of 2 data bytes take?",
            choices: ["27", "18", "16"],
            answer: 0,
            explanation: "9 x (1 + 2)."
        },
        {
            question: "How long does that take at 100 kHz?",
            choices: ["270 µs", "27 µs", "2.7 ms"],
            answer: 0,
            explanation: "27 / 100,000 = 270 µs."
        },
        {
            question: "What rise time does a 4.7 kΩ pull-up with 100 pF give?",
            choices: ["About 400 ns", "About 4 µs", "About 40 ns"],
            answer: 0,
            explanation: "0.8473 x 4700 x 100e-12 = 398 ns."
        },
        {
            question: "How many wires does SPI need for a single device, not counting ground?",
            choices: ["4", "2", "3"],
            answer: 0,
            explanation: "SCLK, MOSI, MISO and CS."
        },
        {
            question: "How long do 16 bytes take over SPI at 8 MHz?",
            choices: ["16 µs", "128 µs", "2 µs"],
            answer: 0,
            explanation: "128 bits / 8 MHz."
        }
    ]
};
