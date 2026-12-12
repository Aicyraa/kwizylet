import type { DeckMeta, QuizQuestion, SubjectMeta } from '../../types/quiz';

const DECKS: DeckMeta[] = [
  { id: 'all', shortLabel: 'All', label: 'All Topics (Weeks 1–3)' },
  { id: 'erd-review', shortLabel: 'Wk 1-2', label: 'Week 1–2: Review on ERD' },
  { id: 'sql-statements', shortLabel: 'Wk 3', label: 'Week 3: SQL Statements' },
  { id: 'custom', shortLabel: 'Custom', label: 'Custom Cards' },
];

const DATAMA_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // WEEK 1-2: REVIEW ON ERD (16 Questions)
  // =========================================================
  {
    id: 'datama-erd-q1',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'multiple-choice',
    prompt: 'What is the main purpose of an Entity-Relationship (ER) Model and ER Diagram?',
    hint: 'Think of how database designers plan the logical structure before building tables.',
    choices: [
      'It is a high-level conceptual data model and visual tool that explains the logical structure of a database and helps analyze data requirements systematically.',
      'It is a physical storage engine that stores rows and indexes on disk.',
      'It is a query language used to insert, update, and delete database rows.',
      'It is a user permission system that controls which accounts can read tables.',
    ],
    correctIndex: 0,
    explanation:
      'The Entity-Relationship (ER) Model is a high-level conceptual data model that helps analyze data requirements systematically, and the ER Diagram is the visual tool that displays entity sets and explains the logical structure of databases.',
  },
  {
    id: 'datama-erd-q2',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 3 core components of an ER Diagram.',
    hint: 'Objects/things, their properties, and how they connect.',
    items: [
      { label: 'Entities', aliases: ['Entity'] },
      { label: 'Attributes', aliases: ['Attribute'] },
      { label: 'Relationship', aliases: ['Relationships'] },
    ],
    requiredCount: 3,
    explanation:
      'The 3 core components of an ER Diagram are Entities, Attributes, and Relationships.',
  },
  {
    id: 'datama-erd-q3',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'identification',
    prompt: 'In ER Diagram notation, which shape represents an entity?',
    hint: 'A four-sided shape with 90-degree corners.',
    answers: ['Rectangle', 'Rectangles'],
    explanation:
      'In ER Diagram notation, Rectangles represent an entity, Ellipses represent an attribute, Diamonds represent a relationship, Lines link attributes to entities or entities to relationships, and Underline marks a primary key attribute.',
  },
  {
    id: 'datama-erd-q4',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'multiple-choice',
    prompt: 'In ER Diagram notation, what do Ellipses, Diamonds, and Underlines represent?',
    hint: 'One is a property, one is a connection, and one marks the unique identifier.',
    choices: [
      'Ellipses = attribute, Diamond = relationship, Underline = primary key attribute',
      'Ellipses = entity, Diamond = primary key, Underline = relationship',
      'Ellipses = relationship, Diamond = attribute, Underline = foreign key',
      'Ellipses = weak entity, Diamond = multi-value attribute, Underline = derived attribute',
    ],
    correctIndex: 0,
    explanation:
      'In ERD notation: Rectangles represent entities, Ellipses represent attributes, Diamonds represent relationships, Lines link them together, and Underline marks the primary key attribute.',
  },
  {
    id: 'datama-erd-q5',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 5 categories that an Entity can represent in an ERD.',
    hint: 'Who, where, physical thing, happening, and abstract idea.',
    items: [
      { label: 'Person', aliases: ['People'] },
      { label: 'Place', aliases: ['Places'] },
      { label: 'Object', aliases: ['Objects'] },
      { label: 'Event', aliases: ['Events'] },
      { label: 'Concept', aliases: ['Concepts'] },
    ],
    requiredCount: 5,
    explanation:
      'An entity can be a Person (Employee, Student, Patient), Place (Store, Building), Object (Machine, Product, Car), Event (Sale, Registration, Renewal), or Concept (Account, Course).',
  },
  {
    id: 'datama-erd-q6',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'multiple-choice',
    prompt: 'What is the difference between a Strong Entity and a Weak Entity?',
    hint: 'Focus on whether the entity has its own primary key.',
    choices: [
      'A Strong Entity has enough attributes (a primary key) to uniquely identify all its instances; a Weak Entity has no key attribute of its own and relies on another entity\'s primary key.',
      'A Strong Entity has many attributes; a Weak Entity has only one attribute.',
      'A Strong Entity cannot join any relationship; a Weak Entity joins every relationship.',
      'A Strong Entity is always a Person; a Weak Entity is always an Event or Concept.',
    ],
    correctIndex: 0,
    explanation:
      'A Strong Entity contains sufficient attributes (a primary key) to uniquely identify all its entities. A Weak Entity does not have its own key attribute and is uniquely identified by considering the primary key of another entity.',
  },
  {
    id: 'datama-erd-q7',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'identification',
    prompt: 'What type of entity lacks its own key attribute and can only be uniquely identified using the primary key of another entity?',
    hint: 'The opposite of a Strong Entity.',
    answers: ['Weak Entity', 'Weak'],
    explanation:
      'A Weak Entity does not have its own key attribute and depends on the primary key of another entity to be uniquely identified.',
  },
  {
    id: 'datama-erd-q8',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 5 types of Attributes in an ER Diagram.',
    hint: 'Think of atomic vs. split, calculated, and one value vs. many values.',
    items: [
      { label: 'Simple attribute', aliases: ['Simple'] },
      { label: 'Composite attribute', aliases: ['Composite'] },
      { label: 'Derived attribute', aliases: ['Derived'] },
      { label: 'Single-value attribute', aliases: ['Single-value', 'Single-valued', 'Single-valued attribute'] },
      { label: 'Multi-value attribute', aliases: ['Multi-value', 'Multi-valued', 'Multi-valued attribute'] },
    ],
    requiredCount: 5,
    explanation:
      'The 5 types of attributes are Simple, Composite, Derived, Single-value (single-valued), and Multi-value (multi-valued).',
  },
  {
    id: 'datama-erd-q9',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'identification',
    prompt: 'What type of attribute holds an atomic value that cannot be divided further (such as an 11-digit student mobile number)?',
    hint: 'It is not composite; it is the most basic type of attribute.',
    answers: ['Simple attribute', 'Simple'],
    explanation:
      'Simple attributes hold atomic values that cannot be divided further, such as a student\'s 11-digit mobile number.',
  },
  {
    id: 'datama-erd-q10',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'multiple-choice',
    prompt: 'A student\'s complete name made up of first_name and last_name is an example of which attribute type?',
    hint: 'It is built from more than one simple attribute.',
    choices: [
      'Composite attribute',
      'Simple attribute',
      'Derived attribute',
      'Multi-value attribute',
    ],
    correctIndex: 0,
    explanation:
      'Composite attributes are made of more than one simple attribute, such as a complete name composed of first_name and last_name.',
  },
  {
    id: 'datama-erd-q11',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'identification',
    prompt: 'What type of attribute does not exist in the physical database because its value is calculated from other attributes (e.g., age from date_of_birth)?',
    hint: 'Its value is "derived" from stored data.',
    answers: ['Derived attribute', 'Derived'],
    explanation:
      'Derived attributes do not exist in the physical database; instead, their values are derived from other attributes present in the database (like age from date_of_birth).',
  },
  {
    id: 'datama-erd-q12',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'multiple-choice',
    prompt: 'How do Single-value and Multi-value attributes differ?',
    hint: 'Compare Social_Security_Number with phone numbers or email addresses.',
    choices: [
      'A Single-value attribute holds only one value (e.g., Social_Security_Number), while a Multi-value attribute may hold more than one value (e.g., multiple phone numbers or email addresses).',
      'A Single-value attribute is always a primary key, while a Multi-value attribute is always a foreign key.',
      'A Single-value attribute cannot be stored in a database, while a Multi-value attribute is always derived.',
      'A Single-value attribute is made of sub-parts, while a Multi-value attribute is always atomic.',
    ],
    correctIndex: 0,
    explanation:
      'Single-value attributes contain a single value (like Social_Security_Number), whereas Multi-value attributes may contain more than one value (like multiple phone numbers or email_address values).',
  },
  {
    id: 'datama-erd-q13',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 4 types of Relationships in an ER Diagram.',
    hint: 'Count how many instances on each side connect to the other.',
    items: [
      { label: 'One-to-one', aliases: ['1:1', '1-to-1'] },
      { label: 'One-to-many', aliases: ['1:N', '1:M', '1-to-many'] },
      { label: 'Many-to-one', aliases: ['N:1', 'M:1', 'many-to-1'] },
      { label: 'Many-to-many', aliases: ['M:N', 'N:M', 'many-to-many'] },
    ],
    requiredCount: 4,
    explanation:
      'The 4 types of relationships are One-to-one, One-to-many, Many-to-one, and Many-to-many.',
  },
  {
    id: 'datama-erd-q14',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Cardinality Constraints used in an ER Diagram.',
    hint: 'Combine Mandatory/Optional with one/many.',
    items: [
      { label: 'Mandatory one' },
      { label: 'Mandatory many' },
      { label: 'Optional one' },
      { label: 'Optional many' },
    ],
    requiredCount: 4,
    explanation:
      'Cardinality constraints specify the number of entity instances associated with instances of another entity: Mandatory one, Mandatory many (one or many), Optional one, and Optional many (zero, one, or many).',
  },
  {
    id: 'datama-erd-q15',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 3 types of Relationship Notations in ER modeling.',
    hint: 'One is named after a bird\'s foot, one after its creator, and one is a standard modeling language.',
    items: [
      { label: "Crow's Foot Notation", aliases: ["Crow's Foot", 'Crows Foot Notation', 'Crows Foot'] },
      { label: "Chen's Notation", aliases: ["Chen's", 'Chens Notation', 'Chen'] },
      { label: 'UML Notation', aliases: ['UML'] },
    ],
    requiredCount: 3,
    explanation:
      "The 3 types of relationship notations are Crow's Foot Notation, Chen's Notation, and UML Notation.",
  },
  {
    id: 'datama-erd-q16',
    subjectId: 'datama',
    deckId: 'erd-review',
    type: 'enumeration',
    prompt: 'Enumerate the 5 steps to create an ER Diagram.',
    hint: 'Start by finding the entities, then relationships, cardinalities, attributes, and finally draw the diagram.',
    items: [
      { label: 'Entity Identification', aliases: ['Identify Entities', 'Step 1: Entity Identification'] },
      { label: 'Relationship Identification', aliases: ['Identify Relationships', 'Step 2: Relationship Identification'] },
      { label: 'Cardinality Identification', aliases: ['Identify Cardinality', 'Step 3: Cardinality Identification'] },
      { label: 'Identify Attributes', aliases: ['Attribute Identification', 'Step 4: Identify Attributes'] },
      { label: 'Create the ERD', aliases: ['Draw the ERD', 'Step 5: Create the ERD'] },
    ],
    requiredCount: 5,
    explanation:
      'The 5 steps to create an ER Diagram are: (1) Entity Identification, (2) Relationship Identification, (3) Cardinality Identification, (4) Identify Attributes, and (5) Create the ERD.',
  },

  // =========================================================
  // WEEK 3: SQL STATEMENTS (18 Questions)
  // =========================================================
  {
    id: 'datama-sql-q1',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'identification',
    prompt: 'What does the acronym SQL stand for?',
    hint: 'The standard language for talking to a relational database.',
    answers: ['Structured Query Language'],
    explanation:
      'SQL stands for Structured Query Language. Developed at IBM in the 1970s and now an ANSI/ISO standard, SQL statements end with a semicolon (;).',
  },
  {
    id: 'datama-sql-q2',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'enumeration',
    prompt: 'Enumerate the 3 families of SQL commands.',
    hint: 'One defines structure, one works with rows, and one controls access.',
    items: [
      { label: 'Data Definition Language (DDL)', aliases: ['DDL', 'Data Definition Language'] },
      { label: 'Data Manipulation Language (DML)', aliases: ['DML', 'Data Manipulation Language'] },
      { label: 'Data Control Language (DCL)', aliases: ['DCL', 'Data Control Language'] },
    ],
    requiredCount: 3,
    explanation:
      'SQL commands fall into three families: Data Definition Language (DDL) for structure, Data Manipulation Language (DML) for data rows, and Data Control Language (DCL) for access control.',
  },
  {
    id: 'datama-sql-q3',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'enumeration',
    prompt: 'Enumerate the 5 Data Definition Language (DDL) commands.',
    hint: 'Build, change, delete, empty, and give a new name.',
    items: [
      { label: 'CREATE' },
      { label: 'ALTER' },
      { label: 'DROP' },
      { label: 'TRUNCATE' },
      { label: 'RENAME' },
    ],
    requiredCount: 5,
    explanation:
      'The 5 DDL commands are CREATE, ALTER, DROP, TRUNCATE, and RENAME. DDL changes are saved immediately (auto-committed).',
  },
  {
    id: 'datama-sql-q4',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'Which SQL data type is used to store exact numbers, such as prices?',
    hint: 'It takes precision (p) and scale (s) parameters.',
    choices: [
      'DECIMAL(p,s)',
      'INT',
      'VARCHAR(n)',
      'DATE',
    ],
    correctIndex: 0,
    explanation:
      'DECIMAL(p,s) stores exact numbers such as prices. INT stores whole numbers, VARCHAR(n) stores variable-length text up to n characters, CHAR(n) stores fixed-length text of n characters, and DATE stores YYYY-MM-DD dates.',
  },
  {
    id: 'datama-sql-q5',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'What is the difference between VARCHAR(n) and CHAR(n)?',
    hint: 'Compare "up to n" with "exactly n".',
    choices: [
      'VARCHAR(n) stores text up to n characters, while CHAR(n) stores text of exactly n characters.',
      'VARCHAR(n) stores numbers, while CHAR(n) stores dates.',
      'VARCHAR(n) is fixed-length, while CHAR(n) is variable-length.',
      'VARCHAR(n) only stores 1 character, while CHAR(n) stores unlimited characters.',
    ],
    correctIndex: 0,
    explanation:
      'VARCHAR(n) stores text up to n characters, whereas CHAR(n) stores text of exactly n characters.',
  },
  {
    id: 'datama-sql-q6',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'enumeration',
    prompt: 'Enumerate the 5 common SQL constraints used to keep table data valid.',
    hint: 'Keys, required values, no duplicates, and fallback values.',
    items: [
      { label: 'PRIMARY KEY' },
      { label: 'FOREIGN KEY' },
      { label: 'NOT NULL' },
      { label: 'UNIQUE' },
      { label: 'DEFAULT' },
    ],
    requiredCount: 5,
    explanation:
      'The 5 common constraints are PRIMARY KEY (unique and not null), FOREIGN KEY (must match a key in another table), NOT NULL (value is required), UNIQUE (no duplicate values), and DEFAULT (value used when none is given).',
  },
  {
    id: 'datama-sql-q7',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'In CREATE TABLE course, why is UNIQUE placed on employee_id INT UNIQUE along with FOREIGN KEY (employee_id) REFERENCES professor(employee_id)?',
    hint: 'Remember the rule from the ERD: a professor can deliver only one course.',
    choices: [
      'To enforce the one-to-one cardinality so one professor can deliver only one course.',
      'To allow multiple professors to share the same course_id.',
      'To make employee_id optional and allow NULL primary keys.',
      'To automatically delete the professor row when a course is updated.',
    ],
    correctIndex: 0,
    explanation:
      'FOREIGN KEY links each course to an existing professor, while UNIQUE ensures each employee_id appears at most once in course—enforcing the one-to-one cardinality from the ERD.',
  },
  {
    id: 'datama-sql-q8',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'Which ALTER TABLE statement correctly changes the data type of student_name to VARCHAR(150)?',
    hint: 'Look for the keyword used to change an existing column\'s data type.',
    choices: [
      'ALTER TABLE student MODIFY student_name VARCHAR(150);',
      'ALTER TABLE student ADD student_name VARCHAR(150);',
      'ALTER TABLE student RENAME COLUMN student_name TO VARCHAR(150);',
      'ALTER TABLE student DROP COLUMN student_name VARCHAR(150);',
    ],
    correctIndex: 0,
    explanation:
      'ALTER TABLE ... MODIFY changes a column\'s data type, ADD adds a column, RENAME COLUMN renames a column, and DROP COLUMN removes a column.',
  },
  {
    id: 'datama-sql-q9',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'enumeration',
    prompt: 'Enumerate the 4 Data Manipulation Language (DML) commands.',
    hint: 'Add rows, read rows, edit rows, and remove rows.',
    items: [
      { label: 'INSERT' },
      { label: 'SELECT' },
      { label: 'UPDATE' },
      { label: 'DELETE' },
    ],
    requiredCount: 4,
    explanation:
      'The 4 DML commands are INSERT, SELECT, UPDATE, and DELETE. They work with the records (rows) stored inside tables.',
  },
  {
    id: 'datama-sql-q10',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'When using INSERT INTO student (student_id, student_name) VALUES (...), how should values be formatted?',
    hint: 'Think about quotes for text vs. numbers and the order of columns.',
    choices: [
      'Text and dates go in single quotes, numbers do not, and values follow the column order you list.',
      'Numbers go in single quotes, text does not, and values are matched alphabetically.',
      'All values must be wrapped in double quotes regardless of data type.',
      'Only primary key values need single quotes.',
    ],
    correctIndex: 0,
    explanation:
      'In INSERT statements, text and dates go in single quotes while numbers do not, and values must follow the column order listed.',
  },
  {
    id: 'datama-sql-q11',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'In a SELECT statement, which clause filters rows and which clause sets the sort order?',
    hint: 'One picks "which rows", the other picks ASC or DESC.',
    choices: [
      'WHERE filters which rows are returned; ORDER BY sets the sort order (ASC or DESC).',
      'FROM filters which rows are returned; SELECT sets the sort order.',
      'ORDER BY filters which rows are returned; WHERE sets the sort order.',
      'SELECT filters which rows are returned; FROM sets the sort order.',
    ],
    correctIndex: 0,
    explanation:
      'In SELECT queries: SELECT chooses columns, FROM chooses the table, WHERE filters which rows are returned, and ORDER BY sets the sort order (ASC or DESC).',
  },
  {
    id: 'datama-sql-q12',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'What happens if you run UPDATE or DELETE without a WHERE clause?',
    hint: 'There is no filter to limit which rows are targeted.',
    choices: [
      'Every row in the table is updated or removed.',
      'SQL throws a syntax error and refuses to run.',
      'Only the first row in the table is affected.',
      'The entire table structure is dropped.',
    ],
    correctIndex: 0,
    explanation:
      'Without a WHERE clause, UPDATE changes every row in the table to the new value and DELETE removes every row in the table. Always test the condition first with a SELECT using the same WHERE.',
  },
  {
    id: 'datama-sql-q13',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'How do DELETE, TRUNCATE, and DROP differ?',
    hint: 'Compare command type (DML vs. DDL), WHERE support, table structure, and rollback.',
    choices: [
      'DELETE (DML) removes selected rows using WHERE and can be rolled back; TRUNCATE (DDL) removes all rows while keeping the empty structure; DROP (DDL) removes the whole table.',
      'DELETE (DDL) removes the whole table; TRUNCATE (DML) removes selected rows; DROP (DML) keeps the table structure.',
      'DELETE and TRUNCATE both delete the table structure; only DROP keeps the empty table.',
      'All three are DML commands that allow a WHERE clause and can be rolled back in MySQL.',
    ],
    correctIndex: 0,
    explanation:
      'DELETE is DML (removes selected rows with WHERE, keeps structure, can be rolled back in a transaction). TRUNCATE is DDL (removes all rows without WHERE, keeps structure, cannot be rolled back in MySQL). DROP is DDL (deletes the whole table structure and data, cannot be rolled back in MySQL).',
  },
  {
    id: 'datama-sql-q14',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'identification',
    prompt: 'Which DDL command removes all rows from a table quickly while keeping the empty table structure, and cannot be rolled back in MySQL?',
    hint: 'It empties the table without deleting the table itself.',
    answers: ['TRUNCATE', 'TRUNCATE TABLE'],
    explanation:
      'TRUNCATE (e.g., TRUNCATE TABLE student;) is a DDL command that removes all rows quickly while keeping the empty table structure, and it cannot be undone with ROLLBACK in MySQL.',
  },
  {
    id: 'datama-sql-q15',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'enumeration',
    prompt: 'Enumerate the 2 Data Control Language (DCL) commands.',
    hint: 'One gives privileges TO a user; the other takes them back FROM a user.',
    items: [
      { label: 'GRANT' },
      { label: 'REVOKE' },
    ],
    requiredCount: 2,
    explanation:
      'The 2 DCL commands are GRANT (gives privileges TO a user) and REVOKE (takes privileges back FROM a user).',
  },
  {
    id: 'datama-sql-q16',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'identification',
    prompt: 'What security principle means giving each database user only the privileges they actually need?',
    hint: 'Principle of _____ privilege.',
    answers: ['Principle of least privilege', 'Least privilege'],
    explanation:
      'The principle of least privilege means giving each user only the privileges they need (e.g., SELECT, INSERT, UPDATE, DELETE, or ALL).',
  },
  {
    id: 'datama-sql-q17',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'multiple-choice',
    prompt: 'Which DCL statement gives SELECT, INSERT, and UPDATE privileges on every table in university to \'registrar\'@\'localhost\'?',
    hint: 'GRANT uses TO, and every table in a database uses database.*.',
    choices: [
      "GRANT SELECT, INSERT, UPDATE ON university.* TO 'registrar'@'localhost';",
      "GRANT SELECT, INSERT, UPDATE ON university.* FROM 'registrar'@'localhost';",
      "REVOKE SELECT, INSERT, UPDATE ON university.* TO 'registrar'@'localhost';",
      "GRANT ALL ON university.student FROM 'registrar'@'localhost';",
    ],
    correctIndex: 0,
    explanation:
      "GRANT privileges ON database.table TO 'user'@'host'; gives permissions, and university.* targets every table in the university database.",
  },
  {
    id: 'datama-sql-q18',
    subjectId: 'datama',
    deckId: 'sql-statements',
    type: 'identification',
    prompt: 'Which SQL command lets an administrator check what privileges a user account currently has?',
    hint: '____ GRANTS FOR \'user\'@\'host\';',
    answers: ['SHOW GRANTS', 'SHOW GRANTS FOR'],
    explanation:
      "SHOW GRANTS FOR 'registrar'@'localhost'; displays the privileges currently assigned to that user account.",
  },
];

export const DATAMA_SUBJECT: SubjectMeta = {
  id: 'datama',
  code: 'DATAMA',
  name: 'Database Management (DATAMA2)',
  shortName: 'DATAMA',
  description:
    'Week 1–2 (Review on ERD: entities, attributes, relationships, cardinalities, and notations) and Week 3 (SQL Statements: DDL, DML, and DCL commands, data types, constraints, and privileges)',
  decks: DECKS,
  questions: DATAMA_QUESTIONS,
};
