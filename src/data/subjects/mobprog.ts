import type { DeckMeta, QuizQuestion, SubjectMeta } from '../../types/quiz';

const DECKS: DeckMeta[] = [
  { id: 'all', shortLabel: 'All', label: 'All Topics (Lessons 1–2 & Setup)' },
  { id: 'lesson-1', shortLabel: 'Lesson 1', label: 'Lesson 1: Intro to React Native & Expo' },
  { id: 'lesson-2', shortLabel: 'Lesson 2', label: 'Lesson 2: UI Design, StyleSheet & Flexbox' },
  { id: 'expo-setup', shortLabel: 'Setup', label: 'React Native & Expo Setup Guide' },
  { id: 'custom', shortLabel: 'Custom', label: 'Custom Cards' },
];

const MOBPROG_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // LESSON 1: INTRODUCTION TO REACT NATIVE AND EXPO (12 Questions)
  // =========================================================
  {
    id: 'mobprog-l1-q1',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'multiple-choice',
    prompt: 'What is React Native?',
    hint: 'It builds Android and iOS apps without using HTML elements.',
    choices: [
      'A framework for building Android and iOS interfaces using React and JavaScript with native UI components.',
      'A web browser plugin that turns HTML pages into Android APK files.',
      'A replacement for Node.js that compiles Java code on Windows.',
      'A database tool used only for storing mobile app images.',
    ],
    correctIndex: 0,
    explanation:
      'React Native is a framework for building Android and iOS interfaces using React and JavaScript. It uses native UI components (like <Text>) instead of HTML elements.',
  },
  {
    id: 'mobprog-l1-q2',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'multiple-choice',
    prompt: 'How does Expo relate to React Native?',
    hint: 'Expo works with React Native rather than replacing it.',
    choices: [
      'Expo completely replaces React Native and does not use React components.',
      'Expo is a set of tools and services built around React Native that simplifies creating, testing, and building apps.',
      'Expo is an operating system installed on smartphones instead of Android or iOS.',
      'Expo is a code editor used to replace Visual Studio Code.',
    ],
    correctIndex: 1,
    explanation:
      'Expo does not replace React Native; it is a set of tools and services built around React Native to streamline project creation, development, testing (with Expo Go), and builds.',
  },
  {
    id: 'mobprog-l1-q3',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'identification',
    prompt: 'Which mobile app lets students preview compatible Expo React Native projects on a physical Android or iOS phone?',
    hint: 'Two words; you scan the terminal QR code with or into this app.',
    answers: ['Expo Go', 'ExpoGo'],
    explanation:
      'Expo Go is the mobile testing app that lets you open and preview a running Expo development project on a supported phone.',
  },
  {
    id: 'mobprog-l1-q4',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'identification',
    prompt: 'Which React Native component groups other components and supports layout styling (similar to a container)?',
    hint: 'Four letters, starts with V.',
    answers: ['View', '<View>'],
    explanation:
      'View groups other components together, organizes screen sections, and supports layout styling.',
  },
  {
    id: 'mobprog-l1-q5',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'multiple-choice',
    prompt: 'Where must visible user-facing strings be placed in a React Native screen?',
    hint: 'React Native does not use HTML tags like <p> or <span>.',
    choices: [
      'Inside an HTML <p> tag.',
      'Directly inside a <View> with no wrapper.',
      'Inside a <Text> component.',
      'Inside a <Button> title prop only.',
    ],
    correctIndex: 2,
    explanation:
      'In React Native, user-facing text belongs inside a <Text> component, which replaces the role of an HTML text element.',
  },
  {
    id: 'mobprog-l1-q6',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'enumeration',
    prompt: 'Enumerate the 5 core React Native components introduced in Lesson 1.',
    hint: 'One groups layout, one shows words, one takes typed input, one triggers actions, and one shows pictures.',
    items: [
      { label: 'View', aliases: ['<View>'] },
      { label: 'Text', aliases: ['<Text>'] },
      { label: 'TextInput', aliases: ['<TextInput>', 'Text Input'] },
      { label: 'Button', aliases: ['<Button>'] },
      { label: 'Image', aliases: ['<Image>'] },
    ],
    requiredCount: 5,
    explanation:
      'The 5 core React Native components covered in Lesson 1 are View, Text, TextInput, Button, and Image.',
  },
  {
    id: 'mobprog-l1-q7',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'identification',
    prompt: 'Which prop on a <TextInput> runs a function whenever the user types or edits text?',
    hint: 'Starts with onChange...',
    answers: ['onChangeText'],
    explanation:
      'onChangeText updates state (for example, setName) whenever the text in TextInput changes, making it a controlled input.',
  },
  {
    id: 'mobprog-l1-q8',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'multiple-choice',
    prompt: 'Which prop on a React Native <Button> defines what happens when the user taps it, and which method shows a native popup dialog?',
    hint: 'Tap event + native alert method.',
    choices: [
      'onSubmit and Prompt.show()',
      'onClick and window.alert()',
      'onTap and console.log()',
      'onPress and Alert.alert()',
    ],
    correctIndex: 3,
    explanation:
      '<Button> uses the onPress prop to handle taps, and Alert.alert() displays a native alert dialog.',
  },
  {
    id: 'mobprog-l1-q9',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'multiple-choice',
    prompt: 'What is normally required in the style prop when displaying a remote image URL with <Image>?',
    hint: 'Without these two dimensions, remote images usually will not appear.',
    choices: [
      'Explicit width and height.',
      'Only a borderRadius value.',
      'Only backgroundColor.',
      'A placeholder text string.',
    ],
    correctIndex: 0,
    explanation:
      'Remote images using source={{ uri: "..." }} normally need explicit width and height in their style to appear on screen.',
  },
  {
    id: 'mobprog-l1-q10',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'identification',
    prompt: 'Which React hook is used to store values that change while the app runs (such as the name typed into a TextInput)?',
    hint: 'Imported from "react", starts with use...',
    answers: ['useState', 'useState()'],
    explanation:
      'useState stores values that change over time (e.g., const [name, setName] = useState("")). Updating state triggers React to rerender the component.',
  },
  {
    id: 'mobprog-l1-q11',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'multiple-choice',
    prompt: 'In JSX, what are curly braces { } used for?',
    hint: 'Think of <Text>Hello, {name}!</Text>.',
    choices: [
      'Creating a new CSS stylesheet file.',
      'Inserting JavaScript expressions (like variables or calculations) into JSX.',
      'Declaring a new Expo project folder.',
      'Closing a self-closing component tag.',
    ],
    correctIndex: 1,
    explanation:
      'JSX lets you write tag-like UI syntax, and curly braces { } insert JavaScript expressions into that JSX.',
  },
  {
    id: 'mobprog-l1-q12',
    subjectId: 'mobprog',
    deckId: 'lesson-1',
    type: 'enumeration',
    prompt: 'Enumerate the 4 main sections of the Lesson 1 sample application design.',
    hint: 'Top title bar, middle area, interactive control, and bottom developer credit.',
    items: [
      { label: 'Header', aliases: ['App header'] },
      { label: 'Content', aliases: ['Main content'] },
      { label: 'Button', aliases: ['Submit button'] },
      { label: 'Footer', aliases: ['App footer'] },
    ],
    requiredCount: 4,
    explanation:
      'The Lesson 1 sample app is organized into four sections: Header (title), Content (image, label, TextInput), Button (greeting alert), and Footer (developer info).',
  },

  // =========================================================
  // LESSON 2: UI DESIGN, STYLESHEET, AND FLEXBOX (14 Questions)
  // =========================================================
  {
    id: 'mobprog-l2-q1',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'How are styles written in React Native using StyleSheet?',
    hint: 'React Native does not use .css files by default.',
    choices: [
      'As inline HTML style strings separated by semicolons.',
      'As external .css files using kebab-case names (like background-color).',
      'As JavaScript objects using camelCase property names (like backgroundColor) inside StyleSheet.create().',
      'As XML attribute tags inside AndroidManifest.xml.',
    ],
    correctIndex: 2,
    explanation:
      'React Native uses JavaScript objects for styling via StyleSheet.create(), with camelCase properties (such as backgroundColor) and density-independent numeric units.',
  },
  {
    id: 'mobprog-l2-q2',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'What is the difference between padding and margin?',
    hint: 'One is inside the box; the other is outside the box.',
    choices: [
      'Padding changes font size; margin changes border color.',
      'Padding creates space outside a component; margin creates space inside it.',
      'Padding only works on Text; margin only works on View.',
      'Padding creates space inside a component\'s boundary; margin creates space outside a component\'s boundary.',
    ],
    correctIndex: 3,
    explanation:
      'Padding adds space inside a component\'s border/boundary, while margin adds space outside the component between it and neighboring elements.',
  },
  {
    id: 'mobprog-l2-q3',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'identification',
    prompt: 'What is the default flexDirection in React Native?',
    hint: 'Children stack vertically from top to bottom by default.',
    answers: ['column', "'column'", '"column"'],
    explanation:
      'Unlike web CSS (which defaults to row), React Native defaults to flexDirection: "column", stacking children vertically.',
  },
  {
    id: 'mobprog-l2-q4',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'When flexDirection is "column" (the default), which axis does justifyContent control and which axis does alignItems control?',
    hint: 'justifyContent always follows the main axis; alignItems follows the cross axis.',
    choices: [
      'justifyContent controls the vertical (main) axis; alignItems controls the horizontal (cross) axis.',
      'justifyContent controls the horizontal axis; alignItems controls the vertical axis.',
      'Both justifyContent and alignItems control only horizontal alignment.',
      'justifyContent only works on text; alignItems only works on images.',
    ],
    correctIndex: 0,
    explanation:
      'With flexDirection: "column", the main axis is vertical and the cross axis is horizontal. justifyContent aligns along the main axis, and alignItems aligns along the cross axis.',
  },
  {
    id: 'mobprog-l2-q5',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'If a container has flexDirection: "row", which property centers its child items horizontally?',
    hint: 'In a row, the main axis becomes horizontal.',
    choices: [
      'alignItems: "center"',
      'justifyContent: "center"',
      'textAlign: "center"',
      'flex: 1',
    ],
    correctIndex: 1,
    explanation:
      'When flexDirection is "row", the main axis is horizontal, so justifyContent: "center" centers children horizontally.',
  },
  {
    id: 'mobprog-l2-q6',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'identification',
    prompt: 'Which style property and value makes a container or card expand to fill available space along the main axis?',
    hint: 'Used on the main container or equal-width row cards (e.g., container: { ... }).',
    answers: ['flex: 1', 'flex'],
    explanation:
      'Setting flex: 1 tells a component to expand and share available space along the main axis.',
  },
  {
    id: 'mobprog-l2-q7',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'enumeration',
    prompt: 'Enumerate the 5 common values for justifyContent covered in Lesson 2.',
    hint: 'Start, center, end, and two ways to distribute extra space.',
    items: [
      { label: 'flex-start', aliases: ['flex start'] },
      { label: 'center' },
      { label: 'flex-end', aliases: ['flex end'] },
      { label: 'space-between', aliases: ['space between'] },
      { label: 'space-around / space-evenly', aliases: ['space-around', 'space-evenly'] },
    ],
    requiredCount: 5,
    explanation:
      'Common justifyContent values are flex-start, center, flex-end, space-between, and space-around / space-evenly.',
  },
  {
    id: 'mobprog-l2-q8',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'enumeration',
    prompt: 'Enumerate the 4 common values for alignItems covered in Lesson 2.',
    hint: 'One fills cross-axis space; the other three position at start, middle, or end.',
    items: [
      { label: 'stretch' },
      { label: 'flex-start', aliases: ['flex start'] },
      { label: 'center' },
      { label: 'flex-end', aliases: ['flex end'] },
    ],
    requiredCount: 4,
    explanation:
      'Common alignItems values are stretch, flex-start, center, and flex-end. Note that alignItems aligns child components, not text lines inside a Text element (that is textAlign).',
  },
  {
    id: 'mobprog-l2-q9',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'identification',
    prompt: 'Which React Native hook returns the current screen width and height so layouts can adapt to narrow or wide screens?',
    hint: 'Starts with useWindow...',
    answers: ['useWindowDimensions', 'useWindowDimensions()'],
    explanation:
      'useWindowDimensions() provides the current window width and height (e.g., const isWide = width >= 600) so components can adjust layout dynamically.',
  },
  {
    id: 'mobprog-l2-q10',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'Why do developers create reusable components (such as InfoCard({ label, value }))?',
    hint: 'Think of passing different data through props to avoid repeating UI code.',
    choices: [
      'To bypass the need for StyleSheet.create().',
      'Because React Native only allows one <View> per file.',
      'To avoid repeating UI code, keep styling consistent, and pass different values through props.',
      'To make the app run without Expo Go.',
    ],
    correctIndex: 2,
    explanation:
      'Reusable components are functions returning JSX that accept props. Extracting repeated UI into small named components improves consistency and maintainability.',
  },
  {
    id: 'mobprog-l2-q11',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'enumeration',
    prompt: 'Enumerate the 5 Mobile UI Design Principles covered in Lesson 2.',
    hint: 'Importance order, repeating styles, readability, comfortable buttons, and keeping it focused.',
    items: [
      { label: 'Visual hierarchy', aliases: ['Hierarchy'] },
      { label: 'Consistency' },
      { label: 'Contrast' },
      { label: 'Touch targets', aliases: ['Touch target'] },
      { label: 'Simplicity' },
    ],
    requiredCount: 5,
    explanation:
      'The 5 Mobile UI Design Principles are Visual hierarchy, Consistency, Contrast, Touch targets, and Simplicity.',
  },
  {
    id: 'mobprog-l2-q12',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'In the Student Profile App demo, which component wraps the screen so the user can scroll if content exceeds the screen height, and which prop styles its inner container?',
    hint: 'It is not a plain View, and it does not use the regular style prop for inner layout.',
    choices: [
      'TextInput with containerStyle',
      'View with scrollStyle',
      'FlatList with itemStyle',
      'ScrollView with contentContainerStyle',
    ],
    correctIndex: 3,
    explanation:
      'The Student Profile demo uses <ScrollView contentContainerStyle={styles.screen}> with flexGrow: 1 so the screen scrolls cleanly when needed.',
  },
  {
    id: 'mobprog-l2-q13',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'What is a key rule for JSX component names and return structure in React Native?',
    hint: 'Think of casing and how many root elements a component can return.',
    choices: [
      'Component names must start with an uppercase letter, every tag must be closed, and the component must return one parent element or fragment.',
      'Component names must be lowercase like <view> and <text>.',
      'A component can return multiple sibling <View> tags without a parent wrapper.',
      'Self-closing tags are not allowed in React Native.',
    ],
    correctIndex: 0,
    explanation:
      'JSX component names begin with uppercase letters (<View>, <Text>), every tag must be closed, and a component must return a single parent element or fragment.',
  },
  {
    id: 'mobprog-l2-q14',
    subjectId: 'mobprog',
    deckId: 'lesson-2',
    type: 'multiple-choice',
    prompt: 'If cards overflow off the edge of a narrow phone screen, what is the recommended fix from Lesson 2?',
    hint: 'Avoid rigid pixel widths.',
    choices: [
      'Increase fontSize on every Text element.',
      'Remove rigid fixed widths and use flex or percentage widths like "100%".',
      'Switch flexDirection to column-reverse.',
      'Delete StyleSheet.create() and use inline strings.',
    ],
    correctIndex: 1,
    explanation:
      'To prevent card overflow and support different screen sizes, remove rigid widths and use flex or percentage widths (such as width: "100%").',
  },

  // =========================================================
  // EXPO & REACT NATIVE SETUP GUIDE (10 Questions)
  // =========================================================
  {
    id: 'mobprog-expo-q1',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'multiple-choice',
    prompt: 'Which Node.js version should you install for React Native and Expo development?',
    hint: 'Long-Term Support, not an experimental release.',
    choices: [
      'Node.js v0.10 legacy.',
      'Any experimental nightly build.',
      'Node.js LTS (Long-Term Support).',
      'Node.js is not needed if VS Code is installed.',
    ],
    correctIndex: 2,
    explanation:
      'Always install the recommended Node.js LTS release, which includes npm and avoids compatibility issues found in experimental versions.',
  },
  {
    id: 'mobprog-expo-q2',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'identification',
    prompt: 'What two terminal commands verify that Node.js and npm are installed and available in PATH?',
    hint: 'Short flags checking versions of node and npm.',
    answers: ['node -v and npm -v', 'node -v, npm -v', 'node -v npm -v'],
    explanation:
      'Running node -v and npm -v prints the installed Node.js and npm version numbers.',
  },
  {
    id: 'mobprog-expo-q3',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'identification',
    prompt: 'What command creates a new Expo React Native project named MyFirstMobileApp without needing a global Expo CLI install?',
    hint: 'Uses npx and @latest.',
    answers: ['npx create-expo-app@latest MyFirstMobileApp', 'npx create-expo-app MyFirstMobileApp'],
    explanation:
      'npx create-expo-app@latest MyFirstMobileApp generates a new Expo project using the latest template.',
  },
  {
    id: 'mobprog-expo-q4',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'identification',
    prompt: 'What command starts the Expo development server and displays the QR code in the terminal?',
    hint: 'Run inside your project folder using npx.',
    answers: ['npx expo start'],
    explanation:
      'npx expo start launches the Expo development server and shows the QR code and connection options.',
  },
  {
    id: 'mobprog-expo-q5',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'multiple-choice',
    prompt: 'When testing on a physical smartphone with Expo Go, are Android Studio and Xcode required?',
    hint: 'They are only needed later for local emulators/simulators.',
    choices: [
      'Xcode is required on Windows to run Expo Go.',
      'Yes, both Android Studio and Xcode must be installed on Windows and Mac.',
      'Only Android Studio is required on MacBooks.',
      'No, Android Studio and Xcode are not required when testing on a physical phone with Expo Go.',
    ],
    correctIndex: 3,
    explanation:
      'For introductory exercises on a physical smartphone using Expo Go, Android Studio and Xcode are not required. (Xcode is only needed on macOS for a local iOS Simulator.)',
  },
  {
    id: 'mobprog-expo-q6',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'multiple-choice',
    prompt: 'On Windows, if PowerShell shows an npm.ps1 execution policy error, what does the setup guide recommend?',
    hint: 'Switch to the other Windows shell inside VS Code.',
    choices: [
      'Use Command Prompt (cmd) in VS Code instead of changing system execution policies.',
      'Reinstall Windows 11.',
      'Delete npm from Program Files.',
      'Run Xcode on Windows.',
    ],
    correctIndex: 0,
    explanation:
      'The guide uses Command Prompt (cmd) on Windows and recommends selecting the Command Prompt profile in VS Code rather than changing PowerShell execution policies.',
  },
  {
    id: 'mobprog-expo-q7',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'identification',
    prompt: 'If campus Wi-Fi blocks the default LAN QR code connection between your laptop and phone, which command restarts Expo in tunnel mode?',
    hint: 'Add a --tunnel flag to the start command.',
    answers: ['npx expo start --tunnel'],
    explanation:
      'npx expo start --tunnel routes the connection through a tunnel when local Wi-Fi networks isolate devices (though it is usually slower than LAN).',
  },
  {
    id: 'mobprog-expo-q8',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'identification',
    prompt: 'If saved code changes are not appearing in Expo Go, which command restarts the server and clears the bundler cache?',
    hint: 'Add a --clear flag to npx expo start.',
    answers: ['npx expo start --clear'],
    explanation:
      'npx expo start --clear restarts the Expo development server with a cleared cache when edits are not showing up.',
  },
  {
    id: 'mobprog-expo-q9',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'multiple-choice',
    prompt: 'What extra step is required when testing an Expo app on a physical iPhone compared to an Android phone?',
    hint: 'It involves signing in to the same free account on both devices.',
    choices: [
      'Install Android Studio on the iPhone.',
      'Create a free Expo account, sign in to Expo Go on the iPhone, and run npx expo login in the terminal.',
      'Connect the iPhone only with a Lightning cable and never use Wi-Fi.',
      'Convert all .tsx files to .html files.',
    ],
    correctIndex: 1,
    explanation:
      'On a physical iPhone, you need a free Expo account signed into both Expo Go and your project terminal (via npx expo login), and you scan the QR code with the iPhone Camera app.',
  },
  {
    id: 'mobprog-expo-q10',
    subjectId: 'mobprog',
    deckId: 'expo-setup',
    type: 'multiple-choice',
    prompt: 'On a MacBook, if the `code .` terminal command is not recognized after installing VS Code, how do you enable it?',
    hint: 'Use the Command Palette (Command + Shift + P) inside VS Code.',
    choices: [
      'Install Xcode from the Mac App Store.',
      'Run npx expo start --clear.',
      'Open VS Code, press Command + Shift + P, and run "Shell Command: Install code command in PATH", then restart Terminal.',
      'Use mkdir -p ~/Projects.',
    ],
    correctIndex: 2,
    explanation:
      'On macOS, running "Shell Command: Install code command in PATH" from VS Code\'s Command Palette enables `code .` and `code --version` in Terminal.',
  },
];

export const MOBPROG_SUBJECT: SubjectMeta = {
  id: 'mobprog',
  code: 'MOBPROG',
  name: 'Mobile Programming',
  shortName: 'MOBPROG',
  description:
    'Lesson 1 (Intro to React Native & Expo), Lesson 2 (UI Design, StyleSheet & Flexbox Layout), and React Native / Expo Setup Guide (Windows & macOS)',
  decks: DECKS,
  questions: MOBPROG_QUESTIONS,
};
