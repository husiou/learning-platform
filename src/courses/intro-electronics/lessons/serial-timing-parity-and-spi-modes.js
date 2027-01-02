// Unit 7, step 6 of Intro Electronics: parity and baud tolerance, I2C framing and timing, and SPI clock modes, in the short task-first shape.
export const serialTimingParityAndSpiModes = {
    unit: 7,
    order: 6,
    slug: "serial-timing-parity-and-spi-modes",
    format: "task",
    title: "Serial details: parity, I2C timing and SPI modes",
    summary: "Catch a flipped bit with parity, see how fast an I2C line can rise, and match an SPI device's clock mode.",
    minutes: 13,
    sections: [
        {
            heading: "Parity and baud tolerance",
            blocks: [
                "A UART can add a parity bit before the stop bit. With even parity the sender picks it so the total number of 1s in data plus parity is even. A flipped bit makes the count odd and the receiver knows. It catches any single flipped bit but misses two, and cannot say which bit was wrong. The format 8E1 is 11 bits per byte. The receiver also has a tolerance for speed error: it samples the stop bit 9.5 bit times after the start edge and must land within half a bit of its middle, so the error must stay under 0.5 / 9.5 = 5.26%. Keep it under 2 to 3% in practice.",
                {
                    type: "fill", id: "uart-parity",
                    question: "A UART sends the byte 0x43, which is 01000011 in binary, with even parity. What is the parity bit? (0 or 1.)",
                    answers: ["1"],
                    hint: "Count the 1s and make the total even.",
                    explanation: "01000011 has three 1s, which is odd, so the parity bit must be 1 to bring the total to four. For 0x41 (01000001) there are two 1s, so the parity bit would be 0."
                },
                {
                    type: "fill", id: "baud-tolerance",
                    question: "The receiver samples the stop bit 9.5 bit times after the start edge, and must land within half a bit of its middle. What is the largest speed error, as a percentage, to two decimal places? (A number.)",
                    answers: ["5.26"],
                    hint: "0.5 / 9.5.",
                    explanation: "0.5 / 9.5 = 0.0526, about 5.26%. In practice keep it under 2 to 3% to leave a margin."
                }
            ]
        },
        {
            heading: "I2C framing and timing",
            blocks: [
                "A START is SDA falling while SCL is high, and a STOP is SDA rising while SCL is high. At other times SDA changes only while SCL is low. The first byte is the 7-bit address shifted left once, with the read/write bit lowest: 0 writes, 1 reads. The ninth clock is the acknowledge: the receiver pulls SDA low for ACK, and a NACK on the address means nobody answered. Every byte costs 9 clocks, so the address plus n data bytes is 9 × (n + 1) clocks. How fast a line rises depends on the pull-up and the wire's capacitance: rise time ≈ 0.85 × R × C, and standard mode allows up to 1000 ns.",
                {
                    type: "fill", id: "i2c-addr-byte",
                    question: "A sensor has the 7-bit address 0x48. What is the address byte, in hex, when the controller writes to it? (Two hex digits, such as 0x12.)",
                    answers: ["0x90", "90"],
                    hint: "Shift left one place, then add the write bit 0.",
                    explanation: "0x48 × 2 = 0x90, and the write bit adds 0. For a read the byte is 0x91."
                },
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
                    hint: "9 × (data bytes + 1) clocks.",
                    explanation: "9 × 3 = 27 clocks, 270 µs at 100 kHz. 9 × 7 = 63 clocks, 157.5 µs at 400 kHz. Start and stop add a little more."
                },
                {
                    type: "trace", id: "rise-trace",
                    question: "Rise time is about 0.85 × R × C. Standard-mode I2C allows up to 1000 ns. Find each rise time in ns, to the nearest ns, and say whether it passes.",
                    columns: ["Pull-up (Ω)", "Bus capacitance", "Rise time (ns)", "Passes 1000 ns?"],
                    rowLabels: ["1", "2"],
                    rows: [
                        ["4700", "100 pF", { answer: "398" }, { answer: "yes" }],
                        ["10000", "400 pF", { answer: "3389" }, { answer: "no" }]
                    ],
                    hint: "Multiply 0.85 by R and by C, in seconds, then convert to ns.",
                    explanation: "0.8473 × 4700 × 100e-12 = 398 ns. A 10 kΩ pull-up with 400 pF gives 3389 ns, too slow. Use a smaller pull-up, but it draws more current when the line is low (3.3 V / 4.7 kΩ = 0.70 mA)."
                }
            ]
        },
        {
            heading: "SPI clock modes",
            blocks: [
                "SPI has no standard for when to read a bit, so each device is built for one of four modes. CPOL is the level the clock idles at, and CPHA says which edge samples the data: 0 for the first edge after idle, 1 for the second. The mode number is 2 × CPOL + CPHA. Mode 0, idling low and sampling on the rising edge, is the most common. If controller and device disagree, every bit is read at the wrong moment.",
                {
                    type: "fill", id: "spi-mode-number",
                    question: "A device needs the clock to idle high (CPOL = 1) and samples on the second edge (CPHA = 1). Which SPI mode number is that? (0 to 3.)",
                    answers: ["3"],
                    hint: "2 × CPOL + CPHA.",
                    explanation: "2 × 1 + 1 = 3. Mode 3 idles high and samples on the rising edge, the second edge when the clock starts high."
                },
                {
                    type: "choice", id: "spi-wrong-mode",
                    question: "A new SPI sensor returns bytes that look like the right values shifted by one bit. The wiring is correct. What is the most likely cause?",
                    choices: [
                        "The clock mode is wrong, so each bit is sampled on the wrong edge",
                        "The chip select is too long",
                        "The sensor needs a pull-up resistor"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A long chip select does not shift the bits.",
                        "SPI outputs are driven, so they do not need pull-ups."
                    ],
                    explanation: "The wrong mode reads each bit on the wrong clock edge, often showing up as data shifted by a bit. Check the datasheet for the mode."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-i2c-timing", title: "Write a bus timing budget",
                    brief: "You are reading a sensor over I2C that sends 6 data bytes 100 times a second. Write a one-page timing budget: the address byte (write and read), the clocks per read at 100 kHz and 400 kHz, the share of each second the bus is busy, and the largest pull-up resistor that keeps the rise time under 1000 ns (or 300 ns in fast mode) for a bus with 150 pF. Then say what you would do if a second, identical sensor had to share the bus.",
                    rules: [
                        "Work out the address bytes for a sensor at 0x48, and the clocks and time per read at two bus speeds",
                        "Work out the busy share of each second at both speeds",
                        "Work out the largest pull-up for your bus capacitance, and the current it draws at 3.3 V",
                        "Say how you would separate two identical sensors, with at least two options"
                    ],
                    lookFor: ["Is the busy share comfortably under 100%?", "Does your chosen pull-up pass the rise-time limit with margin?"],
                    push: "Add a parity bit to a UART link and work out the throughput you lose.",
                    reflect: {
                        question: "What limits your bus first?",
                        options: [
                            { label: "Time on the bus", next: "Clocks per transaction add up. Fast mode, or fewer bytes per read, buys headroom." },
                            { label: "Rise time", next: "Capacitance rises with wire length and every device. A smaller pull-up is faster but draws more current." },
                            { label: "Address clashes", next: "Address pins, a multiplexer or a second bus are the usual ways to fit identical parts." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Even parity makes the number of 1s even, so it catches any single flipped bit but misses two. A receiver tolerates speed error of up to about 5%, and in practice 2 to 3%.",
        "An I2C byte is 9 clocks, and the address byte is the 7-bit address shifted left with the read/write bit. Rise time is about 0.85 × R × C.",
        "The SPI mode is 2 × CPOL + CPHA, and a wrong mode shifts or garbles the data."
    ],
    quiz: [
        {
            question: "Your sensor at I2C address 0x48 gets no acknowledge when you write. What did the controller send as the address byte?",
            choices: ["0x90", "0x48", "0x91"],
            answer: 0,
            explanation: "0x48 shifted left with the write bit 0 is 0x90."
        },
        {
            question: "Your I2C bus is long and the signals look rounded and slow. What is a likely fix?",
            choices: ["A smaller pull-up resistor", "A larger pull-up resistor", "A faster UART"],
            answer: 0,
            explanation: "A smaller resistor charges the bus capacitance faster."
        },
        {
            question: "A UART byte arrives with an odd number of 1s on even parity. What does the receiver conclude?",
            choices: ["A bit was flipped", "The baud rate is wrong", "The byte is valid"],
            answer: 0,
            explanation: "A single flipped bit changes the parity."
        },
        {
            question: "A device needs the clock to idle low and sample on the rising edge. Which SPI mode?",
            choices: ["Mode 0", "Mode 3", "Mode 1"],
            answer: 0,
            explanation: "CPOL = 0 and CPHA = 0 gives 2 × 0 + 0 = 0."
        }
    ]
};
