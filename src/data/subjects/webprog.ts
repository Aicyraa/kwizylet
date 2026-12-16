import type { DeckMeta, QuizQuestion, SubjectMeta } from '../../types/quiz';

const DECKS: DeckMeta[] = [
  { id: 'all', shortLabel: 'All', label: 'All Topics (Web Programming)' },
  { id: 'git-web', shortLabel: 'Git & Web', label: 'Git, GitHub, Web Basics & DevTools' },
  { id: 'html', shortLabel: 'HTML', label: 'HTML Structure, Semantics & Forms' },
  { id: 'css', shortLabel: 'CSS', label: 'CSS Selectors, Cascade & Box Model' },
  { id: 'js', shortLabel: 'JS', label: 'JS Variables, Logic, Functions & Validation' },
  { id: 'custom', shortLabel: 'Custom', label: 'Custom Cards' },
];

const WEBPROG_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // DECK 1: GIT, GITHUB, WEB BASICS & DEVTOOLS (10 Questions)
  // =========================================================
  {
    id: 'webprog-git-q1',
    deckId: 'git-web',
    type: 'multiple-choice',
    prompt: 'You edited three files, but you only want your next commit to include profile.html. Which command stages only that file?',
    hint: 'Pass the exact file name instead of a dot.',
    choices: [
      'git add profile.html',
      'git add .',
      'git push origin main',
      'git commit -m "profile.html"',
    ],
    correctIndex: 0,
    explanation:
      'git add <file> stages only the named file for the next commit, while git add . stages all changes in the current directory.',
  },
  {
    id: 'webprog-git-q2',
    deckId: 'git-web',
    type: 'multiple-choice',
    prompt: 'A developer ran git commit locally, but the GitHub repository still shows the old version of the page. What should they check first?',
    hint: 'Local commits stay on your machine until you send them to the remote.',
    choices: [
      'Whether the HTML file has a <title> tag',
      'Whether the local commit was pushed using git push',
      'Whether the CSS uses classes instead of IDs',
      'Whether the browser zoom is set to 100%',
    ],
    correctIndex: 1,
    explanation:
      'git commit records a snapshot only in the local repository. You must run git push origin main to send local commits to GitHub.',
  },
  {
    id: 'webprog-git-q3',
    deckId: 'git-web',
    type: 'identification',
    prompt: 'Which Git command inspects tracked, untracked, modified, and staged files in your repository?',
    hint: 'Two words: git followed by the word for current state.',
    answers: ['git status', 'status'],
    explanation:
      'git status shows which files are untracked, modified, or staged for the next commit.',
  },
  {
    id: 'webprog-git-q4',
    deckId: 'git-web',
    type: 'multiple-choice',
    prompt: 'When deploying a static site on GitHub Pages, where should index.html be placed and which branch folder should be selected in Settings -> Pages?',
    hint: 'Pages looks at the top level of the repository by default.',
    choices: [
      'Rename index.html to home.html and select /(root).',
      'Put index.html inside a /docs folder and keep the repo Private on a free plan.',
      'Keep index.html at the top level and select main with /(root).',
      'Put index.html inside /src and run git pull origin main.',
    ],
    correctIndex: 2,
    explanation:
      'For a standard GitHub Pages site from a branch, select main and /(root), and keep index.html at the top level of a Public repository.',
  },
  {
    id: 'webprog-git-q5',
    deckId: 'git-web',
    type: 'multiple-choice',
    prompt: 'A file loads fine on your computer, but fails to load on your live GitHub Pages site. Which check helps fix this?',
    hint: 'Linux servers care about uppercase vs. lowercase letters and relative paths.',
    choices: [
      'Switch the repository from Public to Private.',
      'Change all relative paths to C:\\Users\\... absolute paths.',
      'Delete the CSS file and put all styles inline.',
      'Check that the file was pushed, uses relative paths like ./style.css, and matches exact capitalization.',
    ],
    correctIndex: 3,
    explanation:
      'On GitHub Pages, missing pushes, wrong capitalization (e.g., Style.css vs style.css), or non-relative paths will prevent assets from loading.',
  },
  {
    id: 'webprog-web-q6',
    deckId: 'git-web',
    type: 'multiple-choice',
    prompt: 'An organization gives its external suppliers access to a private delivery-tracking portal. Which access model best fits?',
    hint: 'It is private, but shared with authorized people outside the company.',
    choices: [
      'Extranet',
      'Intranet',
      'Public internet service',
      'Localhost only',
    ],
    correctIndex: 0,
    explanation:
      'An extranet extends restricted internal access to authorized external partners or suppliers. An intranet is internal-only.',
  },
  {
    id: 'webprog-web-q7',
    deckId: 'git-web',
    type: 'multiple-choice',
    prompt: 'In the URL https://portal.example.edu/classes/schedule, what is "/classes/schedule"?',
    hint: 'It tells the server which resource or route is being requested.',
    choices: [
      'Scheme',
      'Path',
      'Hostname',
      'Status code',
    ],
    correctIndex: 1,
    explanation:
      'In a URL, https is the scheme (protocol), portal.example.edu is the hostname (server/domain), and /classes/schedule is the path.',
  },
  {
    id: 'webprog-web-q8',
    deckId: 'git-web',
    type: 'identification',
    prompt: 'What HTTP status code means the server understood the request but refused access (for example, pushing to a repo without write permission)?',
    hint: 'A 3-digit 4xx code meaning Forbidden.',
    answers: ['403', '403 Forbidden'],
    explanation:
      '403 Forbidden means access is refused. In Git, a 403 push error happens when the remote URL or authenticated GitHub account lacks write permission.',
  },
  {
    id: 'webprog-web-q9',
    deckId: 'git-web',
    type: 'identification',
    prompt: 'In browser Developer Tools, which tab lets you inspect the Request URL, HTTP method (such as GET), and response status (such as 200 OK or 304 Not Modified)?',
    hint: 'It tracks requests and responses between the browser and the server.',
    answers: ['Network', 'Network tab'],
    explanation:
      'The DevTools Network tab displays each HTTP request sent by the browser, including the Request URL, method, and status code.',
  },
  {
    id: 'webprog-web-q10',
    deckId: 'git-web',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Git areas involved in a standard Git workflow.',
    hint: 'Where you edit, where you stage, where commits live locally, and where you push.',
    items: [
      { label: 'Working directory', aliases: ['Working tree'] },
      { label: 'Staging area', aliases: ['Index', 'Stage'] },
      { label: 'Local repository', aliases: ['Local repo'] },
      { label: 'Remote repository', aliases: ['Remote repo', 'GitHub'] },
    ],
    requiredCount: 4,
    explanation:
      'Changes move from the working directory (git add) to the staging area, then (git commit) to the local repository, and finally (git push) to the remote repository.',
  },

  // =========================================================
  // DECK 2: HTML STRUCTURE, SEMANTICS & FORMS (10 Questions)
  // =========================================================
  {
    id: 'webprog-html-q1',
    deckId: 'html',
    type: 'multiple-choice',
    prompt: 'Which element pair represents a term and its description inside a description list (<dl>)?',
    hint: 'Think "description term" and "description details".',
    choices: [
      '<th> and <td>',
      '<li> and <ol>',
      '<dt> and <dd>',
      '<h1> and <p>',
    ],
    correctIndex: 2,
    explanation:
      'Inside a <dl> (description list), <dt> defines the term and <dd> provides its description.',
  },
  {
    id: 'webprog-html-q2',
    deckId: 'html',
    type: 'multiple-choice',
    prompt: 'A link uses <a href="guide.html#start">, but guide.html has an element with id="intro". How should you fix the link?',
    hint: 'The fragment after # must match the target element id.',
    choices: [
      'Replace <a> with <img>',
      'Remove the href attribute',
      'Change id="intro" to class="start"',
      'Change the fragment to #intro',
    ],
    correctIndex: 3,
    explanation:
      'A fragment link (#id) jumps to the element whose id attribute matches the fragment name.',
  },
  {
    id: 'webprog-html-q3',
    deckId: 'html',
    type: 'identification',
    prompt: 'Which HTML element connects clickable <area> regions inside <map name="..."> to an <img> using the usemap attribute?',
    hint: 'It wraps <area> tags and has a name attribute.',
    answers: ['<map>', 'map'],
    explanation:
      'An image map links usemap="#campus" on an <img> to a <map name="campus"> element containing clickable <area> regions.',
  },
  {
    id: 'webprog-html-q4',
    deckId: 'html',
    type: 'multiple-choice',
    prompt: 'A recipe page includes a sidebar with related cooking tips. Which semantic HTML element best marks this supplementary content?',
    hint: 'Think of content placed to the side of the main article.',
    choices: [
      '<aside>',
      '<footer>',
      '<nav>',
      '<article>',
    ],
    correctIndex: 0,
    explanation:
      '<aside> represents related supplementary content such as a sidebar or callout.',
  },
  {
    id: 'webprog-html-q5',
    deckId: 'html',
    type: 'identification',
    prompt: 'An <input> has id="phone", and its <label> currently has for="mobile". What attribute value should the <label> use to connect to the input?',
    hint: 'for must match the input id.',
    answers: ['for="phone"', 'phone'],
    explanation:
      'Connecting a <label> with for="phone" to an input with id="phone" lets users click the label to focus the input.',
  },
  {
    id: 'webprog-html-q6',
    deckId: 'html',
    type: 'multiple-choice',
    prompt: 'How do you make a group of radio buttons allow only one selection at a time?',
    hint: 'The browser groups radio buttons by one shared attribute.',
    choices: [
      'Give all radio buttons the same id attribute.',
      'Give all radio buttons in the group the same name attribute and distinct value attributes.',
      'Set type="checkbox" on each option.',
      'Put each radio button inside its own <form> tag.',
    ],
    correctIndex: 1,
    explanation:
      'Radio buttons sharing the same name form a single group where only one option can be selected, while each option has its own value.',
  },
  {
    id: 'webprog-html-q7',
    deckId: 'html',
    type: 'multiple-choice',
    prompt: 'What is the main difference between form method="get" and method="post"?',
    hint: 'One puts data in the address bar; the other sends it in the request body.',
    choices: [
      'GET only works for checkboxes; POST only works for text inputs.',
      'GET encrypts form data automatically; POST puts data in the URL.',
      'GET appends form data to the URL query string; POST sends form data in the HTTP request body.',
      'POST skips server-side validation.',
    ],
    correctIndex: 2,
    explanation:
      'GET places form data in the URL query string, while POST sends data in the request body. The server must still validate input for both.',
  },
  {
    id: 'webprog-html-q8',
    deckId: 'html',
    type: 'identification',
    prompt: 'Which <button> type attribute prevents a button inside a form from submitting the form by default?',
    hint: 'Use this when a button only triggers custom JavaScript.',
    answers: ['type="button"', 'button'],
    explanation:
      '<button type="submit"> submits the form, whereas <button type="button"> has no default submit action.',
  },
  {
    id: 'webprog-html-q9',
    deckId: 'html',
    type: 'enumeration',
    prompt: 'Enumerate 5 semantic HTML elements used to organize page layout.',
    hint: 'Think of top, menu, primary content, self-contained post, sidebar, thematic group, and bottom.',
    items: [
      { label: '<header>', aliases: ['header'] },
      { label: '<nav>', aliases: ['nav'] },
      { label: '<main>', aliases: ['main'] },
      { label: '<article>', aliases: ['article'] },
      { label: '<section>', aliases: ['section'] },
      { label: '<aside>', aliases: ['aside'] },
      { label: '<footer>', aliases: ['footer'] },
    ],
    requiredCount: 5,
    explanation:
      'Semantic layout elements include <header>, <nav>, <main>, <article>, <section>, <aside>, and <footer>.',
  },
  {
    id: 'webprog-html-q10',
    deckId: 'html',
    type: 'enumeration',
    prompt: 'Enumerate the 4 HTML table tags used to build a basic table, its rows, header cells, and data cells.',
    hint: 'Each tag starts with the letter t.',
    items: [
      { label: '<table>', aliases: ['table'] },
      { label: '<tr>', aliases: ['tr'] },
      { label: '<th>', aliases: ['th'] },
      { label: '<td>', aliases: ['td'] },
    ],
    requiredCount: 4,
    explanation:
      '<table> creates the table, <tr> defines a table row, <th> defines a header cell, and <td> defines a standard data cell.',
  },

  // =========================================================
  // DECK 3: CSS SELECTORS, CASCADE & BOX MODEL (10 Questions)
  // =========================================================
  {
    id: 'webprog-css-q1',
    deckId: 'css',
    type: 'multiple-choice',
    prompt: 'Only <h2> headings inside <section class="events"> should change color. Which CSS selector targets them?',
    hint: 'Use a descendant selector (space between parent class and child element).',
    choices: [
      'h2, .events',
      'h2.events',
      '#events h2',
      '.events h2',
    ],
    correctIndex: 3,
    explanation:
      '.events h2 is a descendant selector that matches <h2> elements inside any element with class="events".',
  },
  {
    id: 'webprog-css-q2',
    deckId: 'css',
    type: 'multiple-choice',
    prompt: 'The same card design appears on four different HTML pages. Which CSS approach makes shared design updates easiest?',
    hint: 'Avoid copying rules or repeating inline styles.',
    choices: [
      'Use one shared external CSS file and a reusable class.',
      'Repeat inline style="..." attributes on every card.',
      'Give every card the same duplicate id attribute.',
      'Copy internal <style> blocks into all four HTML files.',
    ],
    correctIndex: 0,
    explanation:
      'An external stylesheet linked with <link rel="stylesheet" href="..."> and reusable classes keep shared styles in one maintainable file.',
  },
  {
    id: 'webprog-css-q3',
    deckId: 'css',
    type: 'identification',
    prompt: 'Which CSS selector matches <p> elements that also have class="card" (without matching other elements with class="card")?',
    hint: 'Combine the element name and class name with no space between them.',
    answers: ['p.card'],
    explanation:
      'p.card selects only <p> elements that have class="card". Adding a space (p .card) would mean elements with class="card" inside a <p>.',
  },
  {
    id: 'webprog-css-q4',
    deckId: 'css',
    type: 'multiple-choice',
    prompt: 'Given <h2 id="event" class="highlight">Workshop</h2>, if #event sets color: navy; and .highlight sets color: orange;, what color is displayed?',
    hint: 'Compare ID specificity against class specificity.',
    choices: [
      'Orange',
      'Navy',
      'Black (browser default)',
      'Both colors blended',
    ],
    correctIndex: 1,
    explanation:
      'An ID selector (#event) has higher specificity than a class selector (.highlight), so navy wins regardless of order.',
  },
  {
    id: 'webprog-css-q5',
    deckId: 'css',
    type: 'multiple-choice',
    prompt: 'An element has class="info urgent". In the stylesheet, .info { color: blue; } appears before .urgent { color: red; }. What color is displayed?',
    hint: 'Both rules are single class selectors, so specificity is tied.',
    choices: [
      'Browser default color',
      'Blue',
      'Red',
      'Whichever class name comes first in the HTML attribute',
    ],
    correctIndex: 2,
    explanation:
      'When two rules have equal specificity, the rule that appears later in the CSS stylesheet wins.',
  },
  {
    id: 'webprog-css-q6',
    deckId: 'css',
    type: 'multiple-choice',
    prompt: 'A box has width: 180px, padding: 12px on all sides, and border: 1px solid black on all sides. With box-sizing: content-box, what is its border-to-border width?',
    hint: 'Add content width + left/right padding + left/right border.',
    choices: [
      '204px',
      '180px',
      '193px',
      '206px',
    ],
    correctIndex: 3,
    explanation:
      'With content-box, border-to-border width = 180 + 12 + 12 + 1 + 1 = 206px. Margins are outside the border.',
  },
  {
    id: 'webprog-css-q7',
    deckId: 'css',
    type: 'identification',
    prompt: 'Which CSS box-sizing value makes the declared width include both padding and border?',
    hint: 'Two words joined by a hyphen.',
    answers: ['border-box', 'box-sizing: border-box'],
    explanation:
      'With box-sizing: border-box, the declared width already includes padding and border (so a 120px box stays 120px from border to border).',
  },
  {
    id: 'webprog-css-q8',
    deckId: 'css',
    type: 'identification',
    prompt: 'In CSS, which HTML tag is used inside <head> to link an external stylesheet?',
    hint: 'It uses rel="stylesheet" and href="...".',
    answers: ['<link>', 'link'],
    explanation:
      '<link rel="stylesheet" href="theme.css"> connects an external CSS file to an HTML document.',
  },
  {
    id: 'webprog-css-q9',
    deckId: 'css',
    type: 'enumeration',
    prompt: 'Enumerate the 4 layers of the CSS Box Model from innermost to outermost.',
    hint: 'Starts with what is inside, then inner space, line, and outer space.',
    items: [
      { label: 'Content' },
      { label: 'Padding' },
      { label: 'Border' },
      { label: 'Margin' },
    ],
    requiredCount: 4,
    explanation:
      'Every CSS box consists of Content, Padding (inside the border), Border, and Margin (outside the border).',
  },
  {
    id: 'webprog-css-q10',
    deckId: 'css',
    type: 'enumeration',
    prompt: 'Enumerate the 3 ways to apply CSS to an HTML document.',
    hint: 'Inside an attribute, inside <head>, or in a separate .css file.',
    items: [
      { label: 'Inline', aliases: ['Inline CSS', 'Inline style'] },
      { label: 'Internal', aliases: ['Internal CSS', 'Embedded'] },
      { label: 'External', aliases: ['External CSS', 'External stylesheet'] },
    ],
    requiredCount: 3,
    explanation:
      'CSS can be applied Inline (style="..."), Internal (<style> in <head>), or External (<link rel="stylesheet" href="...">).',
  },

  // =========================================================
  // DECK 4: JS VARIABLES, LOGIC, FUNCTIONS & VALIDATION (10 Questions)
  // =========================================================
  {
    id: 'webprog-js-q1',
    deckId: 'js',
    type: 'multiple-choice',
    prompt: 'What is the output of console.log("25" + 5) compared to console.log(Number("25") + 5)?',
    hint: '+ concatenates when one operand is a string.',
    choices: [
      '"255" and 30',
      '30 and 30',
      '"255" and "255"',
      '25 and 30',
    ],
    correctIndex: 0,
    explanation:
      'Because "25" is a string, "25" + 5 concatenates to "255". Number("25") converts it to the number 25, so 25 + 5 equals 30.',
  },
  {
    id: 'webprog-js-q2',
    deckId: 'js',
    type: 'multiple-choice',
    prompt: 'What is the value of 10 === "10" in JavaScript?',
    hint: 'Strict equality checks both value and data type.',
    choices: [
      'true',
      'false',
      '10',
      'undefined',
    ],
    correctIndex: 1,
    explanation:
      '=== is strict equality: it returns false because 10 (number) and "10" (string) have different types.',
  },
  {
    id: 'webprog-js-q3',
    deckId: 'js',
    type: 'identification',
    prompt: 'Which JavaScript keyword declares a variable binding that cannot be reassigned later?',
    hint: 'Short for constant.',
    answers: ['const'],
    explanation:
      'const creates a variable binding that cannot be reassigned, whereas let allows reassignment.',
  },
  {
    id: 'webprog-js-q4',
    deckId: 'js',
    type: 'multiple-choice',
    prompt: 'A library allows a reservation only if a borrower is registered AND has fewer than 3 active loans. Which condition implements this?',
    hint: '"Fewer than 3" means 3 itself is not allowed.',
    choices: [
      'registered || loans < 3',
      'registered && loans <= 3',
      'registered && loans < 3',
      '!registered && loans < 3',
    ],
    correctIndex: 2,
    explanation:
      '&& requires both conditions to be true, and loans < 3 excludes 3.',
  },
  {
    id: 'webprog-js-q5',
    deckId: 'js',
    type: 'multiple-choice',
    prompt: 'What does this code print?\nlet available = 5;\nlet reserved = true;\nif (available > 0 && !reserved) {\n  console.log("Book now");\n} else {\n  console.log("Unavailable");\n}',
    hint: 'reserved is true, so what is !reserved?',
    choices: [
      'undefined',
      'Book now',
      'true',
      'Unavailable',
    ],
    correctIndex: 3,
    explanation:
      'available > 0 is true, but !reserved is false. Since && needs both sides to be true, the else branch runs and prints "Unavailable".',
  },
  {
    id: 'webprog-js-q6',
    deckId: 'js',
    type: 'multiple-choice',
    prompt: 'A function multiplies price * count and prints it with console.log(), but has no return statement. What value do you get if you assign the function call to a variable?',
    hint: 'console.log() only prints; it does not send a value back to the caller.',
    choices: [
      'undefined',
      '0',
      'The multiplied product',
      'null',
    ],
    correctIndex: 0,
    explanation:
      'A JavaScript function with no return statement always returns undefined to the caller.',
  },
  {
    id: 'webprog-js-q7',
    deckId: 'js',
    type: 'identification',
    prompt: 'In an interactive request form, what method is called on the submit event object (e.g., event.____()) to keep the page from reloading?',
    hint: 'Prevents the browser default form submission.',
    answers: ['preventDefault', 'event.preventDefault()', 'preventDefault()'],
    explanation:
      'Calling event.preventDefault() inside a submit event listener stops the browser from reloading the page so JavaScript can validate and update the DOM.',
  },
  {
    id: 'webprog-js-q8',
    deckId: 'js',
    type: 'multiple-choice',
    prompt: 'When JavaScript form validation fails on a user entry, what should the page do?',
    hint: 'Help the user fix their mistake without making them retype everything.',
    choices: [
      'Clear all form fields and reload the page immediately.',
      'Show a clear error message explaining how to fix it and keep the values already entered.',
      'Display the confirmation summary anyway.',
      'Hide the submit button permanently.',
    ],
    correctIndex: 1,
    explanation:
      'Good validation shows a helpful error message while preserving the entered values. Once valid, it clears any previous error and shows the confirmation.',
  },
  {
    id: 'webprog-js-q9',
    deckId: 'js',
    type: 'enumeration',
    prompt: 'Enumerate the 3 logical operators in JavaScript for AND, OR, and NOT.',
    hint: 'Symbols used in if conditions.',
    items: [
      { label: '&&', aliases: ['AND'] },
      { label: '||', aliases: ['OR'] },
      { label: '!', aliases: ['NOT'] },
    ],
    requiredCount: 3,
    explanation:
      '&& (AND) requires both conditions to be truthy, || (OR) requires at least one, and ! (NOT) negates a truthy/falsy value.',
  },
  {
    id: 'webprog-js-q10',
    deckId: 'js',
    type: 'enumeration',
    prompt: 'Enumerate the 4 basic JavaScript primitive data types covered in the midterm reviewer.',
    hint: 'Text, math values, true/false, and missing/unprovided value.',
    items: [
      { label: 'Number', aliases: ['Numbers'] },
      { label: 'String', aliases: ['Strings'] },
      { label: 'Boolean', aliases: ['Booleans'] },
      { label: 'undefined' },
    ],
    requiredCount: 4,
    explanation:
      'The four core types covered are Numbers (42, 3.5), Strings ("Hello"), Booleans (true, false), and undefined.',
  },
];

export const WEBPROG_SUBJECT: SubjectMeta = {
  id: 'webprog',
  code: 'WEBPROG',
  name: 'Web Programming',
  shortName: 'WEBPROG',
  description:
    'Git & GitHub workflows and GitHub Pages deployment, Web Basics & Browser DevTools, HTML Page Structure, Semantic HTML & Forms, CSS Selectors & Styling, CSS Cascade & Box Model, JavaScript Variables & Operators, and JavaScript Conditions, Functions & Form Validation.',
  decks: DECKS,
  questions: WEBPROG_QUESTIONS.map((q) => ({ ...q, subjectId: 'webprog' })),
};
