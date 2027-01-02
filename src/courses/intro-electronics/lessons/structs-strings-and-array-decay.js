// Unit 4, step 4 of Intro Electronics: struct padding, strings and array decay, in the short task-first shape.
export const structsStringsAndArrayDecay = {
    unit: 4,
    order: 4,
    slug: "structs-strings-and-array-decay",
    format: "task",
    title: "Structs, strings and array decay",
    summary: "Why structs have padding, how a string is a char array with a terminator, and why an array passed to a function loses its length.",
    minutes: 12,
    sections: [
        {
            heading: "Structs and padding",
            blocks: [
                "A struct groups fields of different types, in order. Processors prefer a value to start at an address that is a multiple of its size (alignment), so the compiler leaves gaps called padding. Typically a char is aligned to 1, an int to 4 and a double to 8, and the struct's size is rounded up to its largest alignment.",
                {
                    type: "code",
                    text: "struct A { char c; int x; char d; };   c at 0, x at 4, d at 8  ->  size 12\nstruct B { int x; char c; char d; };   x at 0, c at 4, d at 5  ->  size 8"
                },
                "Both have the same fields. A needs 3 bytes of padding after c and 3 more after d. Putting the biggest fields first removes most of the waste.",
                {
                    type: "fill", id: "layout-fill",
                    question: "A struct holds a char and then a double. What is its size in bytes on a typical computer? (A number.)",
                    answers: ["16"],
                    hint: "The double must start at a multiple of 8.",
                    explanation: "The char is at 0, the double must start at 8 and ends at 16, so the size is 16 with 7 bytes of padding."
                },
                {
                    type: "fill", id: "reorder-size",
                    question: "A struct holds an int, a char and a char, in that order. What is its size in bytes? (A number.)",
                    answers: ["8"],
                    hint: "Total 6, then round up to a multiple of 4.",
                    explanation: "The int takes 4, the two chars take 2 more, and the total is rounded up to a multiple of 4: 8."
                }
            ]
        },
        {
            heading: "Strings and decay",
            blocks: [
                "C has no string type. A string is an array of char that ends with a byte of value 0, the terminator. \"hello\" takes 6 bytes: five letters and the terminator. Functions like strlen walk until they meet the 0, so the length does not count it, but the storage must. Letter codes are in order, so a is 97 and c is 99.",
                {
                    type: "fill", id: "string-bytes",
                    question: "How many bytes of storage does a string of 10 characters need? (A number.)",
                    answers: ["11"],
                    hint: "Don't forget the terminator.",
                    explanation: "10 characters plus the terminating 0 is 11 bytes. Storing it in a 10-byte array writes one byte past the end."
                },
                "When you pass an array to a function, only the address of its first element goes. Inside, the parameter is just a pointer, so it no longer knows the length, and sizeof gives the pointer's size. Pass the length as another argument. Subtracting two pointers into the same array counts elements, not bytes.",
                {
                    type: "fill", id: "pointer-difference",
                    question: "Two int pointers hold the addresses 0x1010 and 0x1000. What is the first minus the second, in elements? (A number. An int is 4 bytes.)",
                    answers: ["4"],
                    hint: "The byte difference is 16.",
                    explanation: "16 bytes / 4 bytes per int = 4 elements."
                },
                {
                    type: "choice", id: "array-parameter",
                    question: "A function void show(int a[], int n) is called with an array of 10 ints. Why is n needed?",
                    choices: [
                        "The function receives only an address and cannot tell how long the array is",
                        "The array is copied into the function, and n says how many are copied",
                        "C needs n to allocate memory for the parameter"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Arrays are not copied. Only the address of the first element is passed.",
                        "No memory is allocated for it. The parameter is just a pointer."
                    ],
                    explanation: "Passing an array passes a pointer, and a pointer carries no length. The length has to be handed over separately."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-structs", title: "Measure the waste",
                    brief: "Write a C program that prints sizeof for a struct with a char, an int and a char, then the same fields reordered, and the offset of each field with offsetof. Predict the numbers first. Then write your own strlen that walks to the terminator, show that sizeof of an array parameter is the pointer's size, and pass the length properly.",
                    rules: [
                        "Predict the size and the field offsets of both structs before running",
                        "Print sizeof and offsetof and compare with your prediction",
                        "Write your own strlen and test it on a few strings",
                        "Show sizeof inside a function that takes an array, and explain the result"
                    ],
                    lookFor: ["Does the reordered struct come out smaller?", "Does your strlen agree with the library version?"],
                    push: "Store a string in an array that is exactly too small, and see what your sanitizer reports.",
                    reflect: {
                        question: "What was the most surprising result?",
                        options: [
                            { label: "How much padding there was", next: "Padding is invisible until you measure it. For large arrays of structs, ordering fields can save real memory." },
                            { label: "sizeof gave the pointer's size", next: "Arrays lose their length when passed. Always pass the length, or use a struct that carries it." },
                            { label: "The terminator", next: "Every string function depends on the 0 at the end. Forgetting room for it is a classic out-of-range bug." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Structs have padding so that each field starts at a multiple of its alignment. Ordering biggest fields first wastes the least.",
        "A string is a char array ending in a 0 terminator, so n characters need n + 1 bytes.",
        "An array passed to a function becomes a pointer and loses its length. Pass the length separately. Pointer subtraction counts elements."
    ],
    quiz: [
        {
            question: "You reorder a struct's fields from char, int, char to int, char, char. What happens to its size?",
            choices: ["It shrinks from 12 to 8", "It stays 12", "It grows"],
            answer: 0,
            explanation: "Putting the larger field first removes the padding between the fields."
        },
        {
            question: "You store a 10-character string in a 10-byte array. What goes wrong?",
            choices: ["The terminator is written past the end", "Nothing, it fits", "The string loses a letter"],
            answer: 0,
            explanation: "A string needs one extra byte for the terminator."
        },
        {
            question: "Inside a function that takes int a[], sizeof(a) gives 8. Why?",
            choices: ["The parameter is a pointer", "The array has 8 elements", "ints are 8 bytes"],
            answer: 0,
            explanation: "Arrays decay to pointers when passed, so the length is lost."
        },
        {
            question: "Two int pointers into one array are 16 bytes apart. What does their difference give?",
            choices: ["4", "16", "64"],
            answer: 0,
            explanation: "Pointer subtraction counts elements, and 16 / 4 = 4."
        }
    ]
};
