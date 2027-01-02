// Unit 4, step 2 of Intro Electronics: changing type, floating point and decoding a memory dump, in the short task-first shape.
export const conversionsFloatsAndDumps = {
    unit: 4,
    order: 2,
    slug: "conversions-floats-and-dumps",
    format: "task",
    title: "Conversions, floats and memory dumps",
    summary: "What happens when a number changes type, why floating point is not exact, and how to decode raw bytes.",
    minutes: 12,
    sections: [
        {
            heading: "Changing type",
            blocks: [
                "Narrowing to a smaller type keeps only the low bits, so the value wraps: 300 stored in a uint8_t becomes 44. Widening keeps the value, but how the new top bits are filled depends on the source: unsigned is padded with zeros, signed is padded with copies of the sign bit. So an int8_t of −1 widened to 16 bits is 0xFFFF.",
                "The dangerous case is mixing signed and unsigned in one expression. C converts the signed value to unsigned first, so with int a = −1 and unsigned b = 1, the test a < b becomes 4,294,967,295 < 1, which is false.",
                {
                    type: "fill", id: "narrow-fill",
                    question: "300 is stored in a uint8_t. What value does it hold? (A number.)",
                    answers: ["44"],
                    hint: "300 − 256.",
                    explanation: "Only the low 8 bits are kept, and 300 − 256 = 44."
                },
                {
                    type: "choice", id: "signed-unsigned-compare",
                    question: "int a = -1; unsigned b = 1; What does the test (a < b) give, and why?",
                    choices: [
                        "False, since a becomes the unsigned 4,294,967,295",
                        "True, because -1 is always less than 1 in any type",
                        "It does not compile, since the two types differ here"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is what you would expect, but C converts the signed operand to unsigned first.",
                        "It compiles without any error, which is part of the danger. Some compilers only warn."
                    ],
                    explanation: "Mixed operands are both converted to unsigned. −1 becomes 0xFFFFFFFF, far above 1, so the test is false."
                }
            ]
        },
        {
            heading: "Floating point is not exact",
            blocks: [
                "Floating point holds a wide range of values, but only approximately. A 32-bit float has 1 sign bit, 8 exponent bits and 23 fraction bits, about 7 significant decimal digits. A 64-bit double has 11 exponent bits and 52 fraction bits, about 15 to 16 digits. Most decimal fractions, like 0.1, have no exact binary form. A float has 24 bits of precision in all, so it holds every integer exactly only up to 2^24 = 16,777,216. Never test floats for exact equality: 0.1 + 0.2 is not quite 0.3.",
                {
                    type: "choice", id: "float-equality",
                    question: "How should you test whether two floating-point results are equal?",
                    choices: [
                        "Check that their difference is smaller than a small tolerance",
                        "Compare them with == since the computer is exact",
                        "Convert both to integers by dropping the fraction first"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Floating point rounds nearly every result, so == is rarely reliable.",
                        "Dropping the fraction throws away information and still gives wrong answers near whole numbers."
                    ],
                    explanation: "Rounding errors are tiny but real, so equal-in-theory results can differ in the last bit. Compare with a tolerance."
                }
            ]
        },
        {
            heading: "Reading a memory dump",
            blocks: [
                "Debuggers show memory as bytes in hexadecimal, in increasing address order. On a little-endian machine the first byte is the least significant, so read right to left. The bytes E8 03 00 00 in a uint32_t are 0x000003E8 = 1000. The two bytes 00 01 are 0x0100 = 256 in a little-endian uint16_t and 0x0001 = 1 in a big-endian one.",
                {
                    type: "fill", id: "int16-bytes",
                    question: "On a little-endian machine, an int16_t holds −2. Its bytes are FE and one other. Which is at the lowest address, as two hex digits? (Such as 3A.)",
                    answers: ["FE", "fe"],
                    hint: "−2 is 0xFFFE. Which byte is least significant?",
                    explanation: "−2 is 0xFFFE. The least significant byte, FE, is at the lowest address, so memory shows FE FF."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-conversions", title: "Break it on purpose",
                    brief: "Write a small C program that shows each pitfall: store 300 in a uint8_t, widen a negative int8_t into unsigned types, compare a signed and an unsigned value, add 0.1 and 0.2 and compare with 0.3, and add 1 to a float holding 16,777,216. Predict each output first. Then print a uint32_t's bytes and decode them by hand.",
                    rules: [
                        "Predict each result on paper before you run it",
                        "Show the signed and unsigned comparison, and then fix it with a cast",
                        "Show the 0.1 + 0.2 result, and write a tolerance test that works",
                        "Decode the dumped bytes by hand, and check against the value"
                    ],
                    lookFor: ["Did each pitfall behave the way you predicted?", "Does your tolerance test pass where the == test failed?"],
                    push: "Find the smallest integer a float cannot hold, and confirm it is 16,777,217.",
                    reflect: {
                        question: "Which pitfall is most likely to bite you?",
                        options: [
                            { label: "Signed and unsigned mixing", next: "Turn on compiler warnings for sign comparison, and keep types consistent inside an expression." },
                            { label: "Floating point equality", next: "Always compare with a tolerance suited to the size of the numbers, and avoid floats for exact counting." },
                            { label: "Reading byte order", next: "Write down the byte order before decoding anything. A wrong order gives a plausible but wrong number." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Narrowing keeps the low bits, so the value wraps. Widening pads with zeros for unsigned and with the sign bit for signed.",
        "Mixing signed and unsigned converts the signed value to unsigned, so −1 < 1u is false.",
        "Floats are approximate and hold every integer exactly only up to 2^24. Compare with a tolerance, not ==.",
        "Decode a dump by byte order: on little-endian, read the bytes right to left."
    ],
    quiz: [
        {
            question: "You compare an int holding −1 with an unsigned holding 1, and the test is false. Why?",
            choices: ["The −1 was converted to unsigned", "−1 is bigger than 1", "The compiler made a mistake"],
            answer: 0,
            explanation: "Mixed operands convert to unsigned, so −1 becomes a huge number."
        },
        {
            question: "Your float counter stops increasing at 16,777,216. What is happening?",
            choices: ["It has run out of precision", "It is wrapping to zero", "The compiler stopped it"],
            answer: 0,
            explanation: "A float holds every integer exactly only up to 2^24."
        },
        {
            question: "You read the bytes E8 03 00 00 from a little-endian uint32_t. What is the value?",
            choices: ["1000", "232", "3,892,314,112"],
            answer: 0,
            explanation: "Read right to left: 0x000003E8 = 1000."
        },
        {
            question: "How do you check that two computed floats are equal?",
            choices: ["Compare the difference against a small tolerance", "Use ==", "Round both to integers"],
            answer: 0,
            explanation: "Rounding errors make exact equality unreliable."
        }
    ]
};
