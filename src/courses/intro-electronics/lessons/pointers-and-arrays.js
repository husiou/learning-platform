// Unit 4, step 2 of Intro Electronics: pointers, arrays and struct layout. Concepts and worked numbers only.
export const pointersAndArrays = {
    unit: 4,
    order: 2,
    slug: "pointers-and-arrays",
    title: "Pointers, arrays and structs",
    summary: "What a pointer holds, how adding to a pointer moves it, how arrays are laid out, and why structs have padding.",
    minutes: 60,
    sections: [
        {
            heading: "A pointer holds an address",
            blocks: [
                {
                    type: "choice", id: "pretest-pointer", pretest: true,
                    question: "Before we explain it: in C, a pointer variable is a variable whose value is...",
                    choices: [
                        "The address in memory of another object",
                        "A copy of another object's value",
                        "The size of another object"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A copy would just be another variable. A pointer is a way to refer to the original.",
                        "The size of something is given by sizeof, not by a pointer."
                    ],
                    explanation: "A pointer stores an address, the number that says where an object sits in memory."
                },
                "Every object in memory has an address: the number of its first byte. A pointer is a variable that holds such an address. Two operators go with it. The & operator gives the address of an object. The * operator, called dereferencing, goes to the address a pointer holds and reads or writes the object there.",
                {
                    type: "code",
                    text: "int n = 7;\nint *p = &n;      p holds the address of n\n*p = 9;           follows p, so n is now 9"
                },
                {
                    type: "fill", id: "addr-op",
                    question: "Which operator gives the address of a variable? (The symbol.)",
                    answers: ["&", "the & operator", "ampersand"],
                    hint: "It is the same symbol as in && but only one.",
                    explanation: "&n is the address of n. *p goes the other way: from the address to the object."
                },
                {
                    type: "choice", id: "deref-write",
                    question: "After int n = 7; int *p = &n; *p = 9; what is n?",
                    choices: ["9", "7", "The address of n"],
                    answer: 0,
                    feedback: [
                        "",
                        "The assignment went through the pointer to n itself, so n changed.",
                        "n holds a number, not an address. p is the one that holds an address."
                    ],
                    explanation: "*p is n itself, so writing 9 to *p changes n."
                }
            ]
        },
        {
            heading: "Arithmetic moves by whole elements",
            blocks: [
                "A pointer knows the type it points to. When you add 1, it moves to the next element, not the next byte. The address goes up by the size of one element: 4 bytes for a 4-byte int, 1 for a char, 8 for a double. In general, p + n is at address p + n x (element size).",
                { type: "figure", diagram: "pointer-array", caption: "An array is a row of equal elements, one after another. p + 1 is the next element, 4 bytes on." },
                {
                    type: "trace", id: "ptr-trace", finish: { step: 1, of: 1 },
                    question: "A pointer p holds address 4096. What address is p + 3 when p points to each type? The first row is done.",
                    columns: ["Type pointed to", "Element size (bytes)", "Address of p + 3"],
                    rowLabels: ["char", "int", "double"],
                    rows: [
                        ["char", "1", "4099"],
                        ["int", "4", { answer: "4108" }],
                        ["double", "8", { answer: "4120" }]
                    ],
                    hint: "Address = 4096 + 3 x element size.",
                    explanation: "int: 4096 + 3 x 4 = 4108. double: 4096 + 3 x 8 = 4120. The 3 counts elements, and the size turns it into bytes."
                },
                {
                    type: "fill", id: "a2-addr",
                    question: "An int array a starts at address 4096. What is the address of a[2]? (A number.)",
                    answers: ["4104"],
                    hint: "Each int is 4 bytes, and a[2] is two elements along.",
                    explanation: "4096 + 2 x 4 = 4104."
                }
            ]
        },
        {
            heading: "Arrays and indexing",
            blocks: [
                "An array is a row of elements of one type, stored next to each other with no gaps. The name of an array, used in an expression, stands for the address of its first element. And a[i] is just shorthand for *(a + i): move i elements along, then dereference. That is why array indexes start at 0. The first element is zero elements along.",
                "C does not check that an index is in range. a[10] on a 4-element array is undefined behaviour, which means C makes no promise at all: it might read some other variable, give garbage, crash the program, or seem to work. This is a major source of bugs and security problems.",
                {
                    type: "choice", id: "index-rule",
                    question: "What does a[3] mean, for an array a?",
                    choices: [
                        "*(a + 3): the element three places along",
                        "The third element, counting from 1",
                        "The value 3 stored in a"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The first element is a[0], so a[3] is the fourth.",
                        "Indexing picks an element. It does not say what the element holds."
                    ],
                    explanation: "a[3] is *(a + 3), the element three places past the start, which is the fourth element."
                },
                {
                    type: "choice", id: "out-of-range",
                    question: "A program reads a[10] from an array of 4 elements. What does C guarantee?",
                    choices: [
                        "Nothing: the behaviour is undefined",
                        "It stops with an error",
                        "It returns 0"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "C does not add that check. Some tools can, but the language does not.",
                        "It may return whatever happens to be in memory there."
                    ],
                    explanation: "Reading outside an array is undefined behaviour. It may give garbage, give a plausible wrong value, or crash."
                }
            ]
        },
        {
            heading: "Structs and padding",
            blocks: [
                "A struct groups fields of different types. The fields sit in order, but processors prefer a value to start at an address that is a multiple of its size (this is called alignment). So the compiler leaves gaps, called padding. On most computers a char is aligned to 1, an int to 4, and a double to 8, and a struct's total size is rounded up to a multiple of its largest alignment.",
                {
                    type: "code",
                    text: "struct A { char c; int x; char d; };   c at 0, x at 4, d at 8  ->  size 12\nstruct B { int x; char c; char d; };   x at 0, c at 4, d at 5  ->  size 8"
                },
                "The two structs have the same fields. Struct A needs 3 bytes of padding after c, and 3 more after d to reach a multiple of 4. Putting the biggest fields first removes most of the waste.",
                {
                    type: "trace", id: "layout-trace",
                    question: "Work out each layout on a typical computer (char 1 byte, int 4 bytes, double 8 bytes, each aligned to its own size).",
                    columns: ["Struct fields, in order", "Padding (bytes)", "Total size (bytes)"],
                    rowLabels: ["A", "B", "C"],
                    rows: [
                        ["char, int, char", { answer: "6" }, { answer: "12" }],
                        ["int, char, char", { answer: "2" }, { answer: "8" }],
                        ["char, double", { answer: "7" }, { answer: "16" }]
                    ],
                    hint: "Place each field at the next offset that is a multiple of its size, then round the total up to the largest alignment.",
                    explanation: "A: c@0, x@4, d@8 ends at 9, rounded up to 12, so 6 bytes of padding. B: x@0, c@4, d@5 ends at 6, rounded up to 8, so 2 bytes. C: c@0, the double must start at 8, ends at 16, so 7 bytes of padding."
                },
                {
                    type: "fill", id: "reorder-size",
                    question: "A struct holds an int, a char and a char, in that order. What is its size in bytes on a typical computer? (A number.)",
                    answers: ["8"],
                    hint: "Rows B above.",
                    explanation: "The int takes 4, the two chars take 2 more, and the total is rounded up to a multiple of 4: 8."
                }
            ]
        },
        {
            heading: "Pointers as function arguments",
            blocks: [
                "C passes arguments by value: the function gets copies. A function that changes its own parameter changes only the copy. To let a function change the caller's variable, pass its address, and the function follows the pointer. This is also how a function hands back more than one result.",
                {
                    type: "code",
                    text: "void add_one_copy(int v) { v = v + 1; }     // changes the copy only\nvoid add_one(int *p)     { *p = *p + 1; }   // changes the caller's variable\n\nint x = 4;\nadd_one_copy(x);   // x is still 4\nadd_one(&x);       // x is now 5"
                },
                {
                    type: "choice", id: "swap-by-value",
                    question: "A function void swap(int a, int b) swaps its two parameters using a temporary. After swap(x, y) is called, what are x and y in the caller?",
                    choices: [
                        "Unchanged, because the function swapped copies",
                        "Swapped, because the function ran",
                        "Both set to zero"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The function swapped its own copies. The caller never sees the change.",
                        "Nothing sets them to zero. They simply keep their values."
                    ],
                    explanation: "Parameters are copies. To swap the caller's variables the function must take pointers, void swap(int *a, int *b), and be called as swap(&x, &y)."
                },
                {
                    type: "fill", id: "out-param",
                    question: "x holds 4. After the call add_one(&x) from the code above, what does x hold? (A number.)",
                    answers: ["5"],
                    hint: "The function follows the pointer and adds 1 to the variable it points at.",
                    explanation: "5. add_one received the address of x and changed x itself. add_one_copy(x) would have left it at 4."
                }
            ]
        },
        {
            heading: "Strings are arrays of char",
            blocks: [
                "C has no string type. A string is an array of char that ends with a byte whose value is 0, written \"\\0\" and called the terminator. The text \"hello\" takes 6 bytes: the five letters and the terminator. Functions such as strlen find the end by walking along until they meet the 0, so the length does not include it, but the storage must. A string is always handled as a pointer to its first char. Each char is a small number in a code, usually ASCII: A is 65 and a is 97, so a lowercase letter is its uppercase letter plus 32.",
                {
                    type: "fill", id: "string-bytes",
                    question: "How many bytes of storage does a string of 10 characters need? (A number.)",
                    answers: ["11"],
                    hint: "Don't forget the terminator.",
                    explanation: "10 characters plus the terminating 0 is 11 bytes. Storing it in a 10-byte array writes one byte past the end, an out-of-range bug."
                },
                {
                    type: "fill", id: "ascii-math",
                    question: "The letter a has the code 97. What is the code of the letter c? (A number.)",
                    answers: ["99"],
                    hint: "Letters are in alphabetical order with consecutive codes. c is two letters after a.",
                    explanation: "97 + 2 = 99. Because the codes are in order, \"c\" - \"a\" is 2, which is a handy way to turn a letter into a position from 0."
                }
            ]
        },
        {
            heading: "Arrays decay into pointers",
            blocks: [
                "When you pass an array to a function, only the address of its first element is passed. Inside the function the parameter is just a pointer, so it no longer knows how long the array is: sizeof of the parameter is the size of a pointer (8 bytes on a 64-bit computer), not the size of the array. The function cannot work out the length for itself, so you pass the length as another argument. This is why so many C functions take a pointer and a count.",
                "Pointers into the same array can also be subtracted. The result counts elements, not bytes: if p and q are int pointers, p - q is the number of ints between them, which is the byte difference divided by the element size.",
                {
                    type: "fill", id: "pointer-difference",
                    question: "Two int pointers hold the addresses 0x1010 and 0x1000. What is the first minus the second, in elements? (A number. An int is 4 bytes.)",
                    answers: ["4"],
                    hint: "The byte difference is 0x10, which is 16. Divide by the size of an int.",
                    explanation: "16 bytes / 4 bytes per int = 4 elements. Pointer subtraction counts in elements, just as adding 1 moves by one element."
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
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Thinking p + 1 adds one byte",
                    text: "It adds one element. For an int pointer that is 4 bytes."
                },
                {
                    type: "note", title: "Using a pointer that points nowhere",
                    text: "A pointer that was never given an address holds garbage. Dereferencing it can crash the program or corrupt data. Set pointers to NULL when they point at nothing, and check before using them."
                },
                {
                    type: "note", title: "Off-by-one on the last element",
                    text: "An array of n elements has indexes 0 to n - 1. Index n is one past the end, and C will not stop you."
                },
                {
                    type: "note", title: "Adding up the field sizes to get sizeof",
                    text: "Padding makes sizeof of a struct larger than the sum of its fields, and it depends on the order of the fields."
                }
            ]
        }
    ],
    recap: [
        "A pointer holds an address. & gives the address of an object, and * follows a pointer to the object.",
        "Adding n to a pointer moves it n elements, which is n times the element size in bytes.",
        "An array is a row of equal elements. a[i] means *(a + i). C does not check the bounds, so out-of-range access is undefined behaviour.",
        "Struct fields are aligned, so the compiler adds padding. The order of the fields changes the size: char, int, char is 12 bytes and int, char, char is 8.",
        "C passes arguments by value. To let a function change the caller's variable, pass its address and dereference it in the function.",
        "A string is a char array ending in a 0 terminator, so n characters need n + 1 bytes. Letters have consecutive codes (a is 97).",
        "An array passed to a function becomes a pointer and loses its length, so pass the length too. Subtracting two pointers counts elements, not bytes."
    ],
    quiz: [
        {
            question: "What does a pointer hold?",
            choices: ["An address", "A copy of a value", "A size"],
            answer: 0,
            explanation: "It holds the address of another object."
        },
        {
            question: "What does the & operator do in &n?",
            choices: ["Gives the address of n", "Gives the value of n", "Adds n to something"],
            answer: 0,
            explanation: "&n is the address of n."
        },
        {
            question: "What does *p do?",
            choices: ["Follows the pointer to the object it points at", "Gives the address of p", "Multiplies p by the value it holds"],
            answer: 0,
            explanation: "It dereferences the pointer."
        },
        {
            question: "An int array starts at address 4096. What is the address of a[3]?",
            choices: ["4108", "4099", "4112"],
            answer: 0,
            explanation: "4096 + 3 x 4 = 4108."
        },
        {
            question: "A pointer to double (double *p) holds 4096. What is p + 3?",
            choices: ["4120", "4099", "4108"],
            answer: 0,
            explanation: "4096 + 3 x 8 = 4120."
        },
        {
            question: "What is a[i] the same as?",
            choices: ["*(a + i)", "&(a + i)", "a * i"],
            answer: 0,
            explanation: "Move i elements along, then dereference."
        },
        {
            question: "What does C guarantee when you read past the end of an array?",
            choices: ["Nothing: it is undefined behaviour", "An error message", "A value of zero"],
            answer: 0,
            explanation: "C does not check array bounds."
        },
        {
            question: "Why can a struct be bigger than the sum of its fields?",
            choices: ["Padding keeps fields aligned", "Structs always add 8 bytes", "Compilers add a hidden name"],
            answer: 0,
            explanation: "Fields are placed at aligned offsets, leaving gaps."
        },
        {
            question: "Which order of fields wastes less space: char, int, char or int, char, char?",
            choices: ["int, char, char", "char, int, char", "They are the same"],
            answer: 0,
            explanation: "8 bytes against 12."
        }
    ]
};
