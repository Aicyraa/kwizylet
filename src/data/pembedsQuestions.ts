import type { DeckMeta, QuizQuestion } from '../types/quiz';

export const DECKS: DeckMeta[] = [
  { id: 'all', shortLabel: 'All', label: 'All Topics (Weeks 1–6)' },
  { id: 'week-1', shortLabel: 'Wk 1', label: 'Week 1: Intro to Robotics' },
  { id: 'week-2', shortLabel: 'Wk 2', label: 'Week 2: Arduino Board' },
  { id: 'week-3', shortLabel: 'Wk 3', label: 'Week 3: Embedded Systems' },
  { id: 'week-4-5', shortLabel: 'Wk 4-5', label: 'Week 4–5: 7-Segment Display' },
  { id: 'week-6', shortLabel: 'Wk 6', label: 'Week 6: Ultrasonic & LED' },
  { id: 'custom', shortLabel: 'Custom', label: 'Custom Cards' },
];

export const PEMBEDS_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // WEEK 1: INTRODUCTION TO ROBOTICS (10 Questions)
  // =========================================================
  {
    id: 'w1-q1',
    deckId: 'week-1',
    type: 'multiple-choice',
    prompt: 'How does the lecture distinguish a "Robot" from "Robotics"?',
    hint: 'One is the physical/programmable machine; the other is the interdisciplinary field of study.',
    choices: [
      'A robot is a re-programmable, multifunctional manipulator; robotics is the art and knowledge base of designing, applying, and using robots.',
      'A robot is always humanoid; robotics only covers mechanical engineering.',
      'A robot is software-only; robotics refers strictly to hardware assembly.',
      'A robot must be fully autonomous; robotics refers only to remote-controlled machines.',
    ],
    correctIndex: 0,
    explanation:
      'A robot is a re-programmable, multifunctional manipulator designed to move materials, parts, tools, or devices through variable programmed motions. Robotics is the interdisciplinary art, knowledge base, and know-how of designing, applying, and using robots.',
  },
  {
    id: 'w1-q2',
    deckId: 'week-1',
    type: 'identification',
    prompt: 'Who introduced the word "robot" to the public in the 1920 play R.U.R. (Rossum\'s Universal Robots)?',
    hint: 'A Czech writer whose 1920 play was about a factory making artificial workers.',
    answers: ['Karel Capek', 'Capek', 'Karel Čapek', 'Čapek'],
    explanation:
      'Czech writer Karel Capek introduced the word "robot" in his 1920 play R.U.R. (Rossum\'s Universal Robots).',
  },
  {
    id: 'w1-q3',
    deckId: 'week-1',
    type: 'identification',
    prompt: 'What does the Czech word "Robota" (from which "robot" originated) mean?',
    hint: 'Think of compulsory manual labor without pay.',
    answers: ['Worker', 'Labor', 'Compulsory labor', 'Forced labor', 'Compulsory manual work', 'Manual labor'],
    explanation:
      '"Robota" means worker—specifically labor doing compulsory manual work without receiving remuneration.',
  },
  {
    id: 'w1-q4',
    deckId: 'week-1',
    type: 'identification',
    prompt: 'Who accidentally coined the word "robotics" in the 1940s?',
    hint: 'Russian-born American scientist and science fiction writer who also wrote the Three Laws.',
    answers: ['Isaac Asimov', 'Asimov'],
    explanation:
      'Isaac Asimov (1920–1992), a Russian-born American scientist and science fiction writer, coined the term "robotics" in the 1940s.',
  },
  {
    id: 'w1-q5',
    deckId: 'week-1',
    type: 'multiple-choice',
    prompt: 'According to Asimov\'s Three Laws of Robotics, what happens if a human order conflicts with Law 1 (not harming a human)?',
    hint: 'Higher-order laws always take priority.',
    choices: [
      'The robot must prioritize Law 1 and refuse to harm a human.',
      'The robot must obey the human order under Law 2.',
      'The robot must prioritize Law 3 to protect its own existence first.',
      'The robot shuts down permanently without checking Law 1.',
    ],
    correctIndex: 0,
    explanation:
      'Law 1 is highest: a robot may not injure a human or allow one to come to harm. Law 2 (obey human orders) applies except where orders conflict with a higher-order law.',
  },
  {
    id: 'w1-q6',
    deckId: 'week-1',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Characteristics of Robotics.',
    hint: 'Think of how a robot perceives, acts, stays powered, and decides.',
    items: [
      { label: 'Sensing', aliases: ['Sense', 'Sensors'] },
      { label: 'Movement', aliases: ['Move', 'Motion'] },
      { label: 'Energy', aliases: ['Power'] },
      { label: 'Intelligence', aliases: ['Smarts', 'AI'] },
    ],
    requiredCount: 4,
    explanation:
      'The four characteristics of robotics are Sensing (sense surroundings), Movement (move around its environment), Energy (have power), and Intelligence (some kind of "smarts").',
  },
  {
    id: 'w1-q7',
    deckId: 'week-1',
    type: 'enumeration',
    prompt: 'Enumerate the "4 Ds" — the ideal tasks for robots.',
    hint: 'All four words start with the letter D.',
    items: [
      { label: 'Dirty' },
      { label: 'Dangerous' },
      { label: 'Dull' },
      { label: 'Difficult' },
    ],
    requiredCount: 4,
    explanation:
      'Robots are ideal for Dirty (hazardous/unsanitary), Dangerous (high-risk like bomb disposal), Dull (repetitive/monotonous), and Difficult (high-precision/endurance) tasks.',
  },
  {
    id: 'w1-q8',
    deckId: 'week-1',
    type: 'multiple-choice',
    prompt: 'When comparing Rolling Robots and Walking Robots, which statement is accurate?',
    hint: 'Wheels work best on flat surfaces; legs handle rough ground.',
    choices: [
      'Rolling robots are only useful in flat areas; walking robots are used on rocky terrain and usually have 6 or more legs (at least 4).',
      'Rolling robots are designed for rocky terrain; walking robots always have exactly 2 legs.',
      'Walking robots are faster than rolling robots on flat floors.',
      'Both rolling and walking robots are classified as stationary robots.',
    ],
    correctIndex: 0,
    explanation:
      'Rolling robots use wheels and are mainly useful on flat areas. Walking robots use legs for rocky terrain—most have at least 4 legs, and usually 6 or more.',
  },
  {
    id: 'w1-q9',
    deckId: 'week-1',
    type: 'identification',
    prompt: 'Which type of robot exists only as software programs inside a computer (e.g., AI chatbots, stock trading bots)?',
    hint: 'They do not exist in physical form.',
    answers: ['Virtual Robots', 'Virtual Robot', 'Virtual'],
    explanation:
      'Virtual Robots are software-based robots (programs/building blocks of software inside a computer) that perform tasks in digital environments rather than physical ones.',
  },
  {
    id: 'w1-q10',
    deckId: 'week-1',
    type: 'enumeration',
    prompt: 'Name any 5 of the 7 Types of Robots covered in Week 1.',
    hint: 'Think: Mobile, Stationary, Autonomous, Remote-Controlled, Virtual, Domestic, Competition.',
    items: [
      { label: 'Mobile Robots', aliases: ['Mobile', 'Mobile Robot'] },
      { label: 'Stationary Robots', aliases: ['Stationary', 'Stationary Robot'] },
      { label: 'Autonomous Robots', aliases: ['Autonomous', 'Autonomous Robot'] },
      { label: 'Remote-Controlled Robots', aliases: ['Remote-Controlled', 'Remote Controlled', 'Remote Controlled Robot', 'RC Robots'] },
      { label: 'Virtual Robots', aliases: ['Virtual', 'Virtual Robot'] },
      { label: 'Domestic Robots', aliases: ['Domestic', 'Domestic Robot'] },
      { label: 'Competition Robots', aliases: ['Competition', 'Competition Robot'] },
    ],
    requiredCount: 5,
    explanation:
      'The 7 types of robots in Week 1 are: Mobile, Stationary, Autonomous, Remote-Controlled, Virtual, Domestic, and Competition robots.',
  },

  // =========================================================
  // WEEK 2: THE ARDUINO DEVELOPMENT BOARD (10 Questions)
  // =========================================================
  {
    id: 'w2-q1',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'What is Arduino, and what programming language/environment is it based on?',
    hint: 'It is an open-source framework simplifying C++.',
    choices: [
      'An open-source framework (board + IDE) based on Wiring, which simplifies C++.',
      'A closed-source Windows-only platform written in Python.',
      'A general-purpose operating system for desktop computers.',
      'A proprietary database engine for industrial robotics.',
    ],
    correctIndex: 0,
    explanation:
      'Arduino is an open-source framework (hardware board + Arduino IDE) based on the Wiring development environment, which simplifies C++.',
  },
  {
    id: 'w2-q2',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'Which Arduino board offers three times the connectivity of the Arduino Uno while remaining compatible with most Uno shields?',
    hint: 'Used when Uno program space or pin count is not enough.',
    choices: ['Arduino Mega', 'Arduino Micro', 'Arduino Gemma', 'Breakout Board'],
    correctIndex: 0,
    explanation:
      'The Arduino Mega offers 3x the hardware connectivity and more program space than the Uno, and most Uno-form-factor shields fit on top of it.',
  },
  {
    id: 'w2-q3',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which Arduino board is under 2 inches long by 3/4 inch wide, lets you build USB devices, and is NOT compatible with standard Uno shields?',
    hint: 'Its name literally means tiny/small.',
    answers: ['Arduino Micro', 'Micro'],
    explanation:
      'The Arduino Micro is less than 2" × 3/4", packs networking/USB device options, and its small form factor makes standard Arduino shields incompatible.',
  },
  {
    id: 'w2-q4',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which Arduino board is specifically designed to build wearable computing devices?',
    hint: 'Starts with G.',
    answers: ['Arduino Gemma', 'Gemma'],
    explanation:
      'The Arduino Gemma is a compact platform designed for wearable computing devices while keeping programming easy.',
  },
  {
    id: 'w2-q5',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'What is the difference between an Arduino Shield and a Breakout Board?',
    hint: 'One stacks directly on top of the Uno/Mega; the other has 0.1-inch spaced holes for sensors/peripherals.',
    choices: [
      'Shields stack directly on top of Uno/Mega to add features (Wi-Fi, Bluetooth, motor control); Breakout boards expose peripherals/sensors with 0.1-inch pin spacing.',
      'Shields are only for power supply; Breakout boards are used to replace the Arduino IDE.',
      'Breakout boards stack on top of Uno pins; Shields cannot connect to Uno.',
      'They are identical terms for the same board.',
    ],
    correctIndex: 0,
    explanation:
      'Shields stack directly onto Arduino Uno/Mega headers to add features like Wi-Fi or motor control. Breakout boards make sensors and output devices easier to wire using 0.1-inch spaced holes.',
  },
  {
    id: 'w2-q6',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'On the Arduino Uno, what is the Barrel Jack Power IN voltage range, and what are the Digital vs. Analog Input pin ranges?',
    hint: 'Barrel Jack takes 9V or 12V; Digital pins are 0–13.',
    choices: [
      'Barrel Jack: 9V or 12V; Digital Pins: 0–13; Analog In: A0–A5.',
      'Barrel Jack: 3.3V only; Digital Pins: A0–A5; Analog In: 0–13.',
      'Barrel Jack: 220V AC; Digital Pins: 1–20; Analog In: A0–A12.',
      'Barrel Jack: 5V only; Digital Pins: 0–7; Analog In: A0–A3.',
    ],
    correctIndex: 0,
    explanation:
      'The Arduino Uno Barrel Jack accepts a 9V or 12V supply, has Digital pins 0–13, and Analog Input pins A0–A5.',
  },
  {
    id: 'w2-q7',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which onboard LED on the Arduino Uno blinks when the board is RECEIVING data?',
    hint: 'Two-letter abbreviation for Receiving.',
    answers: ['RX', 'RX LED', 'LED RX', 'Receiving LED'],
    explanation:
      'LED (RX: Receiving) blinks when receiving data. LED (TX: Transmitting) blinks when transmitting data, and the Troubleshooting LED blinks when the program is running properly.',
  },
  {
    id: 'w2-q8',
    deckId: 'week-2',
    type: 'enumeration',
    prompt: 'Enumerate the 6 Analog Output / PWM Pins on the Arduino Uno.',
    hint: 'Marked with a tilde (~) among Digital Pins 0–13.',
    items: [
      { label: '3', aliases: ['~3', 'Pin 3', 'Pin ~3'] },
      { label: '5', aliases: ['~5', 'Pin 5', 'Pin ~5'] },
      { label: '6', aliases: ['~6', 'Pin 6', 'Pin ~6'] },
      { label: '9', aliases: ['~9', 'Pin 9', 'Pin ~9'] },
      { label: '10', aliases: ['~10', 'Pin 10', 'Pin ~10'] },
      { label: '11', aliases: ['~11', 'Pin 11', 'Pin ~11'] },
    ],
    requiredCount: 6,
    explanation:
      'The 6 PWM (Analog Output) pins on the Arduino Uno are ~3, ~5, ~6, ~9, ~10, and ~11.',
  },
  {
    id: 'w2-q9',
    deckId: 'week-2',
    type: 'enumeration',
    prompt: 'Enumerate the 5 Power Pins on the Arduino Uno power header.',
    hint: 'Includes Reset, two regulated voltage outputs, ground, and voltage input.',
    items: [
      { label: 'Reset', aliases: ['RST'] },
      { label: '+3.3V', aliases: ['3.3V', '3.3 V', '+3.3 V'] },
      { label: '5V', aliases: ['+5V', '5 V'] },
      { label: 'Ground', aliases: ['GND'] },
      { label: 'VIN', aliases: ['Voltage IN', 'Power IN'] },
    ],
    requiredCount: 5,
    explanation:
      'The 5 Power Pins listed in Week 2 are: Reset, +3.3V, 5V, Ground (GND), and VIN (Voltage/Power IN).',
  },
  {
    id: 'w2-q10',
    deckId: 'week-2',
    type: 'enumeration',
    prompt: 'Enumerate the 2 mandatory functions every Arduino sketch/program must have.',
    hint: 'One runs once at startup; the other repeats continuously.',
    items: [
      { label: 'setup()', aliases: ['setup', 'void setup', 'void setup()'] },
      { label: 'loop()', aliases: ['loop', 'void loop', 'void loop()'] },
    ],
    requiredCount: 2,
    explanation:
      'Every Arduino program requires setup() (runs once at power-on/reset to configure pins) and loop() (runs repeatedly for as long as the Arduino is powered).',
  },

  // =========================================================
  // WEEK 3: EMBEDDED SYSTEMS (11 Questions)
  // =========================================================
  {
    id: 'w3-q1',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'What best defines an Embedded System?',
    hint: 'Unlike a general-purpose PC, it is built for a dedicated role inside a larger system.',
    choices: [
      'A specialized computer system designed to perform specific, predefined tasks within a larger mechanical or electrical system.',
      'A general-purpose desktop computer running Windows or macOS for office suites and gaming.',
      'Any cloud server connected to a fiber-optic network.',
      'A software-only application running inside a web browser.',
    ],
    correctIndex: 0,
    explanation:
      'An embedded system is a specialized computer hardware system with embedded software, dedicated to executing predefined tasks efficiently and reliably within a larger system.',
  },
  {
    id: 'w3-q2',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Who developed the Integrated Circuit (IC) in 1961 to reduce the size and weight of the Apollo Guidance Computer?',
    hint: 'First real-time embedded flight computer pioneer.',
    answers: ['Charles Stark Draper', 'Charles Draper', 'Draper'],
    explanation:
      'In 1961, Charles Stark Draper developed an Integrated Circuit (IC) to shrink the Apollo Guidance Computer—the first computer to use ICs for real-time flight data.',
  },
  {
    id: 'w3-q3',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'What was the name of the 1965 Autonetics computer in the Minuteman I missile guidance system, widely recognized as the first mass-produced embedded system?',
    hint: 'Alphanumeric code starting with D-17...',
    answers: ['D-17B', 'D17B', 'D-17B computer'],
    explanation:
      'In 1965, Autonetics (now part of Boeing) developed the D-17B for the Minuteman I missile guidance system—the first mass-produced embedded system.',
  },
  {
    id: 'w3-q4',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'Which vehicle released in 1968 featured the first embedded system (electronic fuel injection), and what defines the 4th Generation of embedded systems?',
    hint: 'Volkswagen 1600; 4th gen uses SoCs and multicore processors.',
    choices: [
      '1968 Volkswagen 1600; 4th Generation uses System-on-Chip (SoC), Reconfigurable Processors, and Multicore Processors.',
      '1968 Ford Mustang; 4th Generation uses 4-bit controllers and vacuum tubes.',
      '1975 Toyota Corolla; 4th Generation uses 8-bit microprocessors only.',
      '1961 Apollo Lunar Module; 4th Generation uses mechanical relays.',
    ],
    correctIndex: 0,
    explanation:
      'The 1968 Volkswagen 1600 used a microprocessor for electronic fuel injection. The 4th Generation of embedded systems leverages SoC, Reconfigurable Processors, and Multicore Processors.',
  },
  {
    id: 'w3-q5',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'Which generation of Embedded Systems introduced 32-bit microprocessors / 16-bit microcontrollers and integrated into Robotics and Embedded Networking?',
    hint: '1st = 8-bit/4-bit, 2nd = 16-bit/8-or-16-bit, 3rd = ...',
    choices: [
      '3rd Generation',
      '1st Generation',
      '2nd Generation',
      '4th Generation',
    ],
    correctIndex: 0,
    explanation:
      'The 3rd Generation used powerful 32-bit microprocessors and 16-bit microcontrollers and integrated into Robotics and Embedded Networking.',
  },
  {
    id: 'w3-q6',
    deckId: 'week-3',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Core Components of Embedded Systems.',
    hint: 'Processing unit, storage, physical I/O, and communication links.',
    items: [
      { label: 'Microcontroller/Microprocessor', aliases: ['Microcontroller', 'Microprocessor', 'MCU', 'MPU'] },
      { label: 'Memory', aliases: ['RAM/ROM', 'RAM and ROM'] },
      { label: 'Sensors and Actuators', aliases: ['Sensors & Actuators', 'Sensors', 'Actuators'] },
      { label: 'Interfaces', aliases: ['Communication Interfaces'] },
    ],
    requiredCount: 4,
    explanation:
      'The 4 core components of an embedded system are: (1) Microcontroller/Microprocessor, (2) Memory (ROM & RAM), (3) Sensors and Actuators, and (4) Interfaces (Ethernet, USB, Wi-Fi, Bluetooth).',
  },
  {
    id: 'w3-q7',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Which memory architecture is used by Microcontrollers where program and data are stored in SEPARATE memory?',
    hint: 'Named after a university; opposite of Von Neumann.',
    answers: ['Harvard', 'Harvard Architecture'],
    explanation:
      'Microcontrollers use the Harvard architecture (program and data stored in separate memory), whereas Microprocessors use Von Neumann architecture.',
  },
  {
    id: 'w3-q8',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Which memory architecture is used by Microprocessors where program and data are stored in the SAME memory?',
    hint: 'Two-word name starting with V.',
    answers: ['Von Neumann', 'Von Neumann Architecture'],
    explanation:
      'Microprocessors use the Von Neumann architecture, storing both program instructions and data in the same memory.',
  },
  {
    id: 'w3-q9',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'Which statement accurately compares a Microprocessor (MPU) and a Microcontroller (MCU)?',
    hint: 'MCU has CPU, memory, and I/O internally with low cost and low power.',
    choices: [
      'A Microcontroller has CPU, memory, and I/O internally (low cost, low power, 2KB–256KB RAM, 32KB–2MB Flash); a Microprocessor connects memory and I/O externally.',
      'A Microprocessor has smaller RAM (2KB–256KB) and Flash storage; a Microcontroller uses 128GB–2TB Hard Disks.',
      'Microcontrollers are only for gaming and web browsing; Microprocessors are only for washing machines.',
      'Microprocessors have fewer instructions and lower power consumption than Microcontrollers.',
    ],
    correctIndex: 0,
    explanation:
      'Microcontrollers integrate CPU, memory (2KB–256KB RAM, 32KB–2MB Flash), and I/O internally for specific tasks at low cost and power. Microprocessors connect memory/I/O externally for general tasks.',
  },
  {
    id: 'w3-q10',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'In Embedded Systems vs Regular Computers, what type of software do Embedded Systems run instead of a full Operating System like Windows or macOS?',
    hint: 'Permanent software programmed into ROM/Flash.',
    answers: ['Firmware'],
    explanation:
      'Regular computers run an Operating System and applications; embedded systems run dedicated Firmware.',
  },
  {
    id: 'w3-q11',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'What is the key relationship between Embedded Systems and the Internet of Things (IoT)?',
    hint: 'Think of a Digital Camera vs a Smart Security Camera (Ring).',
    choices: [
      'All IoT devices contain embedded systems, but not all embedded systems are IoT devices (IoT adds internet/cloud connectivity).',
      'All embedded systems require constant Wi-Fi/cloud connectivity to function.',
      'IoT devices never use microcontrollers or sensors.',
      'Embedded systems and IoT are completely unrelated technologies.',
    ],
    correctIndex: 0,
    explanation:
      'Embedded systems process data locally and work independently (e.g., digital camera, washing machine). IoT enhances embedded systems with cloud/internet connectivity, AI, and remote control.',
  },

  // =========================================================
  // WEEK 4-5: ARDUINO UNO WITH 7-SEGMENT DISPLAY (7 Questions)
  // =========================================================
  {
    id: 'w4-q1',
    deckId: 'week-4-5',
    type: 'multiple-choice',
    prompt: 'How are the LED segments of a standard 7-segment display arranged and labeled?',
    hint: 'Shaped like the number "8" using 7 bars.',
    choices: [
      'Seven LED bars arranged like the number "8", labeled a through g, used to display digits 0–9 and some letters.',
      'Ten circular LEDs labeled 0 through 9 in a single row.',
      'A 64-pixel dot-matrix grid labeled A1 through H8.',
      'Four RGB LEDs connected in series.',
    ],
    correctIndex: 0,
    explanation:
      'A 7-segment display has seven LED bars shaped like "8", labeled a through g, which turn ON in combinations to display 0–9 and some letters.',
  },
  {
    id: 'w4-q2',
    deckId: 'week-4-5',
    type: 'identification',
    prompt: 'Who is the earliest known inventor of the 7-segment display concept (filed a patent in 1908)?',
    hint: 'First name Frank, last name Wood.',
    answers: ['Frank W. Wood', 'Frank Wood', 'Wood'],
    explanation:
      'In 1908, Frank W. Wood filed one of the first patents describing a segmented numerical display using incandescent lamps.',
  },
  {
    id: 'w4-q3',
    deckId: 'week-4-5',
    type: 'identification',
    prompt: 'In which type of 7-segment display are all the CATHODES (negative terminals) connected together to ground?',
    hint: 'Abbreviated CC.',
    answers: ['Common Cathode', 'CC', 'Common Cathode (CC)'],
    explanation:
      'In a Common Cathode (CC) 7-segment display, all negative terminals (cathodes) are tied together to ground (GND).',
  },
  {
    id: 'w4-q4',
    deckId: 'week-4-5',
    type: 'identification',
    prompt: 'In which type of 7-segment display are all the ANODES (positive terminals) connected together to the power supply voltage?',
    hint: 'Abbreviated CA.',
    answers: ['Common Anode', 'CA', 'Common Anode (CA)'],
    explanation:
      'In a Common Anode (CA) 7-segment display, all positive terminals (anodes) are tied together to the power supply voltage (VCC).',
  },
  {
    id: 'w4-q5',
    deckId: 'week-4-5',
    type: 'identification',
    prompt: 'What technique is often used in digital clocks to control multiple 7-segment digits using fewer control lines?',
    hint: 'Starts with M.',
    answers: ['Multiplexing'],
    explanation:
      'Multiplexing switches between digits rapidly so multiple 7-segment displays can be controlled using fewer microcontroller pins/control lines.',
  },
  {
    id: 'w4-q6',
    deckId: 'week-4-5',
    type: 'enumeration',
    prompt: 'Enumerate the 3 Practical Applications of 7-segment displays highlighted in Week 4–5.',
    hint: 'Timekeeping, math, and measurement.',
    items: [
      { label: 'Digital Clocks', aliases: ['Clocks', 'Digital Clock'] },
      { label: 'Calculators', aliases: ['Calculator'] },
      { label: 'Counters and Meters', aliases: ['Counters', 'Meters', 'Voltmeters', 'Ammeters', 'Counters & Meters'] },
    ],
    requiredCount: 3,
    explanation:
      'Practical applications from the slides are: Digital Clocks, Calculators, and Counters and Meters (voltmeters, ammeters, etc.).',
  },
  {
    id: 'w4-q7',
    deckId: 'week-4-5',
    type: 'multiple-choice',
    prompt: 'Which of the following is a key LIMITATION of a 7-segment display?',
    hint: 'It excels at numbers, not rich text or graphics.',
    choices: [
      'Limited to numeric and a few alphabetic characters, low resolution compared to dot-matrix, and unsuitable for complex graphics/text.',
      'Requires high-speed internet and cloud connectivity to light up.',
      'Cannot be interfaced with digital systems or microcontrollers.',
      'Cannot be read from a distance.',
    ],
    correctIndex: 0,
    explanation:
      '7-segment displays are simple, inexpensive, and readable at a distance, but are limited to numbers + a few letters and have low resolution vs dot-matrix displays.',
  },

  // =========================================================
  // WEEK 6: ARDUINO UNO, ULTRASONIC SENSOR WITH LED (7 Questions)
  // =========================================================
  {
    id: 'w6-q1',
    deckId: 'week-6',
    type: 'identification',
    prompt: 'What is the model name of the ultrasonic distance sensor covered in Week 6?',
    hint: 'Starts with HC-...',
    answers: ['HC-SR04', 'HCSR04'],
    explanation:
      'The HC-SR04 Ultrasonic Sensor measures distance by emitting ultrasonic sound waves and detecting the reflected echo.',
  },
  {
    id: 'w6-q2',
    deckId: 'week-6',
    type: 'enumeration',
    prompt: 'Enumerate the 4 pins of the HC-SR04 Ultrasonic Sensor.',
    hint: 'Power, ground, transmit pulse, and receive echo.',
    items: [
      { label: 'VCC', aliases: ['5V'] },
      { label: 'GND', aliases: ['Ground'] },
      { label: 'Trig', aliases: ['Trigger', 'Trig pin'] },
      { label: 'Echo', aliases: ['Echo pin'] },
    ],
    requiredCount: 4,
    explanation:
      'The HC-SR04 has 4 pins: VCC (5V), GND (Ground), Trig (Trigger), and Echo.',
  },
  {
    id: 'w6-q3',
    deckId: 'week-6',
    type: 'identification',
    prompt: 'Which HC-SR04 pin is used to SEND the high-frequency ultrasonic wave from the transmitter?',
    hint: 'Short for Trigger.',
    answers: ['Trig', 'Trigger', 'Trig pin', 'Trigger pin'],
    explanation:
      'The Trig pin sends the ultrasound wave from the transmitter; the Echo pin listens for the reflected signal.',
  },
  {
    id: 'w6-q4',
    deckId: 'week-6',
    type: 'identification',
    prompt: 'Which HC-SR04 pin is used to LISTEN for the reflected ultrasonic signal?',
    hint: 'Named after sound bouncing back.',
    answers: ['Echo', 'Echo pin'],
    explanation:
      'The Echo pin listens for the bounced/reflected ultrasonic wave so the Arduino can measure the round-trip time and calculate distance.',
  },
  {
    id: 'w6-q5',
    deckId: 'week-6',
    type: 'multiple-choice',
    prompt: 'In the Week 6 Arduino Uno wiring diagram, which digital pins connect to TRIG, ECHO, and the 4 LEDs?',
    hint: 'Sensor uses pins 9 & 10; LEDs use pins 2–5.',
    choices: [
      'TRIG → Pin 9, ECHO → Pin 10, LEDs 1–4 → Digital Pins 2, 3, 4, and 5.',
      'TRIG → Pin 2, ECHO → Pin 3, LEDs 1–4 → Analog Pins A0–A3.',
      'TRIG → 5V, ECHO → GND, LEDs 1–4 → Pins 9, 10, 11, 12.',
      'TRIG → Pin 0, ECHO → Pin 1, LEDs 1–4 → Pins 10, 11, 12, 13.',
    ],
    correctIndex: 0,
    explanation:
      'Per the Week 6 wiring overview: VCC → 5V, GND → GND, TRIG → Digital Pin 9, ECHO → Digital Pin 10, and LED1–LED4 → Digital Pins 2, 3, 4, 5.',
  },
  {
    id: 'w6-q6',
    deckId: 'week-6',
    type: 'identification',
    prompt: 'What recommended resistor value is connected to the cathode (shorter leg) of each LED in the Week 6 circuit?',
    hint: 'Standard current-limiting resistor value in ohms.',
    answers: ['220 ohms', '220', '220 ohm', '220Ω', '220 Ω'],
    explanation:
      'The Week 6 parts list & wiring diagram specify 4 resistors of 220Ω (recommended), each connected between an LED cathode (shorter leg) and the GND rail.',
  },
  {
    id: 'w6-q7',
    deckId: 'week-6',
    type: 'enumeration',
    prompt: 'Name any 4 of the 5 Practical Applications of ultrasonic sensors listed in Week 6.',
    hint: 'Cars, water, robots, hospitals, and factories.',
    items: [
      { label: 'Parking sensors', aliases: ['Car parking sensors', 'Parking sensors (cars)'] },
      { label: 'Water level monitoring', aliases: ['Water level'] },
      { label: 'Robotics obstacle detection', aliases: ['Obstacle detection'] },
      { label: 'Medical ultrasound imaging', aliases: ['Ultrasound imaging', 'Medical imaging'] },
      { label: 'Industrial tanks and containers', aliases: ['Industrial tanks'] },
    ],
    requiredCount: 4,
    explanation:
      'Week 6 lists 5 practical applications: Parking sensors (cars), Water level monitoring, Robotics obstacle detection, Medical ultrasound imaging, and Industrial tanks and containers.',
  },
];
