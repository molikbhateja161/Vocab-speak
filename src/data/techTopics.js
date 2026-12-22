export const TECH_LEVELS = [
  { id: "beginner", label: "Basics" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
];

export const TECH_DURATIONS = [
  { seconds: 90, label: "90s" },
  { seconds: 120, label: "2 min" },
  { seconds: 180, label: "3 min" },
];

const subtopic = (
  id,
  title,
  prompt,
  expectedConcepts,
  source,
  referencePath,
  durationSeconds = 90
) => ({
  id,
  title,
  prompt,
  expectedConcepts,
  durationSeconds,
  sourceLabel: source,
});

const topic = (id, title, description, subtopics) => ({
  id,
  title,
  description,
  subtopics,
});

const track = (id, title, description, beginner, intermediate, advanced) => ({
  id,
  title,
  description,
  levels: { beginner, intermediate, advanced },
});

export const TECH_TRACKS = [
  track("java", "Java", "Java syntax, object-oriented programming, collections, and concurrency.", [
    topic("syntax-variables", "Java Syntax & Variables", "Build accurate Java statements, values, and expressions.", [
      subtopic("syntax-data-types", "Syntax & Data Types", "Explain Java statement syntax and primitive data types using a small class. Show how declaration, initialization, and type choice work together.", ["class and main method", "statements and semicolons", "primitive values", "variable declaration"], "Java Syntax & Data Types", "java/java_data_types.asp"),
      subtopic("casting-operators", "Type Casting & Operators", "Explain widening and narrowing casts in Java, then demonstrate arithmetic, comparison, and logical operators in one example.", ["implicit widening", "explicit narrowing", "operator precedence", "boolean expressions"], "Java Type Casting & Operators", "java/java_type_casting.asp"),
      subtopic("strings-math", "Strings & Math", "Explain common Java String operations and Math methods through a short text-and-number example. Include immutability and numeric results.", ["String immutability", "length and substring", "concatenation", "Math max min round"], "Java Strings & Math", "java/java_strings.asp"),
    ]),
    topic("methods", "Java Methods", "Decompose behavior into reusable, understandable Java methods.", [
      subtopic("methods-parameters", "Methods & Parameters", "Explain how to declare and call a Java method with parameters and a return value. Distinguish arguments, parameters, and return types.", ["method signature", "parameters and arguments", "return values", "void methods"], "Java Methods & Parameters", "java/java_methods.asp"),
      subtopic("method-overloading", "Method Overloading", "Explain Java method overloading and how the compiler selects an overload. Contrast valid overloads with methods that differ only by return type.", ["same method name", "parameter lists", "compile-time selection", "return type alone is insufficient"], "Java Method Overloading", "java/java_method_overloading.asp"),
      subtopic("scope-recursion", "Scope & Recursion", "Explain Java variable scope and recursion using a countdown or factorial. Identify local visibility, the recursive call, and the base case.", ["local scope", "block scope", "base case", "recursive call stack"], "Java Scope & Recursion", "java/java_scope.asp", 120),
    ]),
    topic("control-flow-arrays", "Control Flow & Arrays", "Control execution and work with fixed-size Java collections.", [
      subtopic("if-else-switch", "If/Else & Switch", "Compare Java if/else chains with switch statements for branching on a value. Explain conditions, cases, break, and default.", ["boolean conditions", "else branches", "switch cases", "break and default"], "Java If/Else & Switch", "java/java_if_else.asp"),
      subtopic("loops", "While & For Loops", "Compare Java while, do/while, and for loops. Explain initialization, condition checks, updates, and how to avoid an infinite loop.", ["loop condition", "initialization and update", "do/while first pass", "termination"], "Java While & For Loops", "java/java_for_loop.asp"),
      subtopic("arrays", "Java Arrays", "Explain Java array declaration, indexing, length, and traversal. Include why an invalid index fails and when an array fits better than a resizable collection.", ["fixed size", "zero-based indexes", "array length", "for-loop traversal"], "Java Arrays", "java/java_arrays.asp"),
    ]),
  ], [
    topic("classes-oop", "Java Classes / OOP", "Explain the core object-oriented building blocks of Java.", [
      subtopic("classes-objects", "Classes & Objects", "Explain the difference between a Java class and an object using a real-world example. Include fields, methods, and independent instances.", ["class as a blueprint", "object instances", "fields and methods", "object state"], "Java Classes/Objects", "java/java_oop.asp"),
      subtopic("constructors-modifiers", "Constructors & Modifiers", "Explain how Java constructors initialize objects and how access modifiers control visibility. Compare public, private, protected, and default access.", ["constructor name and parameters", "this keyword", "access levels", "encapsulated construction"], "Java Constructors & Modifiers", "java/java_constructors.asp"),
      subtopic("encapsulation", "Encapsulation (Getters & Setters)", "Explain Java encapsulation with private fields and public getters and setters. Show where validation protects an object invariant.", ["private state", "getters and setters", "controlled access", "validation"], "Java Encapsulation", "java/java_encapsulation.asp"),
      subtopic("inheritance-polymorphism", "Inheritance (extends) & Polymorphism", "Explain Java inheritance with extends and runtime polymorphism through overridden methods. Include a superclass reference and one design trade-off.", ["extends", "method overriding", "dynamic dispatch", "superclass references"], "Java Inheritance & Polymorphism", "java/java_polymorphism.asp", 120),
      subtopic("abstraction", "Abstraction (abstract Classes & interface)", "Compare Java abstract classes and interfaces as abstraction tools. Explain abstract methods, implementation, and when each contract is useful.", ["abstract classes", "interface contracts", "implemented methods", "multiple interfaces"], "Java Abstraction & Interfaces", "java/java_interface.asp", 120),
      subtopic("inner-classes-enums", "Inner Classes & Enums", "Explain why Java uses inner classes and enums. Compare a nested helper class with a fixed set of named constants such as application states.", ["nested class access", "static nested classes", "enum constants", "type-safe fixed values"], "Java Inner Classes & Enums", "java/java_enums.asp"),
    ]),
    topic("exceptions-files", "Java Exceptions & Files", "Handle failures and file input/output explicitly in Java.", [
      subtopic("exceptions", "try...catch...finally & throw", "Explain Java try/catch/finally and throw using a failing operation. Describe exception propagation, cleanup, and when to create an exception.", ["try and catch", "finally cleanup", "throw and throws", "exception propagation"], "Java Exceptions", "java/java_try_catch.asp", 120),
      subtopic("file-handling", "File Handling (File, FileWriter, Scanner)", "Explain Java file handling with File, FileWriter, and Scanner. Trace creating, writing, reading, and closing a text file safely.", ["File metadata", "FileWriter output", "Scanner input", "closing resources"], "Java Files", "java/java_files.asp", 120),
    ]),
  ], [
    topic("data-structures", "Java Data Structures", "Choose and traverse common Java collection types.", [
      subtopic("arraylist-linkedlist", "ArrayList & LinkedList", "Compare Java ArrayList and LinkedList for a changing collection. Explain resizing, node links, access patterns, and common operations.", ["dynamic array", "linked nodes", "random access", "insertion trade-offs"], "Java ArrayList & LinkedList", "java/java_linkedlist.asp", 120),
      subtopic("hashmap-hashset", "HashMap & HashSet", "Compare Java HashMap and HashSet using a catalog or membership example. Explain keys, values, uniqueness, and lookup.", ["key-value pairs", "unique elements", "hash-based lookup", "iteration"], "Java HashMap & HashSet", "java/java_hashmap.asp"),
      subtopic("wrappers-iterators", "Wrapper Classes & Iterators", "Explain Java wrapper classes and iterators in collections. Cover autoboxing, unboxing, hasNext, next, and safe traversal.", ["primitive wrappers", "autoboxing", "Iterator hasNext and next", "collection traversal"], "Java Wrapper Classes & Iterator", "java/java_iterator.asp"),
    ]),
    topic("threads-lambdas", "Threads & Lambdas", "Reason about concurrent execution and concise behavior-oriented Java code.", [
      subtopic("threads-runnable", "Thread vs Runnable & Concurrency Problems", "Compare extending Thread with implementing Runnable in Java. Explain shared-state races and why synchronization may be needed.", ["Thread subclass", "Runnable task", "shared mutable state", "race conditions"], "Java Threads", "java/java_threads.asp", 120),
      subtopic("lambda-expressions", "Lambda Expressions", "Explain Java lambda syntax and functional interfaces through a short consumer or comparator example. Show how parameters and a body become behavior.", ["functional interfaces", "arrow syntax", "parameters and body", "behavior as a value"], "Java Lambda Expressions", "java/java_lambda.asp"),
      subtopic("advanced-sorting", "Advanced Sorting (Comparable & Comparator)", "Compare Comparable and Comparator for advanced Java sorting. Explain natural ordering, custom orderings, and compareTo or compare results.", ["natural ordering", "compareTo", "Comparator compare", "negative zero positive results"], "Java Advanced Sorting", "java/java_advanced_sorting.asp", 120),
    ]),
  ]),

  track("python", "Python", "Python foundations, functions, objects, files, and standard tooling.", [
    topic("foundations", "Python Foundations", "Use Python's core values and built-in collection types accurately.", [
      subtopic("data-types", "Data Types", "Explain common Python data types and how type conversion works. Use numbers, strings, booleans, and type inspection in an example.", ["dynamic typing", "numeric and text types", "booleans", "type conversion"], "Python Data Types", "python/python_datatypes.asp"),
      subtopic("lists-tuples", "Lists & Tuples", "Compare Python lists and tuples through a small collection. Explain ordering, indexing, mutability, and when each type communicates intent.", ["ordered sequences", "list mutation", "tuple immutability", "indexing and slicing"], "Python Lists & Tuples", "python/python_tuples.asp"),
      subtopic("sets-dictionaries", "Sets & Dictionaries", "Compare Python sets and dictionaries. Explain unique unordered members versus key-value mappings with practical lookup examples.", ["unique set members", "dictionary keys and values", "membership", "lookup"], "Python Sets & Dictionaries", "python/python_dictionaries.asp"),
    ]),
    topic("functions", "Python Functions", "Define flexible functions and reason about Python scope.", [
      subtopic("defining-functions", "Defining Functions (def)", "Explain how def defines a Python function with parameters and a return value. Trace one call from arguments to its result.", ["def statement", "parameters and arguments", "return values", "function calls"], "Python Functions", "python/python_functions.asp"),
      subtopic("args-kwargs", "*args & **kwargs", "Explain Python *args and **kwargs using a function that accepts variable positional and keyword arguments. Show how each value is collected.", ["arbitrary positional arguments", "arbitrary keyword arguments", "tuple collection", "dictionary collection"], "Python *args & **kwargs", "python/python_functions_args.asp", 120),
      subtopic("lambda-scope", "Lambda Functions & Scope", "Explain Python lambda expressions and local, enclosing, and global scope. Include why a short lambda can help and when def is clearer.", ["anonymous functions", "single expression", "local and global scope", "LEGB lookup"], "Python Lambda & Scope", "python/python_scope.asp"),
    ]),
  ], [
    topic("oop", "Python OOP", "Model state and behavior with Python classes and inheritance.", [
      subtopic("classes-init", "Classes & __init__()", "Explain Python classes and __init__ using an object with initialized attributes. Distinguish the class definition from each created instance.", ["class definitions", "__init__ initialization", "instance attributes", "object creation"], "Python Classes & __init__", "python/python_classes.asp"),
      subtopic("self-methods", "self & Object Methods", "Explain self in Python object methods and how methods read or change instance state. Clarify why self is written but not passed explicitly at call time.", ["self reference", "instance methods", "attribute access", "implicit receiver"], "Python self & Object Methods", "python/python_classes.asp"),
      subtopic("inheritance-super", "Inheritance & super()", "Explain Python inheritance and super() through a parent and child class. Show reused initialization and an overridden method.", ["parent and child classes", "super()", "method overriding", "inherited behavior"], "Python Inheritance & super()", "python/python_inheritance.asp", 120),
      subtopic("polymorphism", "Polymorphism", "Explain Python polymorphism using different classes that support the same method name. Include duck typing and shared interfaces.", ["same operation different types", "duck typing", "method overriding", "shared behavior"], "Python Polymorphism", "python/python_polymorphism.asp"),
    ]),
    topic("modules-errors", "Python Modules & Errors", "Organize Python code and handle failures without hiding cleanup.", [
      subtopic("modules", "Python Modules (import, from, dir())", "Explain Python modules with import, from, and dir(). Show how a module namespace is reused and inspected.", ["module files", "import and from", "namespaces", "dir() inspection"], "Python Modules", "python/python_modules.asp"),
      subtopic("exceptions", "try...except...else...finally", "Explain Python try, except, else, and finally using an operation that may fail. Distinguish the success path from cleanup that always runs.", ["exception handling", "else after success", "finally cleanup", "specific exceptions"], "Python Try Except", "python/python_try_except.asp", 120),
    ]),
  ], [
    topic("file-handling", "File Handling", "Read, write, and remove Python files with explicit modes and cleanup.", [
      subtopic("open-modes", "open() Modes (r/a/w/x/t/b)", "Explain Python open() modes r, a, w, x, t, and b. Compare reading, appending, overwriting, exclusive creation, text, and binary behavior.", ["read and append", "write and exclusive create", "text and binary modes", "file handles"], "Python File Open Modes", "python/python_file_open.asp", 120),
      subtopic("read-write-delete", "Reading, Writing & Deleting Files (os.remove)", "Explain Python file reading, writing, and deletion with open(), context managers, and os.remove. Include safe cleanup and missing-file errors.", ["read and write methods", "with statements", "os.remove", "missing-file handling"], "Python File Handling", "python/python_file_remove.asp", 120),
    ]),
    topic("internals-tooling", "Python Internals & Tooling", "Use lazy iteration and common Python data/package workflows.", [
      subtopic("iterators-generators", "Iterators & Generators", "Explain Python iterators and generators using iter, next, and yield. Compare lazy values with constructing a complete list.", ["iterator protocol", "iter and next", "yield", "lazy evaluation"], "Python Iterators & Generators", "python/python_iterators.asp", 120),
      subtopic("json-pip", "JSON & PIP Package Workflows", "Explain Python JSON serialization and a basic PIP workflow. Cover loads, dumps, installing a package, and importing it.", ["json.loads", "json.dumps", "PIP install", "package imports"], "Python JSON & PIP", "python/python_pip.asp"),
    ]),
  ]),

  track("javascript-typescript", "JavaScript & TypeScript", "Browser JavaScript, asynchronous execution, and TypeScript safety.", [
    topic("js-basics", "JS Basics", "Build JavaScript values, functions, objects, and arrays.", [
      subtopic("variables-data-types", "Variables (let, const, var) & Data Types", "Compare let, const, and var in JavaScript and explain primitive versus object data types. Include scope and reassignment differences.", ["block scope", "const binding", "var function scope", "primitive and object types"], "JavaScript Variables & Data Types", "js/js_datatypes.asp"),
      subtopic("functions-arrow", "JS Functions & Arrow Syntax", "Explain JavaScript function declarations, expressions, and arrow syntax. Compare parameters, return values, and concise bodies.", ["function declarations", "arrow functions", "parameters and returns", "implicit return"], "JavaScript Functions & Arrow Syntax", "js/js_arrow_function.asp"),
      subtopic("objects-arrays", "JS Objects & Arrays", "Explain JavaScript objects and arrays using related records. Cover properties, indexes, methods, and choosing keyed versus ordered data.", ["object properties", "array indexes", "array methods", "keyed versus ordered data"], "JavaScript Objects & Arrays", "js/js_arrays.asp"),
    ]),
    topic("ts-core-types", "TS Core Types", "Make TypeScript values and collection shapes explicit.", [
      subtopic("simple-types-inference", "Simple Types & Inference", "Explain TypeScript simple types and inference. Compare explicit annotations with types inferred from initial values.", ["string number boolean", "type annotations", "type inference", "compile-time errors"], "TypeScript Simple Types", "typescript/typescript_simple_types.php"),
      subtopic("arrays-tuples-enums", "Arrays, Tuples & Enums", "Compare TypeScript arrays, tuples, and enums. Explain homogeneous lists, fixed-position tuples, and named constant sets.", ["typed arrays", "fixed tuple positions", "numeric and string enums", "type checking"], "TypeScript Arrays, Tuples & Enums", "typescript/typescript_tuples.php", 120),
    ]),
  ], [
    topic("js-dom-web-apis", "JS DOM & Web APIs", "Connect JavaScript to page elements, network data, storage, and timers.", [
      subtopic("dom-events", "DOM Methods & Event Listeners", "Explain JavaScript DOM selection and event listeners through a button that updates page content. Distinguish DOM methods from event callbacks.", ["querySelector or getElementById", "DOM updates", "addEventListener", "event objects"], "JavaScript DOM Methods & Events", "js/js_htmldom_events.asp"),
      subtopic("json-fetch", "JSON Parse/Stringify & Fetch API", "Explain JSON.parse, JSON.stringify, and the Fetch API in a request workflow. Include response parsing and rejection handling.", ["JSON serialization", "JSON parsing", "fetch promises", "response and error handling"], "JavaScript JSON & Fetch", "js/js_api_fetch.asp", 120),
      subtopic("storage-timing", "Web Storage & Timing (setTimeout/setInterval)", "Explain Web Storage and JavaScript timing functions. Compare localStorage with sessionStorage and setTimeout with setInterval.", ["localStorage", "sessionStorage", "one-shot timeout", "repeated interval and cleanup"], "JavaScript Web Storage & Timing", "js/js_timing.asp"),
    ]),
    topic("ts-interfaces-classes", "TS Interfaces & Classes", "Model TypeScript contracts, alternatives, and class visibility.", [
      subtopic("interfaces-type-aliases", "Interfaces & Type Aliases", "Compare TypeScript interfaces and type aliases for describing object shapes. Explain extension, reuse, and where each communicates intent.", ["object contracts", "interface extension", "type aliases", "structural typing"], "TypeScript Interfaces & Type Aliases", "typescript/typescript_interfaces.php"),
      subtopic("unions-casting", "Union Types & Casting", "Explain TypeScript union types and casting with a value that may have several shapes. Include narrowing before unsafe property access.", ["union alternatives", "type narrowing", "as casting", "runtime uncertainty"], "TypeScript Union Types & Casting", "typescript/typescript_union_types.php", 120),
      subtopic("classes-access-modifiers", "TS Classes & Access Modifiers", "Explain TypeScript classes and public, private, and protected members. Show how constructors and visibility protect object state.", ["class fields and methods", "constructor initialization", "private and protected", "public API"], "TypeScript Classes & Access Modifiers", "typescript/typescript_classes.php"),
    ]),
  ], [
    topic("js-execution-async", "JS Execution & Async", "Reason about JavaScript bindings, callbacks, and promise-based control flow.", [
      subtopic("scope-closures-bind", "Scope & Closures (call/apply/bind)", "Explain JavaScript scope and closures, then compare call, apply, and bind for controlling this. Use one function in several contexts.", ["lexical scope", "captured bindings", "explicit this", "call apply bind differences"], "JavaScript Scope, Closures & bind", "js/js_function_bind.asp", 120),
      subtopic("callbacks-promises-async", "Callbacks, Promises & async/await", "Trace JavaScript asynchronous work from callbacks to promises and async/await. Explain settlement, chaining, and error handling.", ["callback scheduling", "promise settlement", "then and catch", "async/await error handling"], "JavaScript Promises & async/await", "js/js_async.asp", 120),
    ]),
    topic("ts-generics-safety", "TS Generics & Safety", "Reuse TypeScript types without giving up precise checking.", [
      subtopic("generics", "TS Generics (Functions, Classes, Interfaces)", "Explain TypeScript generics in a function, class, and interface. Show how a type parameter preserves relationships between inputs and outputs.", ["generic type parameters", "inference", "generic constraints", "reusable typed APIs"], "TypeScript Generics", "typescript/typescript_generics.php", 120),
      subtopic("type-guards-null", "Type Guards & Null Handling", "Explain TypeScript type guards and null handling with optional values. Cover typeof, instanceof, optional chaining, and nullish coalescing.", ["typeof and instanceof", "control-flow narrowing", "optional chaining", "nullish coalescing"], "TypeScript Null & Type Guards", "typescript/typescript_null.php"),
    ]),
  ]),

  track("sql", "SQL", "SQL queries, joins, grouping, schema constraints, and procedures.", [
    topic("statements", "SQL Statements", "Read and change relational rows with core SQL statements.", [
      subtopic("select-distinct-where", "SELECT, DISTINCT & WHERE", "Explain SQL SELECT, DISTINCT, and WHERE using a customer table. Show column selection, duplicate removal, and row filtering.", ["selected columns", "duplicate elimination", "filter predicates", "result rows"], "SQL SELECT, DISTINCT & WHERE", "sql/sql_where.asp"),
      subtopic("order-logical", "ORDER BY & Logical Operators", "Explain SQL ORDER BY with AND, OR, and NOT. Include sort direction and parentheses for clear predicate precedence.", ["ASC and DESC", "AND OR NOT", "predicate precedence", "sorted results"], "SQL ORDER BY & Operators", "sql/sql_orderby.asp"),
      subtopic("insert-update-delete", "INSERT INTO, UPDATE & DELETE", "Compare SQL INSERT INTO, UPDATE, and DELETE. Explain target columns and why UPDATE and DELETE need careful WHERE clauses.", ["new rows", "existing-row changes", "row deletion", "WHERE safety"], "SQL INSERT, UPDATE & DELETE", "sql/sql_update.asp", 120),
    ]),
    topic("filtering-aggregations", "Filtering & Aggregations", "Filter values and summarize relational result sets.", [
      subtopic("aggregate-functions", "MIN/MAX/COUNT/SUM/AVG", "Explain SQL MIN, MAX, COUNT, SUM, and AVG using an orders table. Compare row-level values with aggregate results.", ["minimum and maximum", "row counting", "sum and average", "NULL aggregate behavior"], "SQL Aggregate Functions", "sql/sql_count.asp"),
      subtopic("like-wildcards-in-between", "LIKE, Wildcards, IN & BETWEEN", "Explain SQL LIKE patterns, wildcards, IN lists, and BETWEEN ranges. Compare text matching with discrete and range filters.", ["percent and underscore wildcards", "IN value lists", "inclusive BETWEEN", "pattern matching"], "SQL LIKE, IN & BETWEEN", "sql/sql_like.asp"),
    ]),
  ], [
    topic("joins", "SQL Joins", "Combine related tables while controlling unmatched rows.", [
      subtopic("inner-left-join", "INNER JOIN vs LEFT JOIN", "Compare SQL INNER JOIN and LEFT JOIN using customers and orders. Explain matched rows and preserved unmatched left rows.", ["join keys", "matched rows", "left-row preservation", "NULL unmatched columns"], "SQL INNER & LEFT JOIN", "sql/sql_join_left.asp", 120),
      subtopic("right-full-self-join", "RIGHT JOIN, FULL JOIN & SELF JOIN", "Explain SQL RIGHT JOIN, FULL JOIN, and SELF JOIN. Compare unmatched-row preservation and joining a table to itself with aliases.", ["right-row preservation", "full outer matches", "table aliases", "hierarchical self joins"], "SQL RIGHT, FULL & SELF JOIN", "sql/sql_join_self.asp", 120),
    ]),
    topic("grouping-subqueries", "Grouping & Subqueries", "Aggregate groups and compose SQL query logic.", [
      subtopic("group-by-having", "GROUP BY & HAVING", "Explain SQL GROUP BY and HAVING through revenue per customer. Distinguish WHERE row filtering from HAVING group filtering.", ["grouping keys", "aggregate groups", "WHERE before grouping", "HAVING after grouping"], "SQL GROUP BY & HAVING", "sql/sql_having.asp"),
      subtopic("union", "UNION", "Explain SQL UNION and UNION ALL for combining compatible query results. Include column alignment and duplicate handling.", ["compatible columns", "result combination", "duplicate removal", "UNION ALL preservation"], "SQL UNION", "sql/sql_union.asp"),
      subtopic("exists-any-all-case", "EXISTS, ANY/ALL & CASE", "Explain SQL EXISTS, ANY, ALL, and CASE with subquery examples. Compare existence checks, quantified comparisons, and conditional output.", ["correlated existence", "ANY comparison", "ALL comparison", "conditional CASE expressions"], "SQL EXISTS, ANY/ALL & CASE", "sql/sql_case.asp", 120),
    ]),
  ], [
    topic("constraints-schema", "Constraints & Schema", "Protect relational structure and define reusable database objects.", [
      subtopic("keys-unique-check", "PRIMARY KEY, FOREIGN KEY, UNIQUE & CHECK", "Explain SQL PRIMARY KEY, FOREIGN KEY, UNIQUE, and CHECK constraints using related tables. Connect each constraint to an integrity rule.", ["entity identity", "referential integrity", "unique values", "domain checks"], "SQL Constraints", "sql/sql_foreignkey.asp", 120),
      subtopic("views-indexes", "Views & CREATE INDEX", "Explain SQL views and CREATE INDEX. Compare a saved query interface with an index that can accelerate lookup and ordering.", ["virtual view results", "query reuse", "index lookup", "write and storage trade-offs"], "SQL Views & Indexes", "sql/sql_create_index.asp"),
    ]),
    topic("procedures-integrity", "Procedures & Integrity", "Encapsulate SQL work and preserve reliable data shape.", [
      subtopic("stored-procedures", "Stored Procedures & Parameters", "Explain SQL stored procedures with input parameters. Show how a named database operation encapsulates repeated logic.", ["procedure definition", "input parameters", "execution", "encapsulated SQL logic"], "SQL Stored Procedures", "sql/sql_stored_procedures.asp", 120),
      subtopic("normalization-transactions", "Normalization & Transaction Safety", "Explain normalization and transaction safety for an order database. Cover update anomalies, atomic changes, and rollback after failure.", ["functional dependencies", "update anomalies", "atomic transactions", "commit and rollback"], "SQL Normalization & Transaction Safety", "sql/sql_normalization.asp", 180),
    ]),
  ]),

  track("html-css", "HTML & CSS", "Semantic HTML, forms, CSS layout, responsive design, and accessibility.", [
    topic("html-semantics-forms", "HTML Semantics & Forms", "Describe meaningful page structure and usable form controls.", [
      subtopic("semantic-elements", "HTML Semantic Elements", "Explain semantic HTML elements such as header, nav, main, section, and footer. Show how meaning helps document structure and accessibility.", ["document landmarks", "semantic meaning", "main content", "accessible structure"], "HTML Semantic Elements", "html/html_semantic.asp"),
      subtopic("forms-input-types", "HTML Forms & Input Types", "Explain HTML forms, labels, input types, and submission. Include why associated labels and suitable input types improve usability.", ["form submission", "label association", "input types", "built-in validation"], "HTML Forms & Input Types", "html/html_forms.asp", 120),
    ]),
    topic("css-foundations", "CSS Foundations", "Reason about element boxes, selectors, color, size, and type.", [
      subtopic("box-model-selectors", "CSS Box Model & Selectors", "Explain the CSS box model and selectors using a styled card. Cover content, padding, border, margin, and selector matching.", ["content and padding", "border and margin", "element and class selectors", "box sizing"], "CSS Box Model & Selectors", "css/css_boxmodel.asp"),
      subtopic("colors-units-typography", "Colors, Units & Typography", "Explain CSS colors, absolute and relative units, and typography properties. Compare px, em, rem, percentages, and readable font styling.", ["named and hex colors", "relative units", "font family and size", "line height"], "CSS Colors, Units & Fonts", "css/css_font.asp"),
    ]),
  ], [
    topic("layout-systems", "CSS Layout Systems", "Choose Flexbox or Grid from the layout relationships required.", [
      subtopic("flexbox", "CSS Flexbox Layout", "Explain CSS Flexbox container and item properties through a navigation or card row. Cover main axis, alignment, wrapping, and flexible sizing.", ["flex container", "main and cross axes", "justify-content and align-items", "flex wrapping"], "CSS Flexbox", "css/css3_flexbox.asp", 120),
      subtopic("grid", "CSS Grid Layout", "Explain CSS Grid columns, rows, gaps, and item placement through a two-dimensional layout. Compare explicit tracks with automatic placement.", ["grid container", "template rows and columns", "grid gaps", "item placement"], "CSS Grid", "css/css_grid.asp", 120),
    ]),
    topic("responsive-design", "Responsive Design", "Adapt layout and media to different viewport conditions.", [
      subtopic("media-queries", "Responsive Design & Media Queries", "Explain responsive design and CSS media queries using a layout that changes at a breakpoint. Include viewport setup and mobile-first thinking.", ["viewport meta tag", "media conditions", "breakpoints", "mobile-first overrides"], "CSS Responsive & Media Queries", "css/css_rwd_mediaqueries.asp"),
      subtopic("fluid-layouts-images", "Fluid Layouts & Responsive Images", "Explain fluid layouts and responsive images with max-width and relative sizing. Show how content avoids overflowing smaller screens.", ["percentage widths", "max-width 100 percent", "intrinsic scaling", "viewport adaptation"], "CSS Responsive Images", "css/css_rwd_images.asp"),
    ]),
  ], [
    topic("positioning-stacking", "CSS Positioning & Stacking", "Control positioned elements and their paint order deliberately.", [
      subtopic("positioning", "CSS Positioning", "Compare CSS static, relative, absolute, fixed, and sticky positioning. Explain containing blocks and how offsets affect placement.", ["position schemes", "containing blocks", "inset offsets", "document flow"], "CSS Positioning", "css/css_positioning.asp", 120),
      subtopic("stacking-z-index", "Stacking & z-index", "Explain CSS stacking contexts and z-index using overlapping elements. Include why a large z-index may still lose inside another context.", ["stacking contexts", "paint order", "positioned descendants", "nested z-index limits"], "CSS z-index & Stacking", "css/css_z-index.asp"),
    ]),
    topic("variables-accessibility", "CSS Variables & Accessibility", "Build maintainable styles and interfaces people can operate.", [
      subtopic("variables-specificity", "CSS Variables & Specificity", "Explain CSS custom properties and specificity together. Show inheritance, var(), fallback values, and why selector strength affects overrides.", ["custom property declarations", "var() and fallbacks", "inheritance", "specificity and cascade"], "CSS Variables & Specificity", "css/css3_variables.asp", 120),
      subtopic("accessibility", "Web Accessibility (ARIA & Keyboard Navigation)", "Explain semantic HTML, ARIA, and keyboard navigation for an interactive control. Include accessible names, focus order, and when native elements are better.", ["native semantics", "accessible names", "ARIA roles and states", "keyboard focus and operation"], "HTML Accessibility & ARIA", "html/html_accessibility.asp", 120),
    ]),
  ]),

  track("react", "React", "Components, JSX, props, state, hooks, routing, and React architecture.", [
    topic("jsx-components", "JSX & Components", "Build reusable UI pieces with declarative JSX syntax.", [
      subtopic("jsx-expressions", "JSX & Rendering Elements", "Explain how JSX compiles into UI elements and how JavaScript expressions fit inside markup. Include single-root rules and attribute differences like className.", ["JSX syntax", "embedded expressions", "single root element", "className attribute"], "React JSX", "react/react_jsx.asp"),
      subtopic("functional-components", "Functional Components & Composition", "Explain how functional components structure a UI into reusable pieces. Show how small components compose together cleanly.", ["component functions", "capitalized names", "UI composition", "reusable markup"], "React Components", "react/react_components.asp"),
    ]),
    topic("props-events", "Props, Events & Conditionals", "Pass data downward and respond to user interactions.", [
      subtopic("props-data-flow", "Props & One-Way Data Flow", "Explain how props pass data from parent to child components in React. Include destructuring and why components should not mutate their own props.", ["read-only props", "destructuring", "parent to child", "one-way data flow"], "React Props", "react/react_props.asp"),
      subtopic("events-conditionals", "Events, Lists & Conditional Rendering", "Explain how React handles click events, conditional branches, and array rendering. Include why stable keys matter when rendering dynamic lists.", ["event handlers", "ternary rendering", "list map", "unique keys"], "React Events & Lists", "react/react_lists.asp"),
    ]),
  ], [
    topic("state-forms", "State & Controlled Forms", "Manage interactive component state and form inputs.", [
      subtopic("usestate-updates", "useState & State Updates", "Explain how useState stores component state across renders and triggers updates. Contrast direct mutation with replacing state immutably.", ["state tuple", "setter calls", "immutability", "re-render triggers"], "React useState", "react/react_usestate.asp", 120),
      subtopic("forms-controlled-inputs", "Controlled Forms & Inputs", "Explain controlled form inputs where React state drives the input value. Show how onChange and onSubmit keep UI and form data in sync.", ["value and onChange", "single source of truth", "form submit", "validation state"], "React Forms", "react/react_forms.asp"),
    ]),
    topic("effects-routing", "Effects & Client Routing", "Synchronize external side effects and multi-view navigation.", [
      subtopic("useeffect-lifecycle", "useEffect & Dependency Arrays", "Explain when useEffect runs, how the dependency array controls re-execution, and why cleanup functions prevent leaks in subscriptions or timers.", ["side effects", "dependency array", "cleanup function", "mount and unmount"], "React useEffect", "react/react_useeffect.asp", 120),
      subtopic("react-router-spa", "Client-Side Routing & Links", "Explain how single-page routing maps URL paths to views without full page reloads. Cover route definitions, Link navigation, and URL parameters.", ["BrowserRouter", "route matching", "Link navigation", "URL parameters"], "React Router", "react/react_router.asp"),
    ]),
  ], [
    topic("context-refs-reducers", "Context, Refs & Reducers", "Share state cleanly across trees and model complex transitions.", [
      subtopic("usecontext-prop-drilling", "useContext & Avoiding Prop Drilling", "Explain how React Context shares values across nested components without passing props through every layer. Include Provider scope and trade-offs.", ["createContext", "Provider value", "useContext consumer", "prop drilling"], "React useContext", "react/react_usecontext.asp", 120),
      subtopic("usereducer-useref", "useReducer & useRef", "Compare useReducer for structured state transitions with useRef for DOM access or mutable values that persist without triggering re-renders.", ["reducer dispatch", "action types", "DOM refs", "mutable persistence"], "React useReducer & useRef", "react/react_usereducer.asp", 120),
    ]),
    topic("memoization-custom-hooks", "Performance & Custom Hooks", "Optimize expensive renders and extract reusable stateful logic.", [
      subtopic("memo-callback-usememo", "React.memo, useMemo & useCallback", "Explain when React.memo, useMemo, and useCallback help prevent unnecessary work, and why referential equality matters before optimizing.", ["referential equality", "cached values", "stable callbacks", "measurement first"], "React Memoization", "react/react_memo.asp", 120),
      subtopic("custom-hooks", "Custom Hooks", "Explain how to extract reusable stateful logic into a custom hook. Cover the use naming convention, hook rules, and independent state per caller.", ["use prefix", "shared stateful logic", "hook rules", "composability"], "React Custom Hooks", "react/react_customhooks.asp"),
    ]),
  ]),

  track("aiml", "AI & ML", "Machine learning foundations, regression, classification, clustering, and neural networks.", [
    topic("ml-foundations", "AI & ML Foundations", "Distinguish artificial intelligence, machine learning, and data features.", [
      subtopic("supervised-unsupervised", "Supervised vs Unsupervised Learning", "Compare supervised learning on labeled examples with unsupervised learning on unlabeled data. Give one concrete real-world problem for each.", ["labeled examples", "unlabeled structure", "prediction tasks", "pattern discovery"], "Machine Learning Foundations", "ml/ml_intro.asp"),
      subtopic("data-statistics-features", "Data Types, Mean, Median & Variance", "Explain numerical versus categorical features and why summary statistics like mean, median, and standard deviation matter before training a model.", ["numerical and categorical", "central tendency", "standard deviation", "feature scaling"], "ML Data & Statistics", "ml/ml_statistics.asp"),
    ]),
    topic("train-test-prep", "Train/Test Split & Evaluation", "Prepare datasets and prevent models from memorizing noise.", [
      subtopic("train-test-split", "Train/Test Split & Overfitting", "Explain why datasets are split into training and test sets. Contrast underfitting and overfitting using model performance on unseen data.", ["training set", "test set", "generalization", "overfitting vs underfitting"], "Train/Test Split", "ml/ml_train_test.asp", 120),
      subtopic("confusion-matrix", "Confusion Matrix & Classification Metrics", "Explain a confusion matrix and why accuracy alone can mislead on imbalanced datasets. Define precision, recall, and false positives.", ["true and false positives", "precision", "recall", "accuracy trade-offs"], "Confusion Matrix", "ml/ml_confusion_matrix.asp"),
    ]),
  ], [
    topic("regression-models", "Regression & Prediction", "Model continuous trends and polynomial relationships from data.", [
      subtopic("linear-regression", "Linear Regression & Best-Fit Line", "Explain how linear regression fits a line to predict continuous values. Describe slope, intercept, residuals, and what R-squared tells you.", ["slope and intercept", "least squares", "R-squared fit", "continuous prediction"], "Linear Regression", "ml/ml_linear_regression.asp", 120),
      subtopic("multiple-polynomial", "Multiple & Polynomial Regression", "Compare multiple regression with polynomial regression. Explain when curved relationships fit better and how high degrees risk overfitting.", ["multiple features", "non-linear curves", "degree choice", "feature coefficients"], "Polynomial & Multiple Regression", "ml/ml_polynomial_regression.asp"),
    ]),
    topic("classification-trees", "Classification & Decision Trees", "Separate categories and interpret tree-based decision boundaries.", [
      subtopic("logistic-regression", "Logistic Regression & Odds", "Explain how logistic regression predicts class probabilities instead of raw numbers. Describe the sigmoid curve and choosing a classification threshold.", ["binary classification", "sigmoid probability", "decision threshold", "log-odds"], "Logistic Regression", "ml/ml_logistic_regression.asp"),
      subtopic("decision-trees", "Decision Trees & Information Gain", "Explain how a decision tree splits data step by step to classify examples. Cover Gini impurity or entropy, tree depth, and interpretability.", ["feature splits", "Gini impurity", "entropy", "tree depth"], "Decision Trees", "ml/ml_decision_tree.asp", 120),
    ]),
  ], [
    topic("clustering-ensembles", "Clustering & Ensemble Methods", "Discover hidden groups and combine multiple weak learners.", [
      subtopic("kmeans-clustering", "K-Means & Hierarchical Clustering", "Explain how K-Means groups unlabeled points around centroids and how the elbow method helps choose K. Contrast centroid clustering with hierarchical merging.", ["cluster centroids", "elbow method", "distance metrics", "unlabeled grouping"], "Clustering", "ml/ml_kmeans.asp", 120),
      subtopic("ensemble-boosting", "Bagging, Random Forests & Boosting", "Compare bagging in Random Forests with sequential boosting methods. Explain how combining multiple trees reduces variance or bias, plus grid search tuning.", ["bootstrap sampling", "variance reduction", "sequential error focus", "grid search"], "Ensemble Methods", "ml/ml_bagging.asp", 120),
    ]),
    topic("neural-networks", "Neural Networks & Deep Learning", "Train layered networks using activations, loss, and backpropagation.", [
      subtopic("perceptrons-layers", "Perceptrons, Weights & Activation Functions", "Explain how an artificial neuron combines inputs, weights, and bias before applying an activation function like ReLU or sigmoid across hidden layers.", ["weighted sum", "bias term", "ReLU and sigmoid", "hidden layers"], "Neural Networks", "ml/ml_neural_networks.asp", 120),
      subtopic("backprop-gradient-descent", "Loss Functions, Gradient Descent & Backpropagation", "Explain how neural networks learn from errors using a loss function, backpropagation gradients, and gradient descent updates across epochs.", ["loss minimization", "learning rate", "chain rule gradients", "epoch updates"], "Backpropagation & Training", "ml/ml_backprop.asp", 120),
    ]),
  ]),
];

export function getTechSubtopicPool({ trackId = "all", level = "all" } = {}) {
  return TECH_TRACKS.flatMap((trackItem) => {
    if (trackId !== "all" && trackItem.id !== trackId) return [];
    return TECH_LEVELS.flatMap((levelItem) => {
      if (level !== "all" && levelItem.id !== level) return [];
      return trackItem.levels[levelItem.id].flatMap((topicItem) => (
        topicItem.subtopics.map((subtopicItem) => ({
          ...subtopicItem,
          entryId: `tech-${trackItem.id}-${levelItem.id}-${topicItem.id}-${subtopicItem.id}`,
          trackId: trackItem.id,
          trackTitle: trackItem.title,
          level: levelItem.id,
          levelLabel: levelItem.label,
          topicId: topicItem.id,
          topicTitle: topicItem.title,
        }))
      ));
    });
  });
}

export function getRandomTechEntry(pool = [], excludeId) {
  if (!pool.length) return null;
  const alternatives = pool.filter((entry) => entry.entryId !== excludeId);
  const candidates = alternatives.length ? alternatives : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
