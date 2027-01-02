// Unit 4, step 1 of Intro Electronics: how C stores numbers and where objects live, in the short task-first shape.
// Conversions, floating point and reading a memory dump are in the next lesson.
export const cTypesAndMemory = {
    unit: 4,
    order: 1,
    slug: "c-types-and-memory",
    format: "task",
    title: "C types and memory",
    summary: "Fixed-width integers that wrap, how bytes sit in memory, and whether an object lives in static data, on the stack or on the heap.",
    minutes: 13,
    sections: [
        {
            heading: "Fixed widths and wrapping",
            blocks: [
                "A number in a computer has a fixed number of bits, and C makes that visible. uint8_t is 8 bits, unsigned. int8_t is 8 bits signed, in two's complement. uint16_t and int16_t are 16 bits, and the 32-bit ones follow. Plain int is usually 32 bits, but C does not promise it, so programs that care about size use the fixed-width types.",
                {
                    type: "code",
                    text: "type      bits   smallest   largest\nuint8_t     8          0       255\nint8_t      8       -128       127\nuint16_t   16          0     65535\nint16_t    16     -32768     32767"
                },
                {
                    type: "fill", id: "u16-max",
                    question: "What is the largest value a uint16_t can hold? (A number.)",
                    answers: ["65535", "65,535"],
                    hint: "16 bits make 65,536 patterns, starting at 0.",
                    explanation: "2 to the power 16 is 65,536 patterns, so the values run from 0 up to 65,535."
                },
                "When a result does not fit, unsigned types wrap around like an odometer: the result is the true value minus a whole number of 2^bits. Adding 10 to a uint8_t holding 250 gives 260, which wraps to 4. Signed overflow is not defined by C, so never rely on it, although hardware usually wraps in two's complement too.",
                {
                    type: "choice", id: "unsigned-minus",
                    question: "A uint8_t holds 3 and the program stores 3 − 5 back into it. What is in the variable afterwards?",
                    choices: ["254", "-2", "0"],
                    answer: 0,
                    feedback: [
                        "",
                        "An unsigned type cannot hold a negative value. The result wraps around instead.",
                        "There is no clamping at zero. The value wraps to the top of the range."
                    ],
                    explanation: "3 − 5 is −2, which wraps to −2 + 256 = 254. Unsigned values never go negative, so going below zero ends up near the top."
                }
            ]
        },
        {
            heading: "Bytes in memory",
            blocks: [
                "Memory is a row of bytes, each with an address. A value wider than a byte takes several bytes in a row. On most computers the least significant byte goes first, at the lowest address: little-endian. Many network formats use the other order, big-endian.",
                {
                    type: "code",
                    text: "uint32_t x = 0x12345678;\n\nlittle-endian memory, low address first:  78 56 34 12\nbig-endian memory, low address first:     12 34 56 78"
                },
                {
                    type: "fill", id: "first-byte",
                    question: "A uint32_t holds 0x12345678 on a little-endian computer. What is the byte at the lowest address, in hex? (Two digits.)",
                    answers: ["78", "0x78"],
                    hint: "Little-endian puts the least significant byte first.",
                    explanation: "The least significant byte is 0x78, and it sits at the lowest address."
                }
            ]
        },
        {
            heading: "Where an object lives",
            blocks: [
                "An object's lifetime depends on where it is stored. Static data holds globals and static variables for the whole run. The stack holds a function's locals until it returns, then the space is reused. The heap holds memory from malloc until you free it.",
                { type: "figure", diagram: "c-memory-regions", caption: "A running program's memory. The stack and the heap grow towards each other." },
                "A common bug is keeping the address of a local after its function returns. The space belongs to the next call, so the address points at something else: a dangling pointer. Forgetting to free heap memory leaks it until the program ends.",
                {
                    type: "choice", id: "local-lifetime",
                    question: "A function declares int n = 5 and returns the address of n. What is wrong with using that address afterwards?",
                    choices: [
                        "n lived on the stack and is gone once the function ended",
                        "Addresses of integers cannot be returned from a function",
                        "n was freed on the heap by an earlier call"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "An address can be returned. The trouble is what it points at later.",
                        "n is a local variable, so it is on the stack and not freed by hand."
                    ],
                    explanation: "A local lives only until its function returns. After that, the address points at space that will be reused."
                },
                {
                    type: "fill", id: "where-malloc",
                    question: "Memory from malloc comes from which region? (One word.)",
                    answers: ["heap", "the heap"],
                    hint: "It stays until it is freed.",
                    explanation: "malloc gives memory from the heap, and it stays until it is freed."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-ctypes", title: "Inspect your own memory",
                    brief: "Write a small C program (or use an online compiler) that prints the size of each fixed-width type, wraps a uint8_t past 255 and below 0, and prints the bytes of a uint32_t such as 0x12345678 one at a time. Predict each output on paper first. Then write a function that returns the address of a local and see what your compiler says about it.",
                    rules: [
                        "Predict the wrapped values and the byte order before running anything",
                        "Print sizeof for the fixed-width types and the bytes of a uint32_t in order",
                        "Compare each prediction with the output, and explain any difference",
                        "Compile the dangling-address function with warnings on, and note what the compiler says"
                    ],
                    lookFor: ["Did your byte order prediction match your machine?", "Did the compiler warn about returning a local's address?"],
                    push: "Store 200 in an int8_t and print it, then explain the result using the wrap rule.",
                    reflect: {
                        question: "What surprised you?",
                        options: [
                            { label: "The byte order", next: "Most machines are little-endian. Remember that byte order only matters when you look at raw bytes or exchange data with another system." },
                            { label: "The wraparound", next: "Unsigned wrap is well defined, and signed overflow is not. Prefer unsigned types when you rely on wrapping, such as counters." },
                            { label: "The compiler warning", next: "Compilers catch many lifetime bugs if you turn warnings on. Make that the default for every program you write." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "C integers have fixed widths. Unsigned types wrap around, so 3 − 5 stored in a uint8_t becomes 254.",
        "Multi-byte values sit in memory in byte order: little-endian puts the least significant byte at the lowest address.",
        "Objects live in static data, on the stack until the function returns, or on the heap until freed. Returning a local's address is a dangling pointer."
    ],
    quiz: [
        {
            question: "A uint8_t counter holds 255 and you add 1. What does it hold now?",
            choices: ["0", "256", "-1"],
            answer: 0,
            explanation: "Unsigned values wrap, and 256 does not fit in 8 bits."
        },
        {
            question: "You read a uint32_t's bytes on a little-endian machine and see 78 56 34 12. What is the value?",
            choices: ["0x12345678", "0x78563412", "0x87654321"],
            answer: 0,
            explanation: "The first byte is the least significant, so read them right to left."
        },
        {
            question: "Your function returns a pointer to one of its local variables. What goes wrong?",
            choices: ["It points at space that is reused after return", "Nothing, locals stay forever", "The compiler frees it early"],
            answer: 0,
            explanation: "A local lives only until its function returns."
        },
        {
            question: "Which type do you use when the size must be exactly 32 bits?",
            choices: ["uint32_t", "int", "long"],
            answer: 0,
            explanation: "Only the fixed-width types promise their size."
        }
    ]
};
