// Unit 4, step 1 of Intro Electronics: how C stores numbers and where objects live. Concepts and worked
// numbers only; the learner's own inspection programs and compiler experiments are for the unit project.
export const cTypesAndMemory = {
    unit: 4,
    order: 1,
    slug: "c-types-and-memory",
    title: "C types and memory",
    summary: "Fixed-width integers that wrap, how bytes sit in memory, and whether an object lives in static data, on the stack or on the heap.",
    minutes: 60,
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
                        "Its numbers are stored using fewer bits than usual",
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
            heading: "Changing type: narrowing, widening and mixing",
            blocks: [
                "Numbers are often converted from one type to another, and each direction has its own rule. Narrowing to a smaller type keeps only the low bits, so the value wraps: 300 stored in a uint8_t becomes 300 - 256 = 44. Widening to a larger type keeps the value, but how the new top bits are filled depends on the source: an unsigned value is padded with zeros (zero extension), and a signed value is padded with copies of its sign bit (sign extension), so that a negative number stays negative. The byte 0xFF is 255 as a uint8_t but -1 as an int8_t, and widening each to 16 bits gives 0x00FF (255) and 0xFFFF (-1).",
                "The most dangerous case is mixing signed and unsigned in one expression. C converts the signed value to unsigned first. So with int a = -1 and unsigned b = 1, the test a < b converts a to 4,294,967,295 and is false. The fix is to keep the types the same, or to compare after an explicit cast.",
                {
                    type: "trace", id: "convert-trace",
                    question: "Give the value after each conversion, as a decimal number.",
                    columns: ["Conversion", "Result"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["300 stored in a uint8_t", { answer: "44" }],
                        ["200 stored in an int8_t", { answer: "-56" }],
                        ["int8_t -1 widened to a uint16_t", { answer: "65535" }],
                        ["uint8_t 200 widened to an int16_t", { answer: "200" }]
                    ],
                    hint: "Narrowing keeps the low bits. Widening a signed value copies the sign bit, so -1 becomes all 1s, 0xFFFF.",
                    explanation: "300 - 256 = 44 and 200 - 256 = -56. A signed -1 widened to 16 bits is 0xFFFF, which read as unsigned is 65535, while an unsigned 200 gets zeros on top and stays 200."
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
                    explanation: "Mixed signed and unsigned operands are both converted to unsigned. -1 becomes 0xFFFFFFFF, far above 1, so the test is false."
                }
            ]
        },
        {
            heading: "Floating point is not exact",
            blocks: [
                "The types so far hold whole numbers exactly. Floating point holds a wide range of values, but only approximately. A 32-bit float has 1 sign bit, 8 exponent bits and 23 fraction bits, which gives about 7 significant decimal digits. A 64-bit double has 11 exponent bits and 52 fraction bits, about 15 to 16 digits. Most decimal fractions, 0.1 among them, have no exact binary form, just as 1/3 has no exact decimal form, so a float holds the nearest one it can: 0.1 becomes about 0.1000000015.",
                "Precision also runs out for large numbers. A float has 24 bits of precision in all, counting the hidden leading 1, so it can represent every integer only up to 2^24 = 16,777,216. Past that, the gaps between neighbours grow to 2, and adding 1 to 16,777,216 changes nothing. Two consequences follow. Never test floats for exact equality, since 0.1 + 0.2 is not quite 0.3: compare the difference against a small tolerance. And never use a float as a loop counter or an exact count.",
                {
                    type: "fill", id: "float-limit",
                    question: "A float has 24 bits of precision. What is the largest integer N such that every whole number from 0 to N can be stored exactly? Give it as a power of two, such as 2^10. (Write 2^ and the exponent.)",
                    answers: ["2^24", "2**24", "16777216"],
                    hint: "24 bits can hold the integers up to 2 to the power 24.",
                    explanation: "2^24 = 16,777,216. At 16,777,217 a float has no room for the last bit, so it rounds to 16,777,216 or 16,777,218."
                },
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
                    explanation: "Rounding errors are tiny but real, so equal-in-theory results can differ in the last bit. Compare with a tolerance that suits the size of the numbers."
                }
            ]
        },
        {
            heading: "Reading a memory dump",
            blocks: [
                "Debuggers and tools show memory as a row of bytes in hexadecimal, in increasing address order, and you will need to turn them back into numbers. On a little-endian machine, the first byte is the least significant, so you read the bytes right to left. The four bytes E8 03 00 00 hold a uint32_t whose value is 0x000003E8, which is 3 x 256 + 232 = 1000. The same two bytes 00 01 are 0x0100 = 256 as a little-endian uint16_t but 0x0001 = 1 as a big-endian one, which is exactly the confusion that arises when sending numbers between computers, and why network protocols fix a byte order (network byte order is big-endian).",
                {
                    type: "trace", id: "dump-trace",
                    question: "Each row shows bytes in increasing address order. Decode them as a decimal number, using the byte order and width given.",
                    columns: ["Bytes", "Type and order", "Value"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["E8 03 00 00", "uint32_t, little-endian", { answer: "1000" }],
                        ["00 01", "uint16_t, little-endian", { answer: "256" }],
                        ["00 01", "uint16_t, big-endian", { answer: "1" }]
                    ],
                    hint: "Little-endian: reverse the bytes before reading. E8 03 00 00 reversed is 00 00 03 E8.",
                    explanation: "0x03E8 = 1000. For the 2-byte rows the same bytes give 0x0100 = 256 read as little-endian and 0x0001 = 1 read as big-endian."
                },
                {
                    type: "fill", id: "int16-bytes",
                    question: "On a little-endian machine, an int16_t holds -2. Its bytes in memory are FE and one other byte. Which is the first byte (the lowest address), as two hex digits? (Such as 3A.)",
                    answers: ["FE", "fe"],
                    hint: "-2 in 16 bits is 0xFFFE. The least significant byte comes first.",
                    explanation: "-2 is 0xFFFE. The least significant byte, FE, is at the lowest address, followed by FF, so memory shows FE FF."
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
        "Static data lives for the whole run, stack variables until the function returns, and heap memory until freed. Using an object after its lifetime is a bug.",
        "Narrowing keeps the low bits, widening pads with zeros (unsigned) or the sign bit (signed), and mixing signed with unsigned converts to unsigned, so -1 < 1u is false.",
        "Floats are approximate: 0.1 has no exact binary form, a float counts integers exactly only up to 2^24, and results should be compared with a tolerance, not ==.",
        "Read a dump as bytes in address order: little-endian means the first byte is the least significant, so reverse the bytes before reading the number."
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
            choices: ["The variable is gone once the function returns", "Addresses cannot be returned from functions", "It makes the variable bigger in memory"],
            answer: 0,
            explanation: "The address then points at space that has been reused."
        }
    ]
};
