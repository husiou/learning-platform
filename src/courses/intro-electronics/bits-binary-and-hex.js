// Lesson 1 of Intro Electronics. Based on the learner's own Unit 1 notes on numerical representations.
export const bitsBinaryAndHex = {
    slug: "bits-binary-and-hex",
    title: "Bits, binary and hex",
    summary: "How computers store numbers as bits, and how to convert between binary, decimal and hexadecimal.",
    minutes: 30,
    lesson: "/lessons/bit-flipper.html",
    sections: [
        {
            heading: "Everything is bits",
            blocks: [
                "A computer stores everything (numbers, text, pictures, programs) as bits. A bit is a single 0 or 1. In hardware it is a voltage that is either low or high, which is why two values are enough: a circuit only has to tell \"off\" from \"on\", and that is far easier to do reliably than telling ten different voltages apart.",
                "Bits come in groups. Four bits are a nibble and eight bits are a byte. Almost everything you do later in this course (logic gates, adders, memory) works on groups of bits at once.",
                {
                    type: "check", id: "patterns-3", type2: undefined,
                    ...{ type: "check" }
                },
                "How many different patterns can a group of bits make? Each extra bit doubles the count, because every old pattern can be followed by a 0 or a 1. One bit makes 2 patterns, two bits make 4, three bits make 8, and n bits make 2 to the power n.",
                {
                    type: "check", id: "patterns-fill", checkType: "fill"
                }
            ]
        }
    ]
};
