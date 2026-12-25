// Unit 7, step 3 of Intro Electronics: three common serial interfaces. Worked numbers only; the learner's own board,
// device choice and wiring notes are for the unit project.
export const uartI2cAndSpi = {
    unit: 7,
    order: 3,
    slug: "uart-i2c-and-spi",
    title: "UART, I2C and SPI",
    summary: "How chips talk with few wires: the signals, the cost in time and the wiring trade-offs of each.",
    minutes: 60,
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
                },
                "A UART can add a parity bit before the stop bit to catch a flipped bit. With even parity the sender chooses the parity bit so that the total number of 1s in the data and the parity bit is even. If one bit flips on the wire, the count becomes odd and the receiver knows something is wrong. Parity catches any single flipped bit but misses two, and it cannot say which bit was wrong. The format is then written 8E1: eight data bits, even parity, one stop bit, which is 11 bits per byte.",
                {
                    type: "fill", id: "uart-parity",
                    question: "A UART sends the byte 0x43, which is 01000011 in binary, with even parity. What is the parity bit? (0 or 1.)",
                    answers: ["1"],
                    hint: "Count the 1s in 01000011. The parity bit must make the total even.",
                    explanation: "01000011 has three 1s, which is odd, so the parity bit must be 1 to bring the total to four. For 0x41 (01000001), two 1s, the parity bit would be 0."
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
                },
                "Inside a transaction, two special moments frame everything. A START is SDA falling while SCL is high, and a STOP is SDA rising while SCL is high. At every other time SDA may only change while SCL is low, which is what lets the receiver tell data from a start or stop. The first byte is the 7-bit address shifted left one place, with the read/write bit in the lowest position: 0 means the controller writes, 1 means it reads. The ninth clock is the acknowledge: the receiver pulls SDA low for ACK, or leaves it high for NACK. A NACK on the address means nobody answered. When the controller reads, it ACKs every byte it wants more of and NACKs the last one to say stop.",
                {
                    type: "fill", id: "i2c-addr-byte",
                    question: "A sensor has the 7-bit address 0x48. What is the address byte, in hex, when the controller writes to it? (Two hex digits, such as 0x12.)",
                    answers: ["0x90", "90"],
                    hint: "Shift 0x48 left by one place (multiply by 2), then add the read/write bit, which is 0 for a write.",
                    explanation: "0x48 x 2 = 0x90, and the write bit adds 0. For a read the byte is 0x91."
                },
                {
                    type: "fill", id: "i2c-pullup-current",
                    question: "A 4.7 kΩ pull-up is connected to 3.3 V. When a device pulls the line low, how much current flows through the pull-up, in milliamps, to two decimal places? (A number.)",
                    answers: ["0.70"],
                    hint: "Current = voltage / resistance, with 3.3 V across the full 4.7 kΩ and the line near 0 V.",
                    explanation: "3.3 / 4700 = 0.70 mA. A smaller pull-up rises faster but draws more current each time the line is low, and the devices can only sink a few milliamps."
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
                        "SPI, because it has no per-byte overhead and a fast clock",
                        "I2C, because it uses the fewest wires of the three",
                        "A UART, because it needs no clock wire at all"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "I2C saves wires, but its 9 clocks per byte and slower clock make it the slower choice.",
                        "A UART at common rates is far slower than SPI."
                    ],
                    explanation: "SPI gives the most throughput of the three. I2C is best for several slow devices on a few wires."
                },
                "SPI has no standard for when to read a bit, so each device is built for one of four clock modes. Two settings define a mode. CPOL is the level the clock idles at: 0 is low, 1 is high. CPHA says which clock edge samples the data: 0 means the first edge after the clock leaves idle (the leading edge), 1 means the second one (the trailing edge). The mode number is 2 x CPOL + CPHA. Mode 0, with the clock idling low and data sampled on the rising edge, is the most common. If the controller and the device disagree on the mode, every bit is read at the wrong moment and the data comes out shifted or wrong.",
                {
                    type: "fill", id: "spi-mode-number",
                    question: "A device needs the clock to idle high (CPOL = 1) and samples on the second edge (CPHA = 1). Which SPI mode number is that? (0 to 3.)",
                    answers: ["3"],
                    hint: "Mode = 2 x CPOL + CPHA.",
                    explanation: "2 x 1 + 1 = 3. Mode 3 idles high and samples on the rising edge, which is the second edge when the clock starts high."
                },
                {
                    type: "choice", id: "spi-wrong-mode",
                    question: "A new SPI sensor returns bytes that look like the right values shifted by one bit. The wiring is correct. What is the most likely cause?",
                    choices: [
                        "The controller uses a different SPI mode from the sensor",
                        "The sensor and controller have been given different addresses",
                        "The pull-up resistors on the data lines are too small"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "SPI has no addresses. A device is selected by its chip-select wire.",
                        "SPI lines are driven both high and low, so it has no pull-ups to size."
                    ],
                    explanation: "The wrong mode reads each bit on the wrong clock edge, which often shows up as the right data shifted by a bit. Check the sensor's datasheet for its mode."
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
        "SPI has no per-byte overhead: bytes x 8 / clock. It is the fastest of the three, at the cost of more wires.",
        "Details that cause bugs: UART parity adds a bit (8E1 is 11 bits), the I2C address byte is the 7-bit address shifted left plus the read/write bit, and SPI devices must be set to the same one of four clock modes."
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
