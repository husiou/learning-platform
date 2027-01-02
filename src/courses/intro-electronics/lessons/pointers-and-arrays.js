// Unit 4, step 3 of Intro Electronics: pointers, pointer arithmetic, arrays and passing by address, in the short task-first shape.
// Structs, strings and array decay are in the next lesson.
export const pointersAndArrays = {
    unit: 4,
    order: 3,
    slug: "pointers-and-arrays",
    format: "task",
    title: "Pointers and arrays",
    summary: "A pointer holds an address, adding to it moves by whole elements, an array is a row of elements, and a pointer argument lets a function change the caller's variable.",
    minutes: 13,
    sections: [
        {
            heading: "A pointer holds an address",
            blocks: [
                "Every object in memory has an address: the number of its first byte. A pointer is a variable that holds one. The & operator gives the address of an object. The * operator, dereferencing, goes to the address a pointer holds and reads or writes the object there.",
                {
                    type: "code",
                    text: "int n = 7;\nint *p = &n;      p holds the address of n\n*p = 9;           follows p, so n is now 9"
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
            heading: "Arithmetic and arrays",
            blocks: [
                "A pointer knows the type it points to. Adding 1 moves it to the next element, not the next byte, so p + n is at address p + n × (element size): 4 bytes for an int, 1 for a char, 8 for a double. An array is a row of equal elements with no gaps, and a[i] is shorthand for *(a + i). That is why indexes start at 0.",
                { type: "figure", diagram: "pointer-array", caption: "An array is a row of equal elements, one after another. p + 1 is the next element, 4 bytes on." },
                {
                    type: "fill", id: "a2-addr",
                    question: "An int array a starts at address 4096. What is the address of a[2]? (A number.)",
                    answers: ["4104"],
                    hint: "4096 + 2 × 4.",
                    explanation: "4096 + 2 × 4 = 4104."
                },
                {
                    type: "fill", id: "ptr-double",
                    question: "A pointer to double holds address 4096. What address is p + 3? (A number.)",
                    answers: ["4120"],
                    hint: "A double is 8 bytes.",
                    explanation: "4096 + 3 × 8 = 4120. The 3 counts elements, and the size turns it into bytes."
                },
                "C does not check that an index is in range. Reading a[10] on a 4-element array is undefined behaviour: C promises nothing, so it may give garbage, crash, or seem to work.",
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
                    explanation: "Reading outside an array is undefined behaviour. It may give garbage, a plausible wrong value, or a crash."
                }
            ]
        },
        {
            heading: "Pointers as function arguments",
            blocks: [
                "C passes arguments by value, so a function gets copies. To let a function change the caller's variable, pass its address. This is also how a function hands back more than one result.",
                {
                    type: "code",
                    text: "void add_one_copy(int v) { v = v + 1; }     // changes the copy only\nvoid add_one(int *p)     { *p = *p + 1; }   // changes the caller's variable\n\nint x = 4;\nadd_one_copy(x);   // x is still 4\nadd_one(&x);       // x is now 5"
                },
                {
                    type: "choice", id: "swap-by-value",
                    question: "A function void swap(int a, int b) swaps its two parameters using a temporary. After swap(x, y), what are x and y in the caller?",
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
                    question: "x holds 4. After add_one(&x) from the code above, what does x hold? (A number.)",
                    answers: ["5"],
                    hint: "add_one received the address of x.",
                    explanation: "5. add_one changed x itself. add_one_copy(x) would have left it at 4."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-pointers", title: "Walk an array with pointers",
                    brief: "Write a C program with an int array of five values. Print each element's address with %p and confirm they are 4 bytes apart. Walk the array with a pointer instead of an index, and write a function that takes a pointer and a length and doubles every element. Then write a swap that works, and a broken one that swaps copies, and show the difference.",
                    rules: [
                        "Print the addresses of the elements and check the spacing equals sizeof(int)",
                        "Walk the array with a pointer and *(p + i), and compare with a[i]",
                        "Write a function that modifies the array through a pointer and a length",
                        "Write a working swap and a broken one, and show both results"
                    ],
                    lookFor: ["Are the printed addresses exactly sizeof(int) apart?", "Does your broken swap leave the caller's variables alone?"],
                    push: "Deliberately read one element past the end and see what your compiler or a tool like a sanitizer says.",
                    reflect: {
                        question: "What clicked for you?",
                        options: [
                            { label: "Pointer arithmetic moves by elements", next: "Adding to a pointer scales by the type's size. Keep that in mind when you cast a pointer to another type, because the step changes." },
                            { label: "Why the broken swap fails", next: "Copies are the default in C. Whenever a function must change the caller's data, pass an address." },
                            { label: "Out-of-range reads", next: "Undefined behaviour can look harmless. Turn on sanitizers while you test, and always track the length alongside the array." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A pointer holds an address. & gives the address of an object, and * follows the pointer to read or write it.",
        "Adding n to a pointer moves n whole elements: address + n × element size. a[i] is *(a + i), and C does not check the range.",
        "Arguments are passed by value. To change the caller's variable, pass its address."
    ],
    quiz: [
        {
            question: "Your function doubles its int parameter, but the caller's variable does not change. Why?",
            choices: ["The function changed a copy", "Doubling does not work on ints", "The compiler skipped it"],
            answer: 0,
            explanation: "C passes by value, so pass a pointer to change the caller's variable."
        },
        {
            question: "An int pointer holds 1000. What is the address of p + 2 on a machine with 4-byte ints?",
            choices: ["1008", "1002", "1016"],
            answer: 0,
            explanation: "1000 + 2 × 4 = 1008."
        },
        {
            question: "You read a[7] on an array of 5 ints and the program seems to work. What should you conclude?",
            choices: ["It was undefined behaviour, so it is still a bug", "It is fine, since it worked", "The array is bigger than declared"],
            answer: 0,
            explanation: "Undefined behaviour can look harmless, and it is still wrong."
        },
        {
            question: "What does a[3] mean?",
            choices: ["*(a + 3)", "The third element, counting from 1", "The value 3"],
            answer: 0,
            explanation: "It is the element three places past the start."
        }
    ]
};
