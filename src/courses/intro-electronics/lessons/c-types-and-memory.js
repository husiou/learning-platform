// Unit 4, step 1 of Intro Electronics: how C stores numbers and where objects live. Concepts and worked
// numbers only; the learner's own inspection programs and compiler experiments are for the unit project.
export const cTypesAndMemory = {
    unit: 4,
    order: 1,
    slug: "c-types-and-memory",
    title: "C types and memory",
    summary: "Fixed-width integers that wrap, how bytes sit in memory, and whether an object lives in static data, on the stack or on the heap.",
    minutes: 45,
    sections: [
        {
            heading: "Fixed widths",
            blocks: [
                {
                    type: "choice", id: "pretest-width", pretest: true,
                    question: "Before we explain it: a variable is stored in 8 bits, and treated as a plain non-negative number. How many different values can it hold?",
                    choices: ["256", "8", "255 million"],
                    answer: 0,
                    feedback: [
                        "",
                        "8 is the number of bits, not the number of values. Each extra bit doubles the count.",
                        "Far too many. Eight bits can make only a few hundred patterns."
                    ],
                    explanation: "Eight bits make 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns, so values 0 to 255."
                },
                "In Unit 1 you saw that a number in a computer has a fixed number of bits. C makes that visible. A variable of type uint8_t is 8 bits, unsigned (no negatives). int8_t is 8 bits signed, using two's complement. uint16_t and int16_t are 16 bits, uint32_t and int32_t are 32. The plain int type is usually 32 bits, but the language does not promise it, which is why programs that care about size use the fixed-width names.",
                {
                    type: "code",
                    text: "type      bits   smallest   largest\nuint8_t     8          0       255\nint8_t      8       -128       127\nuint16_t   16          0     65535\nint16_t    16     -32768     32767"
                },
                {
                    type: "fill", id: "u16-max",
                    question: "What is the largest value a uint16_t can hold? (A number.)",
                    answers: ["65535", "65,535"],
                    hint: "16 bits make 65,536 patterns, starting from 0.",
                    explanation: "2 to the power 16 is 65,536 patterns, so the values run from 0 up to 65,535."
                }
            ]
        },
        {
            heading: "Running off the end",
            blocks: [
                "What happens when a result does not fit? For unsigned types, C promises it wraps around, like an odometer rolling over. The result is the true value minus a whole number of 2^bits, so it lands back in range. Adding 10 to a uint8_t that holds 250 gives 260, which does not fit in 8 bits, so it wraps to 260 - 256 = 4.",
                "Signed types behave differently in the language. Overflowing signed arithmetic is not defined by C at all, so you must not rely on any answer. What ordinary hardware does is the same wraparound in two's complement, and converting an out-of-range number to a signed type usually gives the wrapped value. The traces here show that usual result, but the C standard leaves it open.",
                {
                    type: "trace", id: "wrap-trace", finish: { step: 1, of: 1 },
                    question: "What is stored after each assignment? The first two rows are done. Remember the wrap: subtract (or add) whole multiples of 2^bits until the value fits.",
                    columns: ["Statement", "Type", "Stored value"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["x = 250 + 10", "uint8_t", "4"],
                        ["x = 3 - 5", "uint8_t", "254"],
                        ["x = 65535 + 1", "uint16_t", { answer: "0" }],
                        ["x = 200 (usual result)", "int8_t", { answer: "-56" }],
                        ["x = 128 (usual result)", "int8_t", { answer: "-128" }]
                    ],
                    hint: "For int8_t, values from 128 up wrap to negative: subtract 256. For uint16_t, 65536 wraps to 0.",
                    explanation: "65535 + 1 = 65536, which is 2^16, so it wraps to 0. For int8_t, 200 - 256 = -56 and 128 - 256 = -128."
                },
                {
                    type: "choice", id: "unsigned-minus",
                    question: "In C, a uint8_t holds 3 and the program stores 3 - 5 back into it. What is in the variable afterwards?",
                    choices: ["254", "-2", "0"],
                    answer: 0,
                    feedback: [
                        "",
                        "An unsigned type cannot hold a negative value. The result wraps around instead.",
                        "There is no clamping at zero. The value wraps to the top of the range."
                    ],
                    explanation: "3 - 5 is -2, which wraps to -2 + 256 = 254. Unsigned values never go negative, so subtraction that goes below zero ends up near the top."
                }
            ]
        },
        {
            heading: "Bytes in memory",
            blocks: [
                "Memory is a row of bytes, each with an address. A value wider than a byte takes several bytes in a row. The order matters. On most computers today, the least significant byte goes first, at the lowest address. That is called little-endian. The other order, most significant first, is big-endian, and is used in many network formats.",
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
                },
                {
                    type: "choice", id: "endian-meaning",
                    question: "What does it mean that a computer is little-endian?",
                    choices: [
                        "A multi-byte number's least significant byte is stored at the lowest address",
                        "Its numbers are stored smaller than on other machines",
                        "It stores the bits in reverse order inside each byte"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Byte order does not change how big a number is, only how its bytes are laid out.",
                        "Byte order is about the order of bytes. The bits inside a byte are not rearranged."
                    ],
                    explanation: "Little-endian starts with the least significant byte. The value is the same either way. Only the layout differs."
                }
            ]
        },
        {
            heading: "Where an object lives",
            blocks: [
                "Every object in a C program has a lifetime, decided by where it is stored. There are three main places.",
                {
                    type: "list",
                    items: [
                        "Static data: global variables and variables marked static. They exist for the whole run of the program.",
                        "The stack: local variables inside a function. They exist until the function returns, and then their space is reused.",
                        "The heap: memory you ask for with malloc. It exists until you free it, whatever function you are in."
                    ]
                },
                { type: "figure", diagram: "c-memory-regions", caption: "A running program's memory. The stack and the heap grow towards each other." },
                "A common bug is keeping an address of a local variable after its function returns. The space is still there, but it belongs to the next function call, so the address points at something else. This is a dangling pointer. A related bug is forgetting to free heap memory, which leaks until the program ends.",
                {
                    type: "choice", id: "local-lifetime",
                    question: "A function declares a local variable int n = 5, and returns the address of n. What is wrong with using that address afterwards?",
                    choices: [
                        "n lived on the stack and is gone once the function returned",
                        "Addresses of integer variables cannot be returned at all",
                        "n was already freed on the heap by the caller"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "An address can be returned. The trouble is what it points at later.",
                        "n is a local variable, so it is on the stack and not freed by hand."
                    ],
                    explanation: "A local lives only until its function returns. After that, the address points at space that will be reused, so reading it gives unreliable data."
                },
                {
                    type: "fill", id: "where-malloc",
                    question: "Memory from malloc comes from which region? (One word.)",
                    answers: ["heap", "the heap"],
                    hint: "Not the stack, and not static data.",
                    explanation: "malloc gives memory from the heap, and it stays until it is freed."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Assuming int is 32 bits",
                    text: "It usually is, but C does not promise it. If the size matters, use uint32_t or int32_t."
                },
                {
                    type: "note", title: "Expecting unsigned values to go negative",
                    text: "They wrap around instead. For an unsigned int, 3 - 5 is a very large positive number (4,294,967,294), which is a classic source of bugs: the loop for (unsigned i = n; i >= 0; i--) never ends, because i can never be negative."
                },
                {
                    type: "note", title: "Relying on signed overflow",
                    text: "The usual wraparound is not guaranteed by the language. Code that depends on it can break when the compiler optimizes."
                },
                {
                    type: "note", title: "Mixing up byte order and bit order",
                    text: "Endianness is about the order of bytes in memory. Within a byte, the bits are not rearranged."
                },
                {
                    type: "note", title: "Returning the address of a local variable",
                    text: "The variable disappears when the function returns. Return a value, or use memory that outlives the call."
                }
            ]
        }
    ],
    recap: [
        "C integers have a fixed width. uint8_t is 0 to 255, int8_t is -128 to 127, and uint16_t is 0 to 65535. Plain int is usually 32 bits but not guaranteed.",
        "Unsigned arithmetic wraps around (3 - 5 in a uint8_t is 254). Signed overflow is not defined by C, even though hardware usually wraps.",
        "Multi-byte values occupy consecutive bytes. Little-endian stores the least significant byte first, so 0x12345678 sits as 78 56 34 12.",
        "Static data lives for the whole run, stack variables until the function returns, and heap memory until freed. Using an object after its lifetime is a bug."
    ],
    quiz: [
        {
            question: "How many values can an 8-bit unsigned variable hold?",
            choices: ["256", "255", "128"],
            answer: 0,
            explanation: "Values 0 to 255 is 256 values."
        },
        {
            question: "What is the range of an int8_t?",
            choices: ["-128 to 127", "0 to 255", "-127 to 128"],
            answer: 0,
            explanation: "Two's complement in 8 bits gives -128 to 127."
        },
        {
            question: "A uint8_t holds 250 and 10 is added and stored back. What is stored?",
            choices: ["4", "260", "255"],
            answer: 0,
            explanation: "260 wraps around: 260 - 256 = 4."
        },
        {
            question: "A uint16_t holds 65535 and 1 is added. What is stored?",
            choices: ["0", "65536", "1"],
            answer: 0,
            explanation: "65536 does not fit, and wraps to 0."
        },
        {
            question: "Converting 200 to an int8_t usually gives what?",
            choices: ["-56", "200", "127"],
            answer: 0,
            explanation: "200 - 256 = -56 on usual hardware."
        },
        {
            question: "A uint32_t holds 0x12345678 on a little-endian computer. Which byte is at the lowest address?",
            choices: ["78", "12", "34"],
            answer: 0,
            explanation: "Little-endian stores the least significant byte first."
        },
        {
            question: "Where does a local variable inside a function live?",
            choices: ["On the stack", "On the heap", "In the code"],
            answer: 0,
            explanation: "Locals are on the stack and last until the function returns."
        },
        {
            question: "Which memory is kept until you call free?",
            choices: ["Heap memory from malloc", "Stack variables", "Static data"],
            answer: 0,
            explanation: "The heap is managed by hand."
        },
        {
            question: "Why is returning the address of a local variable a bug?",
            choices: ["The variable is gone after the function returns", "Addresses cannot be returned from a function", "It makes the variable bigger in memory"],
            answer: 0,
            explanation: "The address then points at space that has been reused."
        }
    ]
};
