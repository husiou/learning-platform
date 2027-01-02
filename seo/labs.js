// Search-friendly names for the interactive labs. Each lab page is a good landing page on its own:
// people search for the thing the lab does ("RC time constant", "two's complement overflow").
// Titles stay under about 45 characters (the site name is added after them), and descriptions are 70 to 160.
export const LAB_SEO = {
    "rc-lab": {
        title: "RC Time Constant Lab: Watch a Capacitor Charge",
        description: "Interactive RC circuit lab. Pick a resistor and a capacitor, watch the charging curve, and see what the time constant (R x C) controls."
    },
    "divider-lab": {
        title: "Voltage Divider Lab: Build One and Load It",
        description: "Build a voltage divider, hang a load on its output, and see how the output sags. A free interactive lab on loading and the 10x rule."
    },
    "opamp-lab": {
        title: "Op-Amp Gain Lab: Inverting and Non-Inverting",
        description: "Build inverting and non-inverting op-amp amplifiers, set the resistors, and see the gain, the clipping and the bandwidth. Free and interactive."
    },
    "bit-flipper": {
        title: "Binary, Decimal and Hex Lab: Flip the Bits",
        description: "Flip bits to make decimal and hexadecimal numbers and see how binary place values add up. A free interactive binary converter and practice lab."
    },
    "overflow-lab": {
        title: "Two's Complement Overflow Lab: Carry or Overflow?",
        description: "Add four-bit numbers and learn to tell carry-out from signed overflow in two's complement. A free interactive lab with instant feedback."
    },
    "ripple-add": {
        title: "Binary Addition Practice: Ripple-Carry by Hand",
        description: "Add two four-bit binary numbers one column at a time, the way a ripple-carry adder does, and check each carry. Free interactive practice."
    },
    "run-alu": {
        title: "ALU Flags Practice: Zero, Carry, Negative, Overflow",
        description: "Work out the result and the zero, negative, carry and overflow flags of four-bit ALU operations. Free interactive practice with feedback."
    },
    "truth-tables": {
        title: "Truth Table Practice: AND, OR, XOR and NOT",
        description: "Fill in the output column of truth tables for logic expressions with AND, OR, XOR and NOT. Free interactive practice with instant checking."
    },
    "latch-lab": {
        title: "SR Latch Lab: Set, Reset and Remember",
        description: "Drive an SR latch with set and reset inputs and see how a pair of gates can remember one bit. A free interactive digital logic lab."
    },
    "counter-bench": {
        title: "3-Bit Counter Lab: Clock, Enable and Reset",
        description: "Predict, then clock a 3-bit counter: count, hold, roll over and reset. A free interactive lab on registers, counters and clock edges."
    },
    "state-table": {
        title: "State Machine Table Exercise: Automatic Door",
        description: "Complete the state table of a small automatic-door finite state machine, from its diagram. A free interactive state machine exercise."
    },
    "timing-budget": {
        title: "Setup and Hold Time Lab: Find the Fastest Clock",
        description: "Find the fastest clock that still meets setup time, then fix a hold violation. A free interactive lab on timing budgets in digital circuits."
    },
    "debounce-lab": {
        title: "Button Debounce Lab: How Long Should You Wait?",
        description: "Choose how long to wait before believing a button press and see how contact bounce fools a microcontroller. A free interactive debouncing lab."
    },
    "pwm-lab": {
        title: "PWM Timer Lab: Prescaler, Top and Duty Cycle",
        description: "Set the prescaler, top value and duty cycle of a microcontroller timer and see the PWM frequency and average voltage. Free interactive lab."
    },
    "find-the-fault": {
        title: "Find the Faulty Gate in a Binary Adder",
        description: "Test inputs and probe signals to find the one broken gate in a binary adder. A free interactive digital logic debugging exercise."
    },
    "core-lab": {
        title: "CPU Cores Lab: Parallel Work and Amdahl's Law",
        description: "Find how many cores a job needs, and see why a job that cannot be split gains nothing from more cores. A free interactive lab on Amdahl's law."
    },
    "build-a-pc": {
        title: "Build a PC Lab: Pick Compatible Parts",
        description: "Pick compatible parts for a video editing PC: sockets, memory type, power and cooling. A free interactive lab on how PC parts fit together."
    },
    "processor-sorter": {
        title: "CPU or GPU? Which Processor Fits the Job",
        description: "Decide for each job whether a CPU or a GPU is the better fit, and learn why. A free interactive exercise on processor types."
    },
    "phishing": {
        title: "Spot the Phishing Email: Interactive Practice",
        description: "Practice spotting the warning signs in phishing emails: the sender, the link, the urgency. A free interactive cybersecurity exercise."
    },
    "video-cut": {
        title: "Basic Video Cut Practice: Remove Dead Air",
        description: "Practice a basic cut on a simulated video timeline and remove dead air without cutting what matters. A free interactive video editing exercise."
    },
    "tighten-pacing": {
        title: "Tighten the Pacing: Cut Pauses from a Video",
        description: "Practice tightening a talking video by cutting out pauses while keeping the rhythm natural. A free interactive video editing exercise."
    },
    "tighten-recipe": {
        title: "Tighten a Recipe Clip: Cut Pauses and Stumbles",
        description: "Apply pacing to a new clip: cut the pauses and an um from a recipe video without losing a step. A free interactive video editing exercise."
    },
    "audio-levels": {
        title: "Audio Levels Practice: Voice, Music, Background",
        description: "Practice setting the levels of a voice, music and background sound so that speech stays clear. A free interactive audio mixing exercise."
    },
    "photo-exposure": {
        title: "Photo Exposure Practice: Fix a Dark, Flat Photo",
        description: "Practice fixing a dark, flat photo with exposure and contrast, and see how each slider changes the picture. Free interactive photo editing."
    },
    "export-settings": {
        title: "Export Settings Practice for Short-Form Video",
        description: "Practice choosing export settings that fit a platform: format, resolution, frame rate and bitrate. A free interactive video export exercise."
    },
    "cut-to-the-beat": {
        title: "Cut to the Beat: Video Editing Rhythm Practice",
        description: "Practice cutting a video to the beat: press Cut as each beat arrives and see if you were early, late or on it. Free interactive editing practice."
    },
    "fix-and-time-captions": {
        title: "Fix and Time Auto-Captions: Interactive Practice",
        description: "Practice fixing auto-captions: correct mistakes, cut filler words, and break and time each caption so it can be read. Free interactive editing practice."
    }
};
