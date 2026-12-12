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
  // WEEK 1: INTRODUCTION TO ROBOTICS (12 Questions)
  // =========================================================
  {
    id: 'w1-q1',
    deckId: 'week-1',
    type: 'multiple-choice',
    prompt: 'What is the difference between a "Robot" and "Robotics"?',
    hint: 'One is the programmable machine itself; the other is the field of study behind it.',
    choices: [
      'A robot is a re-programmable, multifunctional manipulator; robotics is the art and knowledge base of designing, applying, and using robots.',
      'A robot is always humanoid; robotics only covers mechanical engineering.',
      'A robot is software-only; robotics is only about building hardware.',
      'A robot must be fully autonomous; robotics is only about remote-controlled machines.',
    ],
    correctIndex: 0,
    explanation:
      'A robot is a re-programmable, multifunctional manipulator built to move materials, parts, tools, or devices through programmed motions. Robotics is the field of art, knowledge, and know-how for designing, applying, and using robots.',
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
    prompt: 'What does the Czech word "Robota" (where "robot" comes from) mean?',
    hint: 'Think of forced manual work without pay.',
    answers: ['Worker', 'Labor', 'Compulsory labor', 'Forced labor', 'Compulsory manual work', 'Manual labor'],
    explanation:
      '"Robota" means worker—specifically forced manual labor done without pay.',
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
    prompt: 'Under Asimov\'s Three Laws of Robotics, what happens if a human order goes against Law 1 (do not harm a human)?',
    hint: 'Higher-priority laws always come first.',
    choices: [
      'The robot must follow Law 1 and refuse to harm a human.',
      'The robot must obey the human order under Law 2.',
      'The robot must follow Law 3 to protect itself first.',
      'The robot shuts down permanently without checking Law 1.',
    ],
    correctIndex: 0,
    explanation:
      'Law 1 comes first: a robot must not hurt a human or let a human get hurt. Law 2 (obey human orders) only applies when it does not go against Law 1.',
  },
  {
    id: 'w1-q6',
    deckId: 'week-1',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Characteristics of Robotics.',
    hint: 'Think of how a robot senses, moves, gets power, and thinks.',
    items: [
      { label: 'Sensing', aliases: ['Sense', 'Sensors'] },
      { label: 'Movement', aliases: ['Move', 'Motion'] },
      { label: 'Energy', aliases: ['Power'] },
      { label: 'Intelligence', aliases: ['Smarts', 'AI'] },
    ],
    requiredCount: 4,
    explanation:
      'The 4 characteristics of robotics are Sensing (sensing its surroundings), Movement (moving around), Energy (having power), and Intelligence (some kind of "smarts").',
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
      'Robots are great for Dirty (messy or unsafe), Dangerous (high-risk like bomb disposal), Dull (boring and repetitive), and Difficult (needing high precision or endurance) tasks.',
  },
  {
    id: 'w1-q8',
    deckId: 'week-1',
    type: 'multiple-choice',
    prompt: 'Which statement correctly compares Rolling Robots and Walking Robots?',
    hint: 'Wheels work best on flat surfaces; legs handle rough ground.',
    choices: [
      'Rolling robots work best on flat areas; walking robots handle rocky ground and usually have 6 or more legs (at least 4).',
      'Rolling robots are made for rocky ground; walking robots always have exactly 2 legs.',
      'Walking robots are faster than rolling robots on flat floors.',
      'Both rolling and walking robots are types of stationary robots.',
    ],
    correctIndex: 0,
    explanation:
      'Rolling robots use wheels and work best on flat surfaces. Walking robots use legs for rocky ground—most have at least 4 legs, and usually 6 or more.',
  },
  {
    id: 'w1-q9',
    deckId: 'week-1',
    type: 'identification',
    prompt: 'Which type of robot exists only as software inside a computer (like AI chatbots or stock trading bots)?',
    hint: 'They have no physical body.',
    answers: ['Virtual Robots', 'Virtual Robot', 'Virtual'],
    explanation:
      'Virtual Robots are software-only robots (programs inside a computer) that work in digital spaces instead of the physical world.',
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
  {
    id: 'w1-q11',
    deckId: 'week-1',
    type: 'identification',
    prompt: 'What term describes any computer that seems to think like and possibly act like a human?',
    hint: 'Two words, abbreviated AI.',
    answers: ['Artificial Intelligence', 'AI'],
    explanation:
      'In Week 1, Artificial Intelligence (AI) is defined as any computer that seems to think like and possibly act like a human.',
  },
  {
    id: 'w1-q12',
    deckId: 'week-1',
    type: 'enumeration',
    prompt: 'Name any 4 of the 8 Things to Consider in Creating a Robot.',
    hint: 'Think: Objective, Planning, Designing, Function, Program, Power, I/O Devices, Capabilities.',
    items: [
      { label: 'Objective' },
      { label: 'Planning / Architecture', aliases: ['Planning', 'Architecture'] },
      { label: 'Designing / Creativeness', aliases: ['Designing', 'Creativeness'] },
      { label: 'Function / Purpose', aliases: ['Function', 'Purpose'] },
      { label: 'Program / Algorithm', aliases: ['Program', 'Algorithm'] },
      { label: 'Source of Power / Energy', aliases: ['Source of Power', 'Power', 'Energy'] },
      { label: 'Input and Output Devices', aliases: ['Input and Output', 'I/O Devices', 'Input/Output Devices'] },
      { label: 'Capabilities and Limitation', aliases: ['Capabilities and Limitations', 'Capabilities', 'Limitation', 'Limitations'] },
    ],
    requiredCount: 4,
    explanation:
      'The 8 things to consider in creating a robot are: Objective, Planning/Architecture, Designing/Creativeness, Function/Purpose, Program/Algorithm, Source of Power/Energy, Input and Output Devices, and Capabilities and Limitation.',
  },

  // =========================================================
  // WEEK 2: THE ARDUINO DEVELOPMENT BOARD (11 Questions)
  // =========================================================
  {
    id: 'w2-q1',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'What is Arduino, and what programming language/environment is it based on?',
    hint: 'It is an open-source platform that makes C++ easier.',
    choices: [
      'An open-source platform (board + IDE) based on Wiring, which simplifies C++.',
      'A closed-source Windows-only platform written in Python.',
      'A regular operating system for desktop computers.',
      'A paid database tool for factory robots.',
    ],
    correctIndex: 0,
    explanation:
      'Arduino is an open-source platform (hardware board + Arduino IDE) based on Wiring, which makes C++ simpler to write.',
  },
  {
    id: 'w2-q2',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'Which Arduino board has 3x the pins and connections of the Arduino Uno while still fitting most Uno shields?',
    hint: 'Used when the Uno does not have enough pins or memory.',
    choices: ['Arduino Mega', 'Arduino Micro', 'Arduino Gemma', 'Breakout Board'],
    correctIndex: 0,
    explanation:
      'The Arduino Mega gives you 3x the connections and more program space than the Uno, and most Uno shields still fit right on top of it.',
  },
  {
    id: 'w2-q3',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which Arduino board is under 2 inches long by 3/4 inch wide, lets you build USB devices, and is NOT compatible with standard Uno shields?',
    hint: 'Its name literally means tiny/small.',
    answers: ['Arduino Micro', 'Micro'],
    explanation:
      'The Arduino Micro is under 2" × 3/4", supports USB device features, and is too small for standard Uno shields.',
  },
  {
    id: 'w2-q4',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which Arduino board is made for wearable tech projects?',
    hint: 'Starts with G.',
    answers: ['Arduino Gemma', 'Gemma'],
    explanation:
      'The Arduino Gemma is a small board built for wearable projects while staying easy to program.',
  },
  {
    id: 'w2-q5',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'What is the difference between an Arduino Shield and a Breakout Board?',
    hint: 'One stacks directly on top of the Uno/Mega; the other has 0.1-inch spaced holes for sensors/peripherals.',
    choices: [
      'Shields stack on top of Uno/Mega to add features (Wi-Fi, Bluetooth, motor control); Breakout boards make sensors easier to wire with 0.1-inch spaced holes.',
      'Shields are only for power supply; Breakout boards replace the Arduino IDE.',
      'Breakout boards stack on top of Uno pins; Shields cannot connect to Uno.',
      'They are just two names for the exact same board.',
    ],
    correctIndex: 0,
    explanation:
      'Shields stack directly onto Arduino Uno/Mega pins to add features like Wi-Fi or motor control. Breakout boards make sensors and parts easier to wire using 0.1-inch spaced holes.',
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
      'Every Arduino program needs setup() (runs once at startup to set up pins) and loop() (runs over and over as long as the board has power).',
  },
  {
    id: 'w2-q11',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'On the Arduino Uno, what do the Reset Button and the ON/OFF LED do?',
    hint: 'One restarts your code; the other shows power is on.',
    choices: [
      'The Reset Button manually restarts your code; the ON/OFF LED indicates whether the board has power.',
      'The Reset Button deletes the program; the ON/OFF LED blinks only when sending USB data.',
      'The Reset Button switches between 5V and 12V; the ON/OFF LED means a code error.',
      'Both are used only for PWM analog output.',
    ],
    correctIndex: 0,
    explanation:
      'The Reset Button manually resets the Arduino so your code restarts. The ON/OFF LED shows if there is power, while TX blinks when sending data and the Troubleshooting LED blinks when the program runs properly.',
  },

  // =========================================================
  // WEEK 3: EMBEDDED SYSTEMS (14 Questions)
  // =========================================================
  {
    id: 'w3-q1',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'What best defines an Embedded System?',
    hint: 'Unlike a general-purpose PC, it is built for a dedicated role inside a larger system.',
    choices: [
      'A special-purpose computer built to do specific tasks inside a larger mechanical or electrical device.',
      'A regular desktop computer running Windows or macOS for office work and gaming.',
      'Any cloud server connected to a fiber-optic network.',
      'A software-only app running inside a web browser.',
    ],
    correctIndex: 0,
    explanation:
      'An embedded system is a special-purpose computer (hardware + embedded software) built to do specific tasks reliably inside a larger machine.',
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
    prompt: 'Which 1968 car had the first embedded system (electronic fuel injection), and what does the 4th Generation of embedded systems use?',
    hint: 'Volkswagen 1600; 4th gen uses SoCs and multicore processors.',
    choices: [
      '1968 Volkswagen 1600; 4th Generation uses System-on-Chip (SoC), Reconfigurable Processors, and Multicore Processors.',
      '1968 Ford Mustang; 4th Generation uses 4-bit controllers and vacuum tubes.',
      '1975 Toyota Corolla; 4th Generation uses 8-bit microprocessors only.',
      '1961 Apollo Lunar Module; 4th Generation uses mechanical relays.',
    ],
    correctIndex: 0,
    explanation:
      'The 1968 Volkswagen 1600 used a microprocessor for electronic fuel injection. The 4th Generation uses System-on-Chip (SoC), Reconfigurable Processors, and Multicore Processors.',
  },
  {
    id: 'w3-q5',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'Which generation of Embedded Systems brought 32-bit microprocessors / 16-bit microcontrollers and moved into Robotics and Embedded Networking?',
    hint: '1st = 8-bit/4-bit, 2nd = 16-bit/8-or-16-bit, 3rd = ...',
    choices: [
      '3rd Generation',
      '1st Generation',
      '2nd Generation',
      '4th Generation',
    ],
    correctIndex: 0,
    explanation:
      'The 3rd Generation used faster 32-bit microprocessors and 16-bit microcontrollers and expanded into Robotics and Embedded Networking.',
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
    prompt: 'Which statement correctly compares a Microprocessor (MPU) and a Microcontroller (MCU)?',
    hint: 'MCU has CPU, memory, and I/O internally with low cost and low power.',
    choices: [
      'A Microcontroller has CPU, memory, and I/O built inside (low cost, low power, 2KB–256KB RAM, 32KB–2MB Flash); a Microprocessor connects memory and I/O outside.',
      'A Microprocessor has smaller RAM (2KB–256KB) and Flash storage; a Microcontroller uses 128GB–2TB Hard Disks.',
      'Microcontrollers are only for gaming and web browsing; Microprocessors are only for washing machines.',
      'Microprocessors have fewer instructions and lower power consumption than Microcontrollers.',
    ],
    correctIndex: 0,
    explanation:
      'Microcontrollers pack CPU, memory (2KB–256KB RAM, 32KB–2MB Flash), and I/O into one chip for specific tasks at low cost and power. Microprocessors connect memory and I/O externally for general tasks.',
  },
  {
    id: 'w3-q10',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Unlike regular computers that run Windows or macOS, what kind of software do Embedded Systems run?',
    hint: 'Permanent software programmed into ROM/Flash.',
    answers: ['Firmware'],
    explanation:
      'Regular computers run an Operating System and applications; embedded systems run dedicated Firmware.',
  },
  {
    id: 'w3-q11',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'How are Embedded Systems and the Internet of Things (IoT) related?',
    hint: 'Think of a Digital Camera vs a Smart Security Camera (Ring).',
    choices: [
      'All IoT devices contain embedded systems, but not all embedded systems are IoT devices (IoT adds internet/cloud connectivity).',
      'All embedded systems require constant Wi-Fi/cloud connectivity to function.',
      'IoT devices never use microcontrollers or sensors.',
      'Embedded systems and IoT are completely unrelated technologies.',
    ],
    correctIndex: 0,
    explanation:
      'Embedded systems process data locally and work on their own (like a digital camera or washing machine). IoT builds on embedded systems by adding internet/cloud access, AI, and remote control.',
  },
  {
    id: 'w3-q12',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'In an embedded system, how do Sensors differ from Actuators?',
    hint: 'One gathers input from the environment; the other controls physical outputs.',
    choices: [
      'Sensors are inputs that gather data (like temperature, pressure, or motion); Actuators are outputs that control physical parts (like motors, valves, or displays).',
      'Sensors control motors and displays; Actuators only store firmware.',
      'Sensors are software-only; Actuators are internet interfaces like Wi-Fi.',
      'Both Sensors and Actuators are types of RAM.',
    ],
    correctIndex: 0,
    explanation:
      'Sensors act as inputs to gather environmental data (temperature, pressure, motion), while Actuators act as outputs to control physical processes (motors, valves, displays).',
  },
  {
    id: 'w3-q13',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'How do Embedded Systems compare to Regular Computers in speed, power use, and lifespan?',
    hint: 'Embedded systems use much less power and last much longer before becoming outdated.',
    choices: [
      'Embedded systems have lower speed (KHz/MHz), very low power (nanowatts/milliwatts), and a lifespan of years or decades; regular computers use GHz speed, 30W+ power, and become outdated in months.',
      'Embedded systems run faster (GHz) and use 30W+ power, while regular computers use milliwatts.',
      'Regular computers last decades without updates, while embedded systems last only months.',
      'Both have the exact same computing speed, memory size, and power use.',
    ],
    correctIndex: 0,
    explanation:
      'Embedded systems run at KHz or MHz, use KB of memory, draw nanowatts or milliwatts, and last years or decades. Regular computers run at GHz, use GB of RAM and HDDs, draw 30W+, and become obsolete in months.',
  },
  {
    id: 'w3-q14',
    deckId: 'week-3',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Examples of Embedded Systems highlighted in Week 3.',
    hint: 'Phones, cars, healthcare, and factories.',
    items: [
      { label: 'Smartphones', aliases: ['Smartphone', 'Mobile phones'] },
      { label: 'Automotive Systems', aliases: ['Automotive', 'Cars', 'Vehicles'] },
      { label: 'Medical Devices', aliases: ['Medical', 'Healthcare devices'] },
      { label: 'Industrial Automation', aliases: ['Automation', 'Factories'] },
    ],
    requiredCount: 4,
    explanation:
      'Week 3 highlights 4 main examples of embedded systems: Smartphones, Automotive Systems, Medical Devices (pacemakers, insulin pumps), and Industrial Automation.',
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
      'A 7-segment display has seven LED bars shaped like "8", labeled a through g, that light up in patterns to show digits 0–9 and some letters.',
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
      'Only shows numbers and a few letters, has low resolution compared to dot-matrix screens, and cannot show complex graphics or full text.',
      'Requires high-speed internet and cloud connectivity to light up.',
      'Cannot connect to digital systems or microcontrollers.',
      'Cannot be read from a distance.',
    ],
    correctIndex: 0,
    explanation:
      '7-segment displays are simple, cheap, and easy to read from afar, but they can only show numbers plus a few letters and have low detail compared to dot-matrix displays.',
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
      'The Trig pin sends out the ultrasonic wave; the Echo pin listens for the bounced signal.',
  },
  {
    id: 'w6-q4',
    deckId: 'week-6',
    type: 'identification',
    prompt: 'Which HC-SR04 pin is used to LISTEN for the reflected ultrasonic signal?',
    hint: 'Named after sound bouncing back.',
    answers: ['Echo', 'Echo pin'],
    explanation:
      'The Echo pin listens for the reflected ultrasonic wave so the Arduino can measure how long it took to bounce back and calculate distance.',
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
      'In the Week 6 wiring setup: VCC → 5V, GND → GND, TRIG → Digital Pin 9, ECHO → Digital Pin 10, and LED1–LED4 → Digital Pins 2, 3, 4, 5.',
  },
  {
    id: 'w6-q6',
    deckId: 'week-6',
    type: 'identification',
    prompt: 'What recommended resistor value is connected to the cathode (shorter leg) of each LED in the Week 6 circuit?',
    hint: 'Standard current-limiting resistor value in ohms.',
    answers: ['220 ohms', '220', '220 ohm', '220Ω', '220 Ω'],
    explanation:
      'Week 6 uses four 220Ω resistors (recommended), each wired between an LED cathode (shorter leg) and the GND rail.',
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
