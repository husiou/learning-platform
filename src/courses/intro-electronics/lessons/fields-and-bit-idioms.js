// Unit 4, step 6 of Intro Electronics: packing and extracting fields, bit idioms and writing a register field, in the short task-first shape.
export const fieldsAndBitIdioms = {
    unit: 4,
    order: 6,
    slug: "fields-and-bit-idioms",
    format: "task",
    title: "Fields, idioms and registers",
    summary: "Pack and extract a group of bits, a few idioms worth knowing, and how to write one field of a register without disturbing the rest.",
    minutes: 13,
    sections: [
        {
            heading: "Fields: pack and extract",
            blocks: [
                "A group of neighbouring bits can hold one small number, a field. To extract a field that starts at bit low and is width bits wide: (x >> low) & ((1 << width) − 1). To pack fields, shift each into place and OR them. Unix permissions are an example: octal 754 is owner 7, group 5, others 4, so (mode >> 3) & 7 is the group's 5. An IPv4 address packs four numbers into 32 bits, and the casts to uint32_t matter, because shifting a plain signed 192 left by 24 is undefined.",
                { type: "figure", diagram: "bit-mask", caption: "Extracting a 3-bit field from bits 5 to 3. AND with the mask keeps the field, and the shift brings it down to a plain number." },
                {
                    type: "fill", id: "group-perm",
                    question: "The mode is 754 in octal (492 in decimal). What is (mode >> 3) & 7, the group's permissions? (A number.)",
                    answers: ["5"],
                    hint: "Shifting right by 3 drops the last octal digit.",
                    explanation: "Shifting right by 3 drops the others digit, and & 7 keeps the lowest 3 bits, the middle digit: 5, read and execute."
                },
                {
                    type: "fill", id: "ip-pack",
                    question: "What 32-bit number is 192.168.1.10? (Decimal, a number.)",
                    answers: ["3232235786"],
                    hint: "192 × 2^24 + 168 × 2^16 + 1 × 2^8 + 10.",
                    explanation: "3,221,225,472 + 11,010,048 + 256 + 10 = 3,232,235,786."
                }
            ]
        },
        {
            heading: "Idioms worth knowing",
            blocks: [
                "x & (x − 1) clears the lowest 1 bit of x. So a number is a power of two (or zero) if x & (x − 1) is 0, and looping x = x & (x − 1) until x is 0 counts the 1 bits. To round x up to a multiple of 8, add 7 and clear the low three bits: (x + 7) & ~7. In two's complement, −x is ~x + 1.",
                {
                    type: "fill", id: "popcount",
                    question: "How many 1 bits are in 180, which is 10110100 in binary? (A number.)",
                    answers: ["4"],
                    hint: "That is how many times x = x & (x − 1) must run before x is 0.",
                    explanation: "There are four 1s, so the loop runs four times: 180, 176, 160, 128, then 0."
                },
                {
                    type: "fill", id: "round-up",
                    question: "What is (17 + 7) & ~7, in decimal? (A number.)",
                    answers: ["24"],
                    hint: "Round 17 up to a multiple of 8.",
                    explanation: "17 rounds up to 24, the next multiple of 8. 13 would round up to 16."
                },
                {
                    type: "fill", id: "negate-8bit",
                    question: "In 8 bits, what is ~5 + 1, in decimal as an unsigned number? It is the two's complement pattern for −5. (A number.)",
                    answers: ["251"],
                    hint: "~5 is 11111010.",
                    explanation: "~5 is 11111010, which is 250. Adding 1 gives 11111011, which is 251 unsigned and −5 signed (256 − 5)."
                }
            ]
        },
        {
            heading: "Writing a field into a register",
            blocks: [
                "Extracting is shift and mask. Writing is trickier, because the other bits must stay the same. Clear the field's bits with AND and the inverted mask, then OR in the new value shifted into place: reg = (reg & ~(mask << low)) | (value << low), where mask has width 1s, such as 7 for a 3-bit field. This read-modify-write pattern is how microcontroller registers are configured.",
                {
                    type: "trace", id: "field-write-trace",
                    question: "An 8-bit register holds 0xB5 (10110101). Write the 3-bit value 010 into the field at bits 4 to 2. Give each result in binary.",
                    columns: ["Step", "Value (binary)"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["Old register", "10110101"],
                        ["Field mask 111 << 2", { answer: "00011100" }],
                        ["Register with the field cleared", { answer: "10100001" }],
                        ["New value 010 << 2", { answer: "00001000" }],
                        ["OR the two together", { answer: "10101001" }]
                    ],
                    hint: "Clear with AND and the inverted mask, then OR in the shifted value.",
                    explanation: "The old field was 101 and is cleared to 000, leaving 10100001. ORing 00001000 gives 10101001, which is 0xA9. The other bits were untouched."
                },
                {
                    type: "choice", id: "why-clear-first",
                    question: "Why must the field be cleared before the new value is ORed in?",
                    choices: [
                        "OR can only set bits, so old 1s in the field would remain and corrupt the result",
                        "OR gives an error if the field is not zero",
                        "The new value cannot be shifted unless the field is empty"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "OR never raises an error. It just gives the wrong bits.",
                        "Shifting does not depend on what is in the register."
                    ],
                    explanation: "OR cannot turn a 1 into a 0. If the field held 101 and you OR in 010, you would get 111, not 010."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-fields", title: "Write a field toolkit",
                    brief: "Write C functions get_field(x, low, width) and set_field(x, low, width, value), then use them on a made-up 16-bit register with three fields of different widths. Print the register in binary after each change and predict it first. Add a pack function for an IPv4 address and an unpack that prints it back, and a function that rounds a size up to a multiple of 8.",
                    rules: [
                        "Write get_field and set_field, and test them on the edges (lowest and highest fields)",
                        "Show that setting one field leaves the others unchanged",
                        "Write an IPv4 pack and unpack that round-trip 192.168.1.10",
                        "Write a round-up-to-a-multiple-of-8 function and test it on several sizes"
                    ],
                    lookFor: ["Does set_field leave every other bit of the register unchanged?", "Does unpack(pack(x)) give back the address you started with?"],
                    push: "Write a test that tries every value of a 3-bit field and checks get_field returns what set_field stored.",
                    reflect: {
                        question: "Where did you slip up first?",
                        options: [
                            { label: "Forgetting to clear the field first", next: "Read-modify-write always clears before setting. Put that in set_field once so you cannot forget it." },
                            { label: "Off-by-one on the width mask", next: "A width-bit mask is (1 << width) − 1. Test the function on width 1 and on the widest field to catch it." },
                            { label: "Signed shifts in the IP pack", next: "Use unsigned 32-bit types when shifting into the top bits. Signed overflow is undefined." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A field is a group of neighbouring bits. Extract with (x >> low) & ((1 << width) − 1), and pack by shifting into place and ORing.",
        "x & (x − 1) clears the lowest 1 bit. (x + 7) & ~7 rounds up to a multiple of 8, and −x is ~x + 1.",
        "To write a field, clear it with AND and the inverted mask, then OR in the shifted value. The other bits stay the same."
    ],
    quiz: [
        {
            question: "You OR a new value into a register field without clearing it first. What happens?",
            choices: ["Old 1 bits remain and corrupt the result", "The register is cleared", "Nothing, OR replaces the field"],
            answer: 0,
            explanation: "OR can only set bits, so clear the field first."
        },
        {
            question: "You need to round a buffer size up to a multiple of 8. What do you write?",
            choices: ["(n + 7) & ~7", "n & ~7", "n | 7"],
            answer: 0,
            explanation: "Add 7, then clear the low three bits."
        },
        {
            question: "You want to count the 1 bits in a number. What loop works?",
            choices: ["Repeat x &= x − 1 until x is 0", "Repeat x >>= 2 until x is 0", "Repeat x += 1 until x is 255"],
            answer: 0,
            explanation: "Each step clears one 1 bit, so the number of steps is the count."
        },
        {
            question: "A mode is octal 754. What does (mode >> 3) & 7 give?",
            choices: ["5", "7", "4"],
            answer: 0,
            explanation: "It picks out the middle octal digit."
        }
    ]
};
