// Unit 7, step 5 of Intro Electronics: the three serial interfaces and when to use each, in the short task-first shape.
// Parity, baud tolerance, I2C framing and timing, and SPI modes are in the next lesson.
export const uartI2cAndSpi = {
    unit: 7,
    order: 5,
    slug: "uart-i2c-and-spi",
    format: "task",
    title: "UART, I2C and SPI",
    summary: "Three ways to send bytes over few wires: how each works, how long a message takes, and how to choose.",
    minutes: 13,
    sections: [
        {
            heading: "Three serial interfaces",
            blocks: [
                "Serial links trade time for wires: most sensors and peripherals use them because pins are scarce. UART is a point-to-point link between two devices with no shared clock. I2C is a two-wire bus where many devices share the lines and are told apart by an address. SPI uses a shared clock plus a select line per device for fast transfers. All three need a common ground.",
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
                    hint: "I2C devices all share the same two wires.",
                    explanation: "UART needs a new pair per link. I2C devices sit on the same two wires. SPI shares the clock and data lines and adds one chip-select per device."
                }
            ]
        },
        {
            heading: "UART",
            blocks: [
                "A UART sends each byte as a frame. The line idles high. A start bit (low) says a byte is coming, then the data bits follow, least significant first, and a stop bit (high) ends it. The common format 8N1 is eight data bits, no parity, one stop bit: 10 bits per byte. With no clock wire, both ends must agree on the baud rate in bits per second.",
                { type: "figure", diagram: "uart-frame", caption: "One frame of the letter A. The receiver samples near the middle of each bit." },
                {
                    type: "fill", id: "uart-bytes",
                    question: "At 9600 baud with 8N1, how many bytes per second can be sent? (A number.)",
                    answers: ["960"],
                    hint: "Ten bits per byte.",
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
                    hint: "Six bytes is 60 bits.",
                    explanation: "60 bits / 9600 = 6.25 ms. 60 bits / 115200 = 0.52 ms."
                },
                {
                    type: "choice", id: "baud-mismatch",
                    question: "The sender and receiver are set to different baud rates. What happens?",
                    choices: [
                        "The receiver samples at the wrong moments, so the bytes come out as garbage",
                        "The faster device slows down to match",
                        "Nothing, since the start bit carries the baud rate"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Nothing negotiates the speed. Each end just uses its own setting.",
                        "The start bit marks where to begin, but it does not say how fast."
                    ],
                    explanation: "With no clock wire, timing is only the agreed baud rate. A small error is fine, but a large one drifts out of the middle of each bit."
                }
            ]
        },
        {
            heading: "I2C and SPI",
            blocks: [
                "I2C has SDA for data and SCL for the clock, both open-drain with pull-up resistors. A controller sends a 7-bit address plus a read/write bit, the device with that address answers with an acknowledge, and every byte is 8 bits plus an acknowledge. SPI has a clock (SCLK), MOSI and MISO for data, and a chip select (CS) for each device. Data moves both ways at once on every clock, with no start or acknowledge bits, so it can run at several MHz.",
                {
                    type: "choice", id: "i2c-share",
                    question: "Two I2C sensors on the same bus both have address 0x48. What goes wrong?",
                    choices: [
                        "Both answer at once, so the bus cannot tell them apart",
                        "Nothing, since each has its own wire",
                        "The bus runs at half speed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "I2C devices share the same two wires, so addresses are the only way to separate them.",
                        "Speed is not the problem. Two devices answering the same address is."
                    ],
                    explanation: "Addresses must be unique on a bus. Many parts have address pins to pick from a few values, or you use a second bus."
                },
                {
                    type: "trace", id: "spi-trace",
                    question: "Time to transfer bytes over SPI is bytes × 8 / clock. Fill in the times in microseconds.",
                    columns: ["Bytes", "Time at 1 MHz (µs)", "Time at 8 MHz (µs)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["2", { answer: "16" }, { answer: "2" }],
                        ["16", { answer: "128" }, { answer: "16" }],
                        ["100", { answer: "800" }, { answer: "100" }]
                    ],
                    hint: "Eight clocks per byte.",
                    explanation: "2 × 8 = 16 clocks, so 16 µs at 1 MHz. 100 bytes is 800 bits: 800 µs at 1 MHz and 100 µs at 8 MHz."
                },
                {
                    type: "choice", id: "pick-interface",
                    question: "You need to read a fast display or flash chip that moves many bytes per second. Which interface fits best?",
                    choices: [
                        "SPI, which has the highest throughput of the three",
                        "I2C, since it uses the fewest wires",
                        "UART, since it needs no chip select"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Few wires is I2C's strength, but its speed is the lowest of the three.",
                        "A UART is simple but slow and point-to-point."
                    ],
                    explanation: "SPI gives the most throughput. I2C is best for several slow devices on a few wires."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-serial", title: "Choose the bus for a sensor board",
                    brief: "You are designing a board with one GPS module (streams text), four temperature sensors (a few bytes each, once a second), and one small flash chip (stores 64 KB logs). Decide which interface each one should use, and why. Count the wires you need in total, and work out how long it takes to send a 100-byte GPS sentence at 9600 baud, and a 64 KB flash write at 8 MHz SPI. Draw the wiring on paper.",
                    rules: [
                        "Assign UART, I2C or SPI to each part, with a reason in a sentence",
                        "Count the signal wires for your design, and say how they are shared",
                        "Work out the time for a 100-byte sentence at 9600 baud and 64 KB over 8 MHz SPI",
                        "Point out the one part of your design most likely to cause trouble and why"
                    ],
                    lookFor: ["Is every part on an interface that its speed needs?", "Do your time calculations use 10 bits per UART byte and 8 per SPI byte?"],
                    push: "Redesign it with one fewer wire by moving a sensor to a different interface.",
                    reflect: {
                        question: "What drove your choices most?",
                        options: [
                            { label: "Wire count", next: "Pins are scarce, and I2C is the way to hang many slow devices on two pins." },
                            { label: "Speed", next: "Bulk transfers are why SPI exists. Work out the time with your real data sizes before you commit." },
                            { label: "What the parts support", next: "Most parts offer only one interface, or a choice of two. The datasheet usually decides for you." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "UART is point-to-point with no clock: 8N1 is 10 bits per byte, so 9600 baud is 960 bytes per second. Both ends must agree on the baud rate.",
        "I2C shares two wires among many devices by address, so each address must be unique. SPI adds a chip select per device and runs fastest.",
        "Choose by need: SPI for bulk and speed, I2C for many slow devices on few wires, UART for a simple link."
    ],
    quiz: [
        {
            question: "Your UART link prints garbage characters. What do you check first?",
            choices: ["Both baud rates match", "The chip select", "The I2C address"],
            answer: 0,
            explanation: "With no clock wire, a baud mismatch garbles every byte."
        },
        {
            question: "You must connect six slow sensors using as few pins as possible. Which interface?",
            choices: ["I2C", "SPI", "UART"],
            answer: 0,
            explanation: "They all share the same two wires, each with its own address."
        },
        {
            question: "You need to move a 100 KB image to a display quickly. Which interface?",
            choices: ["SPI", "I2C at 100 kHz", "UART at 9600 baud"],
            answer: 0,
            explanation: "SPI can run at several MHz."
        },
        {
            question: "How long does 2 bytes take over SPI at 1 MHz?",
            choices: ["16 µs", "2 µs", "20 µs"],
            answer: 0,
            explanation: "16 clocks at 1 µs each."
        }
    ]
};
