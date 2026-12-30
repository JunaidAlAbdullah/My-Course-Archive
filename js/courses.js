/* ==========================================================================
   courses.js
   ---------------------------------------------------------------------
   This is the ONLY file you should need to edit to add courses or files.
   The UI (app.js / course-detail.js) reads everything from here.

   - Add a new course:      push a new object into the COURSES array.
   - Add a file to a course: push a new object into that course's
                              categories.<categoryKey> array.
   - Add a brand-new category (e.g. "labManuals"): just use a new key
     inside `categories` — the UI will render it automatically using
     the fallback badge style, or add it to CATEGORY_CONFIG below to
     give it a proper label and colour.
   - A category with an empty array [] is simply not shown. That's how
     "missing categories" are handled — no code changes needed.
   ========================================================================== */

/* ---- Which accent colour represents each semester on cards/tabs ---- */
const SEMESTER_ORDER = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
  "5th Semester",
  "6th Semester",
  "7th Semester",
];

const SEMESTER_COLORS = {
  "1st Semester": "blue",
  "2nd Semester": "purple",
  "3rd Semester": "orange",
  "4th Semester": "green",
  "5th Semester": "red",
  "6th Semester": "pink",
  "7th Semester": "yellow",
};

/* ---- Category display config: label + colour badge ----
   Key must match the key used inside a course's `categories` object.
   Anything not listed here still renders, using a neutral badge. */
const CATEGORY_CONFIG = {
  slides: { label: "Slides", color: "blue" },
  notes: { label: "Notes", color: "purple" },
  previousQuestions: { label: "Previous Questions", color: "orange" },
  assignments: { label: "Assignments", color: "green" },
  books: { label: "Books & References", color: "yellow" },
  project: { label: "Project Files", color: "green" },
  labReports: { label: "Lab Reports", color: "red" },
  labManuals: { label: "Lab Manuals", color: "red" },
  presentations: { label: "Presentation Slides", color: "pink" },
  resources: { label: "Resources & Links", color: "pink" },
  misc: { label: "Miscellaneous", color: "purple" },
};

/* ---- Course data ----
   Sourced from the user's own "Study" archive (East West University,
   CSE program). Faculty marked "TBD" were not yet confirmed and
   should be filled in by hand — see README "Adding a new course".

   Two courses (CSE103, CSE251) are populated with real resource
   entries as a working example. All other courses are set up with
   real course codes/names/semesters but empty resource lists, ready
   for you to fill in as you copy files over. Empty categories are
   simply omitted from the course page automatically. */
const COURSES = [









  // ---------------- 1st Semester ----------------
  {
    code: "MAT101",
    name: "Differential & Integral Calculus",
    faculty: "Kazi Nusrat Islam - KNI",
    semester: "1st Semester",
    term: "Fall 2024",
    outline: "content/1st-semester/MAT101-differential-and-integral-calculus/resources/MAT101 Course Outline.pdf",
    description: "Limits, continuity, differentiation and integration of single-variable functions, with applications.",
    categories: {
      slides: [
        { title: "Lecture 1(a) Function", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 1(a) Function.pdf" },
        { title: "Lecture 1(b) Domain Range", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 1(b) Domain Range.pdf" },
        { title: "Lecture 2(a) Limit", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 2(a) Limit.pdf" },
        { title: "Lecture 2(b) Continuity", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 2(b) Continuity.pdf" },
        { title: "Lecture 3 Derivative", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 3 Derivative.pdf" },
        { title: "Lecture 4 Successive Differentiation", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 4 Successive Differentiation.pdf" },
        { title: "Lecture 5 Leibnitz Theorem", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 5 Libnitz Theorem.pdf" },
        { title: "Lecture 6 Rolle's Theorem and Mean Value Theorem", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 6 Rolle's Theorem and Mean Value Theorem.pdf" },
        { title: "Lecture 7 Increasing Decreasing Concavity", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 7 Increasing Decreasing Concavity.pdf" },
        { title: "Lecture 7 Increasing Decreasing Concavity 2", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 7 Increasing Decreasing Concavity 2.pdf" },
        { title: "Lecture 8 Relative Extrema", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 8 Relative Exrema.pdf" },
        { title: "Lecture 8 Relative Extrema 2", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 8 Relative Exrema 2.pdf" },
        { title: "Lecture 10 Partial Differentiation", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 10 Partial Differentiation.pdf" },
        { title: "Lecture 11 Euler's Theorem for Homogeneous Function", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 11 Euler's Theorem for Homogeneous Funtion.pdf" },
        { title: "Lecture 12 Integration Part 1", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 12 Integration Part 1.pdf" },
        { title: "Lecture 13 Integration Part 2", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 13 Integration Part 2.pdf" },
        { title: "Lecture 14 Integration Part 3", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 14 Integration Part 3.pdf" },
        { title: "Lecture 15 Gamma Beta Function", file: "content/1st-semester/MAT101-differential-and-integral-calculus/slides/Lecture 15 Gamma Beta Function.pdf" },
      ],
      notes: [],
      previousQuestions: [],
      assignments: [],
      books: [
        { title: "Calculus Early Transcendentals", file: "content/1st-semester/MAT101-differential-and-integral-calculus/books/calculus early transcendentals 10th edition howard anton iril bivens stephen davi.pdf" },
        { title: "Differential Calculus", file: "content/1st-semester/MAT101-differential-and-integral-calculus/books/Differential Calculus-Das _ Mukharjee.pdf" },
      ],
      project: [],
      resources: [
        { title: "Presentation Slide", file: "content/1st-semester/MAT101-differential-and-integral-calculus/resources/MAT101 Presentation Group 1.pdf" },
      ]
    },
  },







  {
    code: "CSE106",
    name: "Discrete Mathematics",
    faculty: "Dr. Muhammad Salah Uddin - DSU",
    semester: "1st Semester",
    term: "Fall 2024",
    outline: "content/1st-semester/CSE106-discrete-mathematics/resources/CSE106course-outline.pdf",
    description: "Logic, sets, relations, combinatorics and graph theory foundations for computer science.",
    categories: {
      slides: [
        { title: "Counting", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Counting.pdf" },
        { title: "Discrete Azad Sir", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Discrete Azad Sir.pdf" },
        { title: "Functions Part 2", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Functions Part 2.pdf" },
        { title: "Functions", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Functions.pdf" },
        { title: "Graph", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Graph.pdf" },
        { title: "Introduction to Proof", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Introduction to Proof.pdf" },
        { title: "Introduction to Trees", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Introduction to Trees.pdf" },
        { title: "Mathematical Induction", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Mathematical Induction.pdf" },
        { title: "Pigeonhole", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Pigeonhole.pdf" },
        { title: "Predicate Logic", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Predicate Logic.pdf" },
        { title: "Propositional Logic", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Propositional Logic.pdf" },
        { title: "Recusive Function", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Recusive Function.pdf" },
        { title: "Relations Slide", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Relations Slide.pdf" },
        { title: "Set", file: "content/1st-semester/CSE106-discrete-mathematics/slides/Set.pdf" },
      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/QUIZ(QS)-SPRING2023.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 01(QS)- SUMMER 2023.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02 (QS) - SUMMER 2021,SEC4.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02(QS) - FALL 2020, SEC-7.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02(QS) - FALL 2020, SEC-8.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02(QS) - FALL 2021,SEC5.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02(QS) - SPRING 2023.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02(QS)-DSU.jpg" },
        { title: "Mid", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/MID 02(QS)-SPRING 2023-SEC7.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/Final (2).jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/Final Summer21.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/FINAL(QS)-FALL2020-SEC7.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/FINAL(QS)-FALL2020-SEC8.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/FINAL(QS)-FALL2022-SEC7-PART1.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/FINAL(QS)-SPRING2021-SEC4.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/FINAL(QS)-SUMMER2021-SEC4.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/Final.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/Final QS-DSU -1.jpg" },
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/previous-questions/Final QS-DSU -1 (2).jpg" },

      ],
      assignments: [],
      books: [
        { title: "Discrete Mathematics 8th edition", file: "content/1st-semester/CSE106-discrete-mathematics/books/Discrete Mathematics 8th edition.pdf" }
      ],
      project: [
        { title: "Final", file: "content/1st-semester/CSE106-discrete-mathematics/project/CSE106 Project.zip" }
      ],
      resources: [
        { title: "Presentation Slide", file: "content/1st-semester/CSE106-discrete-mathematics/resources/CSE 106 Presentation.pdf" }
      ]
    },
  },











  {
    code: "ENG101",
    name: "Basic English",
    faculty: "ANISA MEHEDI - ANISA",
    semester: "1st Semester",
    term: "FALL 2024",
    outline: "content/1st-semester/ENG101-basic-english/resources/ENG101 Course Outline.pdf",
    description: "Foundational English grammar, comprehension and writing skills.",
    categories: {
      slides: [
        { title: "Course Compilation", file: "content/1st-semester/ENG101-basic-english/slides/ENG101 Course Compilation.pdf" },
      ],
      notes: [],
      previousQuestions: [


      ],
      assignments: [],
      books: [],

      project: [],
      resources: []
    },
  },











  {
    code: "CSE103",
    name: "Structured Programming",
    faculty: "Md. Ashraful Haider Chowdhury - MAHCY",
    semester: "1st Semester",
    term: "Fall 2024",
    description: "Introduction to structured programming in C: control flow, functions, arrays, pointers, structures and file handling.",
    outline: "content/1st-semester/CSE103-structured-programming/resources/course-outline.pdf",
    categories: {
      slides: [
        { title: "Lecture 1", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 1.pdf" },
        { title: "Lecture 2", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 2.pdf" },
        { title: "Lecture 3", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 3.pdf" },
        { title: "Lecture 4", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 4.pdf" },
        { title: "Lecture 5", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 5.pdf" },
        { title: "Lecture 6 Array", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 6 Array.pdf" },
        { title: "Lecture 6 Loop", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 6 Loop.pdf" },
        { title: "Lecture 7", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 7.pdf" },
        { title: "Lecture 8", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 8.pdf" },
        { title: "Lecture 9", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 9.pdf" },
        { title: "Lecture 10", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 10.pdf" },
        { title: "Lecture 11", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 11.pdf" },
        { title: "Lecture 12", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 12.pdf" },
        { title: "Lecture 13", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 13.pdf" },
        { title: "Lecture 14", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 14.pdf" },
        { title: "Lecture 15", file: "content/1st-semester/CSE103-structured-programming/slides/lecture 15.pdf" },
      ],
      notes: [],
      Practice_Problem: [
        { title: "C Practice Problems Pattern", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C Practice Problems Pattern(Nested loop).pdf" },
        { title: "C practice problems(2D Array)", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C practice problems(2D Array).pdf" },
        { title: "C practice problems(Loop)", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C practice problems(Loop).pdf" },
        { title: "C practice problems(Pointer)", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C practice problems(Pointer).pdf" },
        { title: "C practice problems(Recursion)", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C practice problems(Recursion).pdf" },
        { title: "C practice problems(String)", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C practice problems(String).pdf" },
        { title: "C practice problems(Structure)", file: "content/1st-semester/CSE103-structured-programming/previous-questions/C practice problems(Structure).pdf" },
        { title: "Call by Value vs Call by Reference", file: "content/1st-semester/CSE103-structured-programming/previous-questions/Call by Value vs Call by Reference.pdf" },
        { title: "loop practice problems", file: "content/1st-semester/CSE103-structured-programming/previous-questions/loop practice problems.pdf" },
        { title: "practice problem 1d array", file: "content/1st-semester/CSE103-structured-programming/previous-questions/practice problem 1d array.pdf" },
        { title: "practice problem 2", file: "content/1st-semester/CSE103-structured-programming/previous-questions/practice problem 2.pdf" },
        { title: "practice problem function", file: "content/1st-semester/CSE103-structured-programming/previous-questions/practice problem function.pdf" },
        { title: "practice problem", file: "content/1st-semester/CSE103-structured-programming/previous-questions/practice problem.pdf" },
      ],
      assignments: [],
      books: [
        { title: "Programming in ANSI", file: "content/1st-semester/CSE103-structured-programming/books/ansi-c-balaguruswamy-c-language-PDFDrive.com-.pdf" },
        { title: "Programming in ANSI C", file: "content/1st-semester/CSE103-structured-programming/books/Programming-in-ANSI-C.pdf" },
      ],
      project: [
        { title: "Library Management System", file: "content/1st-semester/CSE103-structured-programming/project/CSE103 Project.zip" },
      ],
      resources: [],
    },
  },









  // ---------------- 2nd Semester ----------------
  {
    code: "MAT102",
    name: "Differential Equations & Special Functions",
    faculty: "Md. Ashraf Hossain - ASHRAF",
    semester: "2nd Semester",
    term: "Spring 2025",
    outline: "content/2nd-semester/MAT102-differential-equations-and-special-functions/resources/MAT102 Course Outline.pdf",
    description: "Ordinary differential equations, series solutions and special functions.",
    categories: {
      slides: [
        { title: "Basic Differential Equations", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/Basic diff.pdf" },
        { title: "Chapter 1", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/Chapter 1.pdf" },
        { title: "Chapter 2", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/Chapter 2.pdf" },
        { title: "Chapter 5", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/Chapter 5.pdf" },
        { title: "Chapter 6", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/chapter_6.pdf" },
        { title: "Chapter 6.1", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/chapter_6_1.pdf" },
        { title: "Chapter 7", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/chapter_7.pdf" },
        { title: "Chapter 8", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/chapter_8.pdf" },
        { title: "Partial Differential Equations 1", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/PDE_01.pdf" },
        { title: "Partial Differential Equations 2.1", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/PDE_02_1.pdf" },
        { title: "Partial Differential Equations 2.2", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/PDE_02_2.pdf" },
        { title: "Partial Differential Equations - Higher Order", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/slides/PDE_Higher_Order.pdf" },
      ],
      notes: [],
      previousQuestions: [],
      assignments: [],
      books: [
        { title: "Advanced Engineering Mathematics", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/books/Advanced Engineering Mathematics by H.K. Dass.pdf" },
        { title: "Ordinary & Partial Differentiation", file: "content/2nd-semester/MAT102-differential-equations-and-special-functions/books/ORDINARY AND PARTIAL Differentiation.pdf" },
      ],
      project: [],
      resources: []
    },
  },











  {
    code: "ENG102",
    name: "Composition and Communication Skills",
    faculty: "ANISA MEHEDI - ANISA",
    semester: "2nd Semester",
    term: "Spring 2025",
    outline: "content/2nd-semester/ENG102-composition-and-communication-skills/resources/ENG102 Course Outline.pdf",
    description: "Academic writing, composition structure and oral communication practice.",
    categories:
    {
      slides: [
        { title: "Course Compilation", file: "content/2nd-semester/ENG102-composition-and-communication-skills/slides/ENG102 Compilation.pdf" }
      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/2nd-semester/ENG102-composition-and-communication-skills/previous-questions/Quiz 1 Spring 2025.JPG" },
        { title: "Quiz 2", file: "content/2nd-semester/ENG102-composition-and-communication-skills/previous-questions/Quiz 2 Spring 2025.JPG" },
        { title: "Mid Page 1", file: "content/2nd-semester/ENG102-composition-and-communication-skills/previous-questions/Mid Spring 2025.JPG" },
        { title: "MId page 2", file: "content/2nd-semester/ENG102-composition-and-communication-skills/previous-questions/Mid Spring 2025 (2).jpg" },
      ],
      assignments: [
        { title: "Self-Development and Communication", file: "content/2nd-semester/ENG102-composition-and-communication-skills/assignments/Term Paper.pdf" },
      ],
      books: [],
      project: [],
      resources: []
    },
  },











  {
    code: "CHE109",
    name: "Engineering Chemistry-I",
    faculty: "Dr. Zubair Hasan - ZUH",
    semester: "2nd Semester",
    term: "Spring 2025",
    description: "Core chemistry concepts relevant to engineering practice.",
    categories: {
      slides: [
        { title: "Lecture 1 - Atomic Structure 1", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Lecture 1 Atomic structure 1.pdf" },
        { title: "Lecture 2 - Atomic Structure 2", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Lecture 2 Atomic structure 2.pdf" },
        { title: "Lecture 3 - Atomic Structure 3", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Lecture 3 Atomic structure 3.pdf" },
        { title: "Lecture 4 - Chemical Bonding", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Lecture 4 Chemical Bonding.pdf" },
        { title: "Lecture 5 - Acid Base", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Lecture 5 Acid Base.pdf" },
        { title: "Chemical Equilibrium", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Chemical Equilibrium.pdf" },
        { title: "Electrochemistry 1", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Electrochemistry 1.pdf" },
        { title: "Electrochemistry 2", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Electrochemistry 2.pdf" },
        { title: "Nuclear Chemistry", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Nuclear Chemistry.pdf" },
        { title: "Redox Reactions", file: "content/2nd-semester/CHE109-engineering-chemistry-1/slides/Redox.pdf" },
      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/2nd-semester/CHE109-engineering-chemistry-1/previous-questions/Quiz 1.pdf" },
        { title: "Mid", file: "content/2nd-semester/CHE109-engineering-chemistry-1/previous-questions/Mid.pdf" },
        { title: "Lab Final Quiz", file: "content/2nd-semester/CHE109-engineering-chemistry-1/previous-questions/Lab Quiz.pdf" },

      ],
      assignments: [],
      books: [
        { title: "Chemistry by Kenneth and Raymond", file: "content/2nd-semester/CHE109-engineering-chemistry-1/books/Chemistry by Kenneth A. Goldsby, Raymond Chang.pdf" },
        { title: "Essentials Of Physical Chemistry", file: "content/2nd-semester/CHE109-engineering-chemistry-1/books/Essentials Of Physical Chemistry.pdf" },
        { title: "General Chemistry Principles and Modern Application", file: "content/2nd-semester/CHE109-engineering-chemistry-1/books/General Chemistry Principles and Modern Applications by Ralph H. Petrucci.pdf" },
        { title: "Quantitative Chemical Analysis", file: "content/2nd-semester/CHE109-engineering-chemistry-1/books/Vogels Textbook of Quantitative Chemical Analysis.pdf" },
      ],
      project: [],
      resources: []
    },
  },


















  // ---------------- 3rd Semester ----------------
  {
    code: "CSE110",
    name: "Object Oriented Programming",
    faculty: "Dr. Muhammad Salah Uddin - DSU",
    semester: "3rd Semester",
    term: "Summer 2025",
    outline: "content/3rd-semester/CSE110-object-oriented-programming/resources/CSE 110 CourseOutline.pdf",
    description: "OOP principles in C++/Java: classes, inheritance, polymorphism, encapsulation and exception handling.",
    categories: {
      slides: [
        { title: "Object", file: "content/3rd-semester/CSE110-object-oriented-programming/slides/Object.pdf" },
        { title: "Abstract Class - Interface", file: "content/3rd-semester/CSE110-object-oriented-programming/slides/AbstractClass_interfaces.pdf" },
        { title: "Inheritence, Polymorphism", file: "content/3rd-semester/CSE110-object-oriented-programming/slides/11slide.pdf" },
        { title: "Exception Handling", file: "content/3rd-semester/CSE110-object-oriented-programming/slides/Exception Handling.pdf" },
        { title: "File Operation", file: "content/3rd-semester/CSE110-object-oriented-programming/slides/FileOperationJava.pdf" },

      ],
      notes: [],
      previousQuestions: [

        { title: "Quiz 1", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Quiz1.2.jpg" },
        { title: "Quiz 2", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Quiz2.jpg" },
        { title: "Quiz 1", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Quiz1.2.jpg" },
        { title: "Mid Summer25 SetA Front", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Summer 2025 Set-A 1st page.jpg" },
        { title: "Mid Summer25 SetA Back", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Summer 2025 Set-A 2nd page.jpg" },
        { title: "Mid Summer25 SetB Front", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Summer 2025 Set-B 1st page.jpg" },
        { title: "Mid Summer25 SetB Front", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Summer 2025 Set-B 2nd page.jpg" },
        { title: "Mid Spring25 Front", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Spring25 1st page.jpg" },
        { title: "Mid Spring25 Back", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Spring25 1st page.jpg" },
        { title: "Final Set A", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Set1.jpg" },
        { title: "Final Set B", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Set2.jpg" },
        { title: "Final Set C", file: "content/3rd-semester/CSE110-object-oriented-programming/previous-questions/Set3.jpg" },
      ],
      assignments: [],
      books: [],
      project: [

        { title: "Ticket Booking System", file: "content/3rd-semester/CSE110-object-oriented-programming/project/CSE110 Project.zip" },
      ],
      resources: [

        { title: "Lab Works", file: "content/3rd-semester/CSE110-object-oriented-programming/resources/Lab Works.zip" },
      ]
    },
  },














  {
    code: "MAT104",
    name: "Co-ordinate Geometry & Vector Analysis",
    faculty: "Dr. Md. Shahidul Islam - DSHI",
    semester: "3rd Semester",
    term: "Summer 2025",
    outline: "content/3rd-semester/MAT104-coordinate-geometry-and-vector-analysis/resources/MAT104 Course Outline.pdf",
    description: "Coordinate geometry in 2D/3D and vector calculus fundamentals.",
    categories: {
      slides: [],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/3rd-semester/MAT104-coordinate-geometry-and-vector-analysis/previous-questions/Quiz1.jpg" },
      ],
      assignments: [],
      books: [],
      project: [],
      resources: []
    },
  },














  {
    code: "PHY109",
    name: "Engineering Physics-I",
    faculty: "Md. Mahfuzul Haque - MMHQ",
    semester: "3rd Semester",
    term: "Summer 2025",
    outline: "content/3rd-semester/PHY109-engineering-physics-1/resources/PHY109 Course Outline.pdf",
    description: "Mechanics, waves and thermodynamics for engineering students.",
    categories: {
      slides: [],
      notes: [],
      previousQuestions: [

        { title: "Quiz 1", file: "content/3rd-semester/PHY109-engineering-physics-1/previous-questions/Quiz1.pdf" },
        { title: "Quiz 2", file: "content/3rd-semester/PHY109-engineering-physics-1/previous-questions/Quiz 2.jpg" },
        { title: "Mid", file: "content/3rd-semester/PHY109-engineering-physics-1/previous-questions/mid.jpg" },
      ],
      assignments: [

        { title: "Assignment 2", file: "content/3rd-semester/PHY109-engineering-physics-1/assignments/Assignment 2.pdf" },
      ],
      books: [

        { title: "Fundamentals of Physics", file: "content/3rd-semester/PHY109-engineering-physics-1/books/Fundamentals of Physics, 11th Edition Extended.pdf" },
      ],
      project: [],
      resources: []
    },
  },















  // ---------------- 4th Semester ----------------
  {
    code: "MAT205",
    name: "Linear Algebra & Complex Variables",
    faculty: "Dr. Md. Shariful Alam - SHARIF",
    semester: "4th Semester",
    term: "Fall 2025",
    outline: "content/4th-semester/MAT205-linear-algebra-and-complex-variables/resources/Course Outline.pdf",
    description: "Matrices, vector spaces, eigenvalues, and complex analysis basics.",
    categories: {
      slides: [],
      notes: [],
      previousQuestions: [],
      assignments: [
        { title: "Assignment 1 Instructions", file: "content/4th-semester/MAT205-linear-algebra-and-complex-variables/assignments/Assignment 1.pdf" },
        { title: "Assignment 1 Solution", file: "content/4th-semester/MAT205-linear-algebra-and-complex-variables/assignments/MAT205 Assignment 1 Solution.pdf" },
        { title: "Assignment 2 Instructions", file: "content/4th-semester/MAT205-linear-algebra-and-complex-variables/assignments/Assignment 2.pdf" },
        { title: "Assignment 2 Solution", file: "content/4th-semester/MAT205-linear-algebra-and-complex-variables/assignments/MAT205 Assignment 2 Solution.pdf" },

      ],
      books: [
        { title: "Elementary Linear Algebra Applications", file: "content/4th-semester/MAT205-linear-algebra-and-complex-variables/books/Elementary-Linear-Algebra-Applications-Version-Howard-Anton-Chris-Rorres-Edition1-2013.pdf" },
      ],
      project: [],
      resources: []
    },
  },











  {
    code: "STA102",
    name: "Statistics and Probability",
    faculty: "DR. AFSANA AL SHARMIN - AAS",
    semester: "4th Semester",
    outline: "content/4th-semester/STA102-statistics-and-probability/resources/STA102 Course Outline.pdf",
    term: "Fall 2025",
    description: "Probability theory, distributions, estimation and hypothesis testing.",
    categories: {
      slides: [
        { title: "Lecture 1", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 1 - Introduction to Statistics.pdf" },
        { title: "Lecture 2", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 2 - Summarization.pdf" },
        { title: "Lecture 3", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 3 - Graphical Presentation.pdf" },
        { title: "Lecture 4", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 4 - Measures of Central Tendencies.pdf" },
        { title: "Lecture 5", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 5 - Correlation Coefficient.pdf" },
        { title: "Lecture 6", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 6 - Regression.pdf" },
        { title: "Lecture 7", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 7 - Probability.pdf" },
        { title: "Lecture 8", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 8 - Probability Distribution.pdf" },
        { title: "Lecture 9", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 9 - Test of hypothesis(Z-test, t test and Chi suare test).pdf" },
        { title: "Lecture 10", file: "content/4th-semester/STA102-statistics-and-probability/slides/Lecture 10 - Stochastic process and queuing process.pdf" },
        { title: "Standard Normal Distribution Table", file: "content/4th-semester/STA102-statistics-and-probability/slides/Standard Normal Distribution Table.pdf" },
        { title: "T-Table", file: "content/4th-semester/STA102-statistics-and-probability/slides/t-table.pdf" },
      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1 Summer 25 Front", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Quiz (1).jpg" },
        { title: "Quiz 1 Summer 25 Back", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Quiz (2).jpg" },
        { title: "Quiz 1 Fall 25 Back", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Quiz 1 Fall25 (1).JPG" },
        { title: "Quiz 1 Fall 25 Back", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Quiz 1 Fall25 (2).JPG" },
        { title: "Quiz 2 Summer 25", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Quiz2 Summer 25.jpg" },
        { title: "Quiz 2 Fall 25", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Quiz 2 Fall25.JPG" },
        { title: "Fall 25 Mid Sample Question", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Fall 2025 Mid Sample Question.pdf" },
        { title: "Mid Fall 25 Front", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Mid Fall25 (2).JPG" },
        { title: "Mid Fall 25 Back", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Mid Fall25.JPG" },
        { title: "Fall 25 Final Sample Question", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Final Sample Question.pdf" },
        { title: "Final Fall 25 Front", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Final Fall25(1).JPG" },
        { title: "Final Fall 25 Back", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Final Fall25(2).JPG" },
        { title: "Final Summer 25 Front", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Final Summer 25.jpg" },
        { title: "Final Summer 25 Back", file: "content/4th-semester/STA102-statistics-and-probability/previous-questions/Final Summer 25 (2).jpg" },
      ],
      assignments: [
        { title: "Assignment 1 Question", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 1 (Presentation) Question.pdf" },
        { title: "Assignment 1 Solution", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 1 Junaid.pdf" },
        { title: "Assignment 2 Question", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment -2 ( CENTRAL TENDENCY, DISPERSION, BOX PLOT) Question.pdf" },
        { title: "Assignment 2 Solution", file: "content/4th-semester/STA102-statistics-and-probability/assignments/STA102 Assignment 2 Junaid.pdf" },
        { title: "Assignment 3 Question", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 3 (Correlation and Regression).pdf" },
        { title: "Assignment 3 Solution", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 3.pdf" },
        { title: "Assignment 4 Question", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 4 (Probability).pdf" },
        { title: "Assignment 4 Solution", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 4.pdf" },
        { title: "Assignment 5 Question", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Stat Assignment (Hypothesis).pdf" },
        { title: "Assignment 5 Solution", file: "content/4th-semester/STA102-statistics-and-probability/assignments/Assignment 5.pdf" },
      ],
      books: [],
      project: [],
      resources: [
        { title: "Presentation Slide", file: "content/4th-semester/STA102-statistics-and-probability/resources/Group 5 STA102 Presentation Slide.pdf" },
      ]
    },
  },

















  {
    code: "CSE209",
    name: "Electrical Circuits",
    faculty: "Dr. Sayeed Mahmud Ullah - DSMU",
    semester: "4th Semester",
    term: "Fall 2025",
    description: "DC/AC circuit analysis, network theorems and transient response.",
    categories: {
      slides: [
        { title: "Lecture 1", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 1.pdf" },
        { title: "Lecture 2", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 2.pdf" },
        { title: "Lecture 3", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 3.pdf" },
        { title: "Lecture 4", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 4.pdf" },
        { title: "Lecture 5", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 5.pdf" },
        { title: "Lecture 6", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 6.pdf" },
        { title: "Lecture 7", file: "content/4th-semester/CSE209-electrical-circuits/slides/Lecture 7.pdf" },

      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Quiz 1.JPG" },
        { title: "Quiz 2", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Quiz2.jpeg" },
        { title: "Quiz 2", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Quiz2.JPG" },
        { title: "Mid Fall25", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Mid Fall25.JPG" },
        { title: "Mid Spring25", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Mid Spring25.jpg" },
        { title: "Final Spring25", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Final Spring25.jpg" },
        { title: "Final Fall25", file: "content/4th-semester/CSE209-electrical-circuits/previous-questions/Final Fall25.JPG" },

      ],
      assignments: [
        { title: "Assignment", file: "content/4th-semester/CSE209-electrical-circuits/assignments/CSE209 Assignment.pdf" },
      ],
      books: [
        { title: "Fundamental of Electric Circuits", file: "content/4th-semester/CSE209-electrical-circuits/books/Fundamentals of Electric Circuits.pdf" },

      ],
      project: [],
      resources: [],
      labReports: [
        { title: "Verification of Ohm’s Law", file: "content/4th-semester/CSE209-electrical-circuits/resources/Verification of Ohm’s Law.pdf" },
        { title: "Verification of Kirchoff’s Law.pdf", file: "content/4th-semester/CSE209-electrical-circuits/resources/Verification of Kirchoff’s Law.pdf" },
        { title: "Study RC circuit for transient response", file: "content/4th-semester/CSE209-electrical-circuits/resources/Study RC circuit for transient response.pdf" },
        { title: "Verification of Thevenin’s Theorem", file: "content/4th-semester/CSE209-electrical-circuits/resources/Verification of Thevenin’s Theorem.pdf" },

      ]
    },
  },











  {
    code: "CSE200",
    name: "Computer-Aided Engineering Drawing",
    faculty: "Antu Chowdury - ANTU",
    semester: "4th Semester",
    term: "Fall 2025",
    outline: "content/4th-semester/CSE200-computer-aided-engineering-drawing/resources/CSE200 Course Outline.pdf",
    description: "CAD fundamentals and technical drawing conventions.",
    categories: {
      slides: [
        { title: "Lab 2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 2.pdf" },
        { title: "Lab 3", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 3.pdf" },
        { title: "Lab 3.2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 3.webp.pdf" },
        { title: "Lab 4", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 4.pdf" },
        { title: "Lab 5", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 5.pdf" },
        { title: "Lab 6", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 6.pdf" },
        { title: "Lab 7", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 7.pdf" },
        { title: "Lab 8", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 8.pdf" },
        { title: "Lab 8.1", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 8.1.pdf" },
        { title: "Lab 8.2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/slides/Lab 8.2.pdf" },
      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz Front", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/previous-questions/Quiz Front.JPG" },
        { title: "Quiz Front", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/previous-questions/Quiz Back.JPG" },
        { title: "Mid", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/previous-questions/Mid.JPG" },
        { title: "Final Front", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/previous-questions/Final Front.JPG" },
        { title: "Final Back", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/previous-questions/Final Back.JPG" },
      ],
      assignments: [
        { title: "2024-3-60-082_Abdullah Al Junaid_LAB05 Diagonal Scale", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/2024-3-60-082_Abdullah Al Junaid_LAB05 Diagonal Scale.pdf" },
        { title: "2024-3-60-082_Abdullah Al Junaid_LAB05_Plain Scale", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/2024-3-60-082_Abdullah Al Junaid_LAB05_Plain Scale.pdf" },
        { title: "2024-3-60-082_LAB02", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/2024-3-60-082_LAB02.pdf" },
        { title: "2024-3-60-082_LAB03", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/2024-3-60-082_LAB03.pdf" },
        { title: "2024-3-60-082_LAB04", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/2024-3-60-082_LAB04.pdf" },
        { title: "2024-3-60-082_LAB04", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/2024-3-60-082_LAB04.pdf" },
        { title: "Assignment 1 combined", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 1 combined.pdf" },
        { title: "Assignment 1.2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 1.2.dwg" },
        { title: "Assignment 1.2I", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 1.2I.pdf" },
        { title: "Assignment 1", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 1.bak" },
        { title: "Assignment 1", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 1.dwg" },
        { title: "Assignment 1", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 1.pdf" },
        { title: "Assignment 2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 2.bak" },
        { title: "Assignment 2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 2.dwg" },
        { title: "Assignment 2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 2.pdf" },
        { title: "Assignment 3 Ela", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3 Ela.pdf" },
        { title: "Assignment 3.2 Ela", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3.2 Ela.pdf" },
        { title: "Assignment 3.2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3.2.bak" },
        { title: "Assignment 3.2", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3.2.dwg" },
        { title: "Assignment 3.2I", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3.2I.pdf" },
        { title: "Assignment 3", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3.dwg" },
        { title: "Assignment 3", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 3.pdf" },
        { title: "Assignment 4.1", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 4.1.pdf" },
        { title: "Assignment 4", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 4.dwg" },
        { title: "Assignment 4", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/Assignment 4.pdf" },
        { title: "AssignmentI", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/assignments/AssignmentI.pdf" },
      ],
      books: [],
      project: [
        { title: "Project List", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/project/Project List.pdf" },
        { title: "3D Drone", file: "content/4th-semester/CSE200-computer-aided-engineering-drawing/project/CSE200 Project 3D Drone.zip" },
      ],
      resources: []
    },
  },












  // ---------------- 5th Semester ----------------
  {
    code: "CSE302",
    name: "Database Systems",
    faculty: "Antu Chowdhury - ANTU",
    semester: "5th Semester",
    outline: "content/5th-semester/CSE302-database-systems/resources/CSE302 Course Outline.pdf",
    term: "Spring 2026",
    description: "Relational model, SQL, normalization, transactions and database design.",
    categories: {
      slides: [
        { title: "Lecture 1 DBMS Intro", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 1 DBMS Intro.pdf" },
        { title: "Lecture 2 Architecture Schema", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 2 DBMS Architecture Schema.pdf" },
        { title: "Lecture 3 Relational Model", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 3 Relational Model.pdf" },
        { title: "Lecture 4 Relational Algebra", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 4 Relational Algebra.pdf" },
        { title: "Lecture 5 Intermediate SQL", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 5 Intermediate SQL.pdf" },
        { title: "Lecture 6 ERD", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 6 Entity Relationship Diagram.pdf" },
        { title: "Lecture 7 ERD to Schema", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 7 ERD to Schema.pdf" },
        { title: "Lecture 8 Functional Dependency", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 8 Functional Dependency.pdf" },
        { title: "Lecture 9 Normalization", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 9 Normalization.pdf" },
        { title: "Lecture 10 indexing", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 10 indexing.pdf" },
        { title: "Lecture 11 Transaction", file: "content/5th-semester/CSE302-database-systems/slides/Lecture 11 Transaction.pdf" },
      ],
      notes: [

        { title: "Hand Note", file: "content/5th-semester/CSE302-database-systems/notes/CSE302 Handnote.pdf" },
      ],
      previousQuestions: [

        { title: "Lab Final Set A", file: "content/5th-semester/CSE302-database-systems/previous-questions/Lab Final Fall25 Set A.jpg" },
        { title: "Lab Final Set B", file: "content/5th-semester/CSE302-database-systems/previous-questions/Lab Final Fall25 Set B.jpg" },
        { title: "Lab Final Set C", file: "content/5th-semester/CSE302-database-systems/previous-questions/Lab Final Spring 26 Set A.JPG" },
        { title: "Lab Final Set D", file: "content/5th-semester/CSE302-database-systems/previous-questions/Lab Final Spring 26 Set B.JPG" },
      ],
      assignments: [
        { title: "Assignment 1 Problem", file: "content/5th-semester/CSE302-database-systems/assignments/Lab 1.pdf" },
        // E:\course-archive\content\5th-semester\CSE302-database-systems\assignments
        { title: "Assignment 1 Solution", file: "content/5th-semester/CSE302-database-systems/assignments/2024-3-60-082_LAB01.pdf" },
        { title: "Assignment 2 Problem", file: "content/5th-semester/CSE302-database-systems/assignments/Lab 2.pdf" },
        { title: "Assignment 2 Solution", file: "content/5th-semester/CSE302-database-systems/assignments/2024-3-60-082_LAB02.pdf" },
      ],
      books: [],
      project: [
        { title: "Project Instruction", file: "content/5th-semester/CSE302-database-systems/project/Project.pdf" },
        { title: "EWU Cafeteria System", file: "content/5th-semester/CSE302-database-systems/project/EWU-Cafeteria-System.zip" },
      ],
      resources: []
    },
  },













  {
    code: "ECO7101",
    name: "Principles of Microeconomics",
    faculty: "DR. M. AMIR HUSSAIN - AMRH",
    semester: "5th Semester",
    term: "Spring 2026",
    outline: "content/5th-semester/ECO7101-principles-of-microeconomics/resources/ECO7101 Course Outline.pdf",
    description: "Supply and demand, market structures, and consumer/producer theory.",
    categories: {
      slides: [
        { title: "Handout 1", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 1.pdf" },
        { title: "Handout 2", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 2.pdf" },
        { title: "Handout 3", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 3.pdf" },
        { title: "Handout 4", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 4.pdf" },
        { title: "Handout 5", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 5.pdf" },
        { title: "Handout 6", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 6.pdf" },
        { title: "Handout 7", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 7.pdf" },
        { title: "Handout 8", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 8.pdf" },
        { title: "Handout 9", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 9.pdf" },
        { title: "Handout 10", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/Handout 10.pdf" },
        { title: "Sample Questions for Mid 2", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/ECO7101 Sample questions for Mid2.pdf" },
        { title: "Sample Questions for Quiz 3", file: "content/5th-semester/ECO7101-principles-of-microeconomics/slides/ECO7101 Sample questions for quiz3.pdf" },

      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/5th-semester/ECO7101-principles-of-microeconomics/previous-questions/Quiz 1.jpg" },
        { title: "Quiz 2", file: "content/5th-semester/ECO7101-principles-of-microeconomics/previous-questions/Quiz 2.jpg" },
        { title: "Quiz 3", file: "content/5th-semester/ECO7101-principles-of-microeconomics/previous-questions/Quiz 3.jpg" },
        { title: "Mid 1", file: "content/5th-semester/ECO7101-principles-of-microeconomics/previous-questions/Mid 1.JPG" },

      ],
      assignments: [],
      books: [
        { title: "Economics - Roger Arnold", file: "content/5th-semester/ECO7101-principles-of-microeconomics/books/Economics - Roger Arnold - 13th Edition.pdf" },

      ],
      project: [],
      resources: []
    },
  },















  {
    code: "CSE207",
    name: "Data Structures",
    faculty: "Ahmed Abdal Shafi Rasel - AASR",
    semester: "5th Semester",
    term: "Spring 2026",
    outline: "content/5th-semester/CSE207-data-structures/resources/CSE207 Course Outline.pdf",
    description: "Arrays, linked lists, stacks, queues, trees, graphs and their algorithms.",
    categories: {
      slides: [
        { title: "Linked List", file: "content/5th-semester/CSE207-data-structures/slides/1.linked lists - v2.0.pdf" },
        { title: "Stack", file: "content/5th-semester/CSE207-data-structures/slides/2.stack v2.0.pdf" },
        { title: "Queue", file: "content/5th-semester/CSE207-data-structures/slides/3.Queue v2.0.pdf" },
        { title: "Recursion", file: "content/5th-semester/CSE207-data-structures/slides/4.recursion - v2.0.pdf" },
        { title: "Binary Tree", file: "content/5th-semester/CSE207-data-structures/slides/5. Binary Tree, Binary Search Tree (BST).pdf" },
        { title: "AVL", file: "content/5th-semester/CSE207-data-structures/slides/6. AVL v2.0.pdf" },
        { title: "Graph", file: "content/5th-semester/CSE207-data-structures/slides/7. Graph.pdf" },
        { title: "Heap", file: "content/5th-semester/CSE207-data-structures/slides/8. HEAP.pdf" },
        { title: "Hash Table", file: "content/5th-semester/CSE207-data-structures/slides/9. Hash Table v2.0.pdf" },
        { title: "Hash Table V2", file: "content/5th-semester/CSE207-data-structures/slides/Lecture Note on Hash Table.pdf" },
        { title: "Tree and Graph", file: "content/5th-semester/CSE207-data-structures/slides/Lecture Notes on Tree & Graph.pdf" },

      ],
      notes: [],
      previousQuestions: [
        { title: "Lab Final", file: "content/5th-semester/CSE207-data-structures/previous-questions/Lab Final.jpeg" },

      ],
      assignments: [
        { title: "Assignment 1", file: "content/5th-semester/CSE207-data-structures/assignments/Assignment 1.pdf" },
        { title: "Assignment Report", file: "content/5th-semester/CSE207-data-structures/assignments/Assignment 1 Report.pdf" },
        { title: "Assignment 1 Code Array List", file: "content/5th-semester/CSE207-data-structures/assignments/Assignment1AL.cpp" },
        { title: "Assignment 1 Code Linked List", file: "content/5th-semester/CSE207-data-structures/assignments/Assignment1LL.cpp" },
        { title: "Assignment 2", file: "content/5th-semester/CSE207-data-structures/assignments/Assignment2.pdf" },

      ],
      books: [
        { title: "DSA a psuedocode approach with C", file: "content/5th-semester/CSE207-data-structures/books/1. (TextBook) DSA a psuedocode approach with C by Forouzan.pdf" },
        { title: "DSA by Alfred V. Aho", file: "content/5th-semester/CSE207-data-structures/books/12. DSA by Alfred V. Aho.pdf" },
        { title: "Intro to Algo by Cormen", file: "content/5th-semester/CSE207-data-structures/books/3. Intro to Algo by Cormen - 4th Ed.pdf" },
        { title: "Data Structures With C", file: "content/5th-semester/CSE207-data-structures/books/Data Structures With C - by Schaum Series_2.pdf" },
        { title: "DSA by Granville Barnett", file: "content/5th-semester/CSE207-data-structures/books/DSA by Granville Barnett.pdf" },
        { title: "DSA in C++ by Mark Allen Weiss", file: "content/5th-semester/CSE207-data-structures/books/DSA in C++ by Mark Allen Weiss.pdf" },
        { title: "DSA made easy by Karumanchi", file: "content/5th-semester/CSE207-data-structures/books/DSA made easy by Karumanchi.pdf" },
        { title: "Fundamentals of DSA by Horowitz", file: "content/5th-semester/CSE207-data-structures/booksFundamentals of DSA by Horowitz.pdf" },
        { title: "Handbook of DSA by Mehta and Sahni", file: "content/5th-semester/CSE207-data-structures/books/Handbook of DSA by Mehta and Sahni.pdf" },

      ],
      project: [
        { title: "To-Do List Source Code", file: "content/5th-semester/CSE207-data-structures/project/To-Do_List.cpp" },
        { title: "To-Do List Report", file: "content/5th-semester/CSE207-data-structures/project/To_Do_List_Project_Report.pdf" },
        { title: "To-Do List Presentation", file: "content/5th-semester/CSE207-data-structures/project/CSE207_Presentation.pdf" },

      ],
      resources: [
        { title: "Lab Manual 1", file: "content/5th-semester/CSE207-data-structures/resources/BST, Heap.pdf" },
        { title: "Lab Manual 2", file: "content/5th-semester/CSE207-data-structures/resources/Linked List.pdf" },
        { title: "Lab Manual 3", file: "content/5th-semester/CSE207-data-structures/resources/LL Assignment.pdf" },
        { title: "Lab Manual 4", file: "content/5th-semester/CSE207-data-structures/resources/Queue.pdf" },
        { title: "Lab Manual 5", file: "content/5th-semester/CSE207-data-structures/resources/Recursion.pdf" },
        { title: "Lab Manual 6", file: "content/5th-semester/CSE207-data-structures/resources/Stack.pdf" },
        { title: "Lab Manual 7", file: "content/5th-semester/CSE207-data-structures/resources/Tree, Graph.pdf" },

      ]
    },
  },



















  // ---------------- 6th Semester ----------------
  {
    code: "GEN7226",
    name: "Emergence of Bangladesh",
    faculty: "Md. Abdullah Al Hasan Chowdhury - MAAHC",
    semester: "6th Semester",
    term: "Summer 2026",
    description: "History and socio-political emergence of Bangladesh.",
    categories: {
      slides: [
        { title: "Bengal under Afghan & Mughal Rule", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Bengal under Afghan & Mughal Rule.pdf" },
        { title: "Copy of History of Ancient Bengal", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Copy-of-History-of-Ancient-Bengal.pdf" },
        { title: "Government of India Act 1935, Election 1937 and Bengal LA", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Government of India Act 1935, Election 1937 and Bengal LA.pdf" },
        { title: "History of Medieval Bengal", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/History of Medieval Bengal.pdf" },
        { title: "Pakistan and Language Movement 1952", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Pakistan and Language Movement 1952.pdf" },
        { title: "Sepoy Mutiny Or Indian Rebellion in 1857", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Sepoy Mutiny Or Indian Rebellion in 1857.pdf" },
        { title: "1954 United Front Election", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/1954 United Front Election.pdf" },
        { title: "Bengal Renaissance", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Bengal Renaissance.pdf" },
        { title: "Proclamation of Independence", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Proclamation of Independence.pdf" },
        { title: "Suhrawardy as PM of Pakistan", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Suhrawardy as PM of Pakistan.pdf" },
        { title: "Yahya Khan Takes Over", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Yahya Khan Takes Over.pdf" },
        { title: "Disparity, Six-Point Program and Movement for Autonomy", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Disparity, Six-Point Program and Movement for Autonomy.pdf" },
        { title: "Military Crackdown on 25 March", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Military Crackdown on 25 March.pdf" },
        { title: "Mujibnagar and Mukti Bahini", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/slides/Mujibnagar and Mukti Bahini.pdf" },],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1 Front Summer26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Quiz 1.JPG" },
        { title: "Quiz 1 Back Summer26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Quiz 1 (2).JPG" },
        { title: "Quiz 2 Front Spring26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Quiz 2.jpg" },
        { title: "Quiz 2 Back Spring26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Quiz 2 (2).jpg" },
        { title: "Mid Summer 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Mid Summer26(2).png" },
        { title: "Mid Summer 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Mid Summer26.png" },
        { title: "Mid Summer 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Mid summer26.JPG" },
        { title: "Mid Spring 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Mid Spring26.png" },
        { title: "Mid Spring 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Mid Spring26 (2).png" },
        { title: "Final Spring 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Final.jpg" },
        { title: "Final Spring 26", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/previous-questions/Final Spring26.png" },
      ],
      assignments: [
        { title: "Historical Importance of the 7th March Speech of Bangabandhu Sheikh Mujibur Rahman", file: "content/6th-semester/GEN7226-emergence-of-bangladesh/assignments/gen7226 assignment.pdf" },
      ],
      books: [],
      project: [],
      resources: [
        {
          title: "Presentation - 7th March Speech",
          file: "https://gengroupg.netlify.app/"
        },
        {
          title: "Chapter Wise Note",
          file: "https://gen7226.netlify.app/"
        },
      ]
    },
  },











  {
    code: "PHY209",
    name: "Engineering Physics-II",
    faculty: "Md. Mahfuzul Haque - MMHQ",
    semester: "6th Semester",
    term: "Summer 2026",
    outline: "content/6th-semester/PHY209-engineering-physics-2/resources/Course outline of PHY 209_Summer2026_MMHQ.pdf",
    description: "Electromagnetism, optics and modern physics for engineers.",
    categories: {
      slides: [],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/quiz 1.jpg" },
        { title: "Quiz 2", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Quiz 2 (2).jpg" },
        { title: "Quiz 2", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Quiz 2 Summer 26.jpg" },
        { title: "Quiz 2", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/quiz 2.jpg" },
        { title: "Quiz 3", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Quiz 3 Summer 26.jpg" },
        { title: "Quiz 3", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Quiz 3 Summer 26 (2).jpg" },
        { title: "Mid", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/mid (2).jpg" },
        { title: "Mid", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/mid Spring26.jpg" },
        { title: "Mid", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Midsummer26.JPG" },
        { title: "Final", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Final Summer26S3.JPG" },
        { title: "Final", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Final summer26 S2.jpg" },
        { title: "Final", file: "content/6th-semester/PHY209-engineering-physics-2/previous-questions/Final Summer25.jpg" },

      ],
      assignments: [
        { title: "Assignment Instructions", file: "content/6th-semester/PHY209-engineering-physics-2/assignments/Assignment.pdf" },
        { title: "Assignment Solution", file: "content/6th-semester/PHY209-engineering-physics-2/assignments/PHY209 Assignment 2024-3-60-082.pdf" },

      ],
      books: [
        { title: "Concepts of Modern Physics", file: "content/6th-semester/PHY209-engineering-physics-2/books/Arthur Beiser - Concepts of Modern Physics (2003, McGraw Hill) - libgen.li.pdf" },
        { title: "Quantum Mechanics Concepts and Applications", file: "content/6th-semester/PHY209-engineering-physics-2/books/Nouredine Zettili - Quantum Mechanics_ Concepts and Applications-Wiley (2009).pdf" },
        { title: "Chapter 1 notes", file: "content/6th-semester/PHY209-engineering-physics-2/books/phy209-chapter1.pdf" },
        { title: "Solutions of the Exercise Problems of Chapter 2", file: "content/6th-semester/PHY209-engineering-physics-2/books/Solutions of the Exercise Problems of Chapter 2.pdf" },
        { title: "Important Facts of Photoelectric Effect", file: "content/6th-semester/PHY209-engineering-physics-2/books/Important Facts of Photoelectric Effect.pdf" },
      ],
      project: [],
      resources: []
    },
  },
















  {
    code: "CSE325",
    name: "Operating Systems",
    faculty: "Shatabdi Roy Moon - MOON",
    semester: "6th Semester",
    term: "Summer 2026",
    outline: "content/6th-semester/CSE325-operating-systems/resources/CSE325 Course Outline.pdf",
    description: "Processes, scheduling, memory management, concurrency and file systems.",
    categories: {
      slides: [
        { title: "Lecture 1 Introduction", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 1 Introduction.pdf" },
        { title: "Lecture 2 Computing Environment", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 2 Computing Environment.pdf" },
        { title: "Lecture 3 Structure", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 3 Structure.pdf" },
        { title: "Lecture 4, 5 - Processes", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 4, 5 - Processes.pdf" },
        { title: "Lecture 6 - Threads", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 6 - Threads.pdf" },
        { title: "Lecture 7 - Scheduling", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 7 - Scheduling.pdf" },
        { title: "Lecture 8 - IPC", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 8 - IPC.pdf" },
        { title: "Lecture 9 - Deadlocks", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 9 - Deadlocks.pdf" },
        { title: "Lecture 10 - Memory Management", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 10 - Memory Management.pdf" },
        { title: "Lecture 11 - Virtual Memory", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 11 - Virtual Memory.pdf" },
        { title: "Lecture 12 - Disk Scheduling Algorithm", file: "content/6th-semester/CSE325-operating-systems/slides/Lecture 12 - Disk Scheduling Algorithm.pdf" },
        { title: "Lab - System Call Part A", file: "content/6th-semester/CSE325-operating-systems/slides/Lab-SystemCall_CSE325.pdf" },
        { title: "Lab - System Call Part B", file: "content/6th-semester/CSE325-operating-systems/slides/Lab-SystemCall_PART-B.pdf" },
      ],
      notes: [
        { title: "Hand Notes", file: "content/6th-semester/CSE325-operating-systems/notes/CSE325HandNote.pdf" },
      ],
      previousQuestions: [
        { title: "Quiz 1", file: "content/6th-semester/CSE325-operating-systems/previous-questions/Quiz1.JPG" },
        { title: "Quiz 1", file: "content/6th-semester/CSE325-operating-systems/previous-questions/quiz1_sec5.jpg" },
        { title: "Quiz 1", file: "content/6th-semester/CSE325-operating-systems/previous-questions/quiz_1sec_7.jpg" },
        { title: "Quiz 2", file: "content/6th-semester/CSE325-operating-systems/previous-questions/quiz_2_sec_7.jpg" },
        { title: "Quiz 2", file: "content/6th-semester/CSE325-operating-systems/previous-questions/quiz-2-sec-5.jpg" },
        { title: "Mid", file: "content/6th-semester/CSE325-operating-systems/previous-questions/mid.pdf" },
        { title: "Mid Front Page", file: "content/6th-semester/CSE325-operating-systems/previous-questions/mid_part1.jpg" },
        { title: "Mid Back Page", file: "content/6th-semester/CSE325-operating-systems/previous-questions/mid_part2.jpg" },
        { title: "Lab test", file: "content/6th-semester/CSE325-operating-systems/previous-questions/lab_test_1.jpg" },
      ],
      assignments: [],
      books: [],
      project: [
        { title: "Exam Room Allocation System", file: "content/6th-semester/CSE325-operating-systems/project/CSE325 Project.zip" },
      ],
      resources: [

      ]
    },
  },
















  {
    code: "CSE251",
    name: "Electronic Circuits",
    faculty: "Dr. Md. Habibur Rahman - MHR",
    semester: "6th Semester",
    term: "Summer 2026",
    description: "Diodes, BJTs, MOSFETs and operational amplifiers: theory, design and lab practice.",
    outline: "content/6th-semester/CSE251-electronic-circuits/resources/CSE251 Course Outline.pdf",
    categories: {
      slides: [
        { title: "1. Basics for Electronics", file: "content/6th-semester/CSE251-electronic-circuits/slides/1-Chapter-Basics-for-Electronics-corr-2.pdf" },
        { title: "2. Semiconductor and PN-Junction Diode", file: "content/6th-semester/CSE251-electronic-circuits/slides/2-Semiconductor and PN-Junction-Diode - Corr.pdf" },
        { title: "3. Diode Applications", file: "content/6th-semester/CSE251-electronic-circuits/slides/3-Chapter-Diode-Applications-corr.pdf" },
        { title: "4. Bipolar Junction Transistors (BJT)", file: "content/6th-semester/CSE251-electronic-circuits/slides/4-Chapter_Bipolar-Junction-Transistors (BJT).pdf" },
        { title: "5. BJT Biasing Circuits", file: "content/6th-semester/CSE251-electronic-circuits/slides/5-Chapter_BJT-Biasing-Circuits.pdf" },
        { title: "6. Transistor Equivalent Circuits and AC Analysis", file: "content/6th-semester/CSE251-electronic-circuits/slides/6-Chapter_Trasistor-Equivalent-Circuits-and-AC-Analysis.pdf" },
        { title: "7. Field Effect Transistors", file: "content/6th-semester/CSE251-electronic-circuits/slides/7-Chapter_Field-Effect-Tansistors.pdf" },
        { title: "8. FET Biasing Circuits", file: "content/6th-semester/CSE251-electronic-circuits/slides/8-Chapter_FET-Biasing-Circuits.pdf" },
        { title: "9. FET Equivalent Circuits and AC Analysis", file: "content/6th-semester/CSE251-electronic-circuits/slides/9-Chapater-FET-Equivalent-Circuits-and-AC-Analysis.pdf" },
        { title: "10. Single-Stage Small-Signal Amplifiers", file: "content/6th-semester/CSE251-electronic-circuits/slides/10-Chapter-Single-Stage-Small-Signal-Amplifiers.pdf" },
        { title: "11. Frequency Response of Amplifiers", file: "content/6th-semester/CSE251-electronic-circuits/slides/11-Chapter-Frequency Response of Amplifiers.pdf" },
        { title: "12. Multi-Stage Amplifiers", file: "content/6th-semester/CSE251-electronic-circuits/slides/12-Chapter-Multi-stage-Amplifiers.pdf" },
        { title: "13. Feedback in Amplifiers", file: "content/6th-semester/CSE251-electronic-circuits/slides/13-Chapter-Feedback-in-Amplifiers.pdf" },
        { title: "14. Operational Amplifiers", file: "content/6th-semester/CSE251-electronic-circuits/slides/14-Chapter-Operational-Amplifiers.pdf" },
        { title: "15. Power Amplifiers", file: "content/6th-semester/CSE251-electronic-circuits/slides/15-Chapter-Power-Aplifiers.pdf" },
        { title: "16. Oscillators", file: "content/6th-semester/CSE251-electronic-circuits/slides/16-Chapter-Oscilattors.pdf" },
        { title: "17. Broad-Band Amplifier", file: "content/6th-semester/CSE251-electronic-circuits/slides/17-Chapter-broad-band-amplifier-2.pdf" },
        { title: "18. Voltage Regulators", file: "content/6th-semester/CSE251-electronic-circuits/slides/18-Chapter-18-Voltage-Regulators.pdf" },
        { title: "19. Multivibrators", file: "content/6th-semester/CSE251-electronic-circuits/slides/19-Chapter-Multivibrators.pdf" },
        { title: "20. Integrated Circuits (ICs)", file: "content/6th-semester/CSE251-electronic-circuits/slides/20-Chapter-Integrated-Circuits-ICs.pdf" },
      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 1 Fall 23 2023.png" },
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 1 QUESTION (SET A).jpg" },
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 1 QUESTION (SET B).jpg" },
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 1 QUESTION (SET C).jpg" },
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 1 QUESTION (SET D).jpg" },
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz1.jpg" },
        { title: "Quiz 1", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz-1.pdf" },
        { title: "Quiz 2", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/251_quiz-2.pdf" },
        { title: "Quiz 3", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 3.jpg" },
        { title: "Quiz 3", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz-3.jpg" },
        { title: "Quiz 4", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 4.jpg" },
        { title: "Mid Fall22", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Quiz 4.jpg" },
        { title: "Mid Spring23 Front", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Mid Spring23 (1).jpg" },
        { title: "Mid Spring23 Back", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Mid Spring23 (2).jpg" },
        { title: "Mid Summer26", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Summer26 Mid.jpg" },
        { title: "Final Spring23", file: "content/6th-semester/CSE251-electronic-circuits/previous-questions/Final Spring 2023.jpg" },
      ],
      assignments: [],
      books: [],
      project: [
        { title: "Project Report", file: "content/6th-semester/CSE251-electronic-circuits/project/Project Report CSE251.pdf" },

      ],
      labReports: [
        { title: "Lab Reports 1", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 1.pdf" },
        { title: "Lab Reports 2", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 2.pdf" },
        { title: "Lab Reports 3", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 3.pdf" },
        { title: "Lab Reports 4", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 4.pdf" },
        { title: "Lab Reports 5", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 5.pdf" },
        { title: "Lab Reports 6", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 6.pdf" },
        { title: "Lab Reports 7", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 7.pdf" },
        { title: "Lab Reports 8", file: "content/6th-semester/CSE251-electronic-circuits/resources/Lab Report 8.pdf" },
      ],
      resources: [],
    },
  },




















  // ---------------- 7th Semester ----------------

  {
    code: "CSE246",
    name: "Algorithms",
    faculty: "K.M. Shafin Kamal - KMSK",
    semester: "7th Semester",
    term: "Fall 2026",
    outline: "content/7th-semester/CSE246-Algorithms/resources/CSE246 CourseOutline.pdf",
    description: "Algorithm design, complexity analysis, sorting, searching, graph algorithms and dynamic programming.",
    categories: {
      slides: [
        { title: "Lecture 1 The role of algorithms in computing", file: "content/7th-semester/CSE246-Algorithms/slides/1_The Role of Algorithms in Computing.pdf" },
        { title: "Lecture 2 Searching Algorithms", file: "content/7th-semester/CSE246-Algorithms/slides/2_Searching Algorithms CSE 246.pdf" },

        { title: "Lecture 3 Divide & Conquer", file: "content/7th-semester/CSE246-Algorithms/slides/3_DivideNConquer_MergeSort.pdf" },
        { title: "Lecture 4 Asymptotic Notation", file: "content/7th-semester/CSE246-Algorithms/slides/4_Asymptotic Notations.pdf" },
        { title: "Lecture 5 Greedy Algorithm", file: "content/7th-semester/CSE246-Algorithms/slides/5_Greedy Algorithm.pdf" },
        { title: "Lecture 6.1 Dynamic Programming", file: "content/7th-semester/CSE246-Algorithms/slides/6_Dynamic Programming.pdf" },
        { title: "Lecture 6.2 Dynamic Programming 2", file: "content/7th-semester/CSE246-Algorithms/slides/6_DP_extra.pdf" },
        { title: "Lecture 7.1 Graph - BFS", file: "content/7th-semester/CSE246-Algorithms/slides/7.1_graph_bfs.pdf" },
        { title: "Lecture 7.2 Graph - DFS", file: "content/7th-semester/CSE246-Algorithms/slides/7.2_graph_dfs.pdf" },
        { title: "Lecture 7.3 Graph - MST, Prim, Kruskal", file: "content/7th-semester/CSE246-Algorithms/slides/7.3_MST_Prim_Kruskal.pdf" },
        { title: "Lecture 8 Shortest Path", file: "content/7th-semester/CSE246-Algorithms/slides/8_SP_Dijkstra  Bellman Warshal.pdf" },
        { title: "Lecture 9 Network Flow", file: "content/7th-semester/CSE246-Algorithms/slides/9_Network Flow.pdf" },
        { title: "Lecture 10 Pattern Matching", file: "content/7th-semester/CSE246-Algorithms/slides/10_Patternmatching.pdf" },
        { title: "Lecture 11 Backtracking", file: "content/7th-semester/CSE246-Algorithms/slides/11-Backtracking and BB.pdf" },
        { title: "Lecture 12.1 NP", file: "content/7th-semester/CSE246-Algorithms/slides/12_P-NP.pdf" },
        { title: "Lecture 12.2 NP - 2", file: "content/7th-semester/CSE246-Algorithms/slides/12_NP_Completeness_University_Lecture.pdf" },

      ],
      notes: [],
      previousQuestions: [
        { title: "Quiz 1", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Quiz1.jpg" },
        { title: "Quiz 2", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Quiz2.jpg" },
        { title: "Quiz 3", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Quiz3.PNG" },
        { title: "Lab Evaluation 1", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Lab Evaluation 1.jpeg" },
        { title: "Lab Evaluation 2", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Lab Evaluation 2.jpeg" },
        { title: "Lab Evaluation 3", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Lab Evaluation 3.jpg" },
        { title: "Lab Evaluation 4", file: "content/7th-semester/CSE246-Algorithms/previous-questions/Lab Evaluation 4.jpg" },
      ],
      assignments: [],
      books: [
        { title: "Introduction to Algorithms", file: "content/7th-semester/CSE246-Algorithms/books/Introduction_to_algorithms-3rd Edition.pdf" },

      ],
      project: [
        { title: "Smart Campus Navitaion", file: "content/7th-semester/CSE246-Algorithms/project/main.cpp" },
        { title: "Project Report", file: "content/7th-semester/CSE246-Algorithms/project/Smart_Campus_Navigation_Report.pdf" },

      ],
      resources: [],
    },
  },


















  {
    code: "CSE360",
    name: "Computer Architecture",
    faculty: "Dr. Md. Nawab Yousuf Ali - NYA",
    semester: "7th Semester",
    term: "Fall 2026",
    outline: "content/7th-semester/CSE360-Computer-Architecture/resources/CSE360 Course Outline.pdf",
    description: "CPU organization, instruction sets, memory hierarchy, pipelining and I/O systems.",
    categories: {
      slides: [
        { title: "Lecture 1 Introduction", file: "content/7th-semester/CSE360-computer-architecture/slides/01_Introduction.pdf" },
        { title: "Lecture 2 Computer Evolution and Performance", file: "content/7th-semester/CSE360-computer-architecture/slides/02_Computer Evolution and Performance.pdf" },
        { title: "Lecture 3 Buses", file: "content/7th-semester/CSE360-computer-architecture/slides/03_Buses.pdf" },
        { title: "Lecture 4 Cache Memory and Internal Memory", file: "content/7th-semester/CSE360-computer-architecture/slides/04_Cache_Memory_Internal_Memory_revised_2.pdf" },
        { title: "Lecture 5 Internal Memory", file: "content/7th-semester/CSE360-computer-architecture/slides/05_Internal_Memory.pdf" },
        { title: "Lecture 6 Cache Memory", file: "content/7th-semester/CSE360-computer-architecture/slides/06_Cache Memory.pdf" },
        { title: "Lecture 7 Floating Point", file: "content/7th-semester/CSE360-computer-architecture/slides/07_floating point.pdf" },
        { title: "Lecture 8 Arithmetic", file: "content/7th-semester/CSE360-computer-architecture/slides/08_Arithmetic.pdf" },
        { title: "Lecture 9 Instruction Sets characteristicsc", file: "content/7th-semester/CSE360-computer-architecture/slides/09_Instruction Sets characteristics.pdf" },
        { title: "Lecture 10 Instruction Sets addressing modes", file: "content/7th-semester/CSE360-computer-architecture/slides/10_ Instruction Sets addressing modes_updated.pdf" },
        { title: "Lecture 11 Processor Structure and Function", file: "content/7th-semester/CSE360-computer-architecture/slides/11_Processor_Structure_and_Function.pdf" },
        { title: "Lecture 12 MIPS Translation", file: "content/7th-semester/CSE360-computer-architecture/slides/CSE360_MIPS Translation.pdf" },
        { title: "Lecture 13 SSD", file: "content/7th-semester/CSE360-computer-architecture/slides/Lecture on SSD.pdf" },
        { title: "Lecture 14 RISC SuperScalar Parallel Processing", file: "content/7th-semester/CSE360-computer-architecture/slides/14_RISC_SuperScalar_Parallel Processing_updated copy.pdf" },
        
      ],
      notes: [],
      previousQuestions: [
        { title: "Final CSE360", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final CSE360.pdf" },
        { title: "Final Fall 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Fall 2021.pdf" },
        { title: "Final Fall 2024 Front", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Fall 2024 Front.jpeg" },
        { title: "Final Fall 2024 Back", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Fall 2024 Back.jpeg" },
        { title: "Final Spring 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Spring 2021.pdf" },
        { title: "Final Summer 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Summer 2021.pdf" },
        { title: "Final Summer 2024", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Summer 2024.jpeg" },
        { title: "Final Summer 2026 Front", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Summer26 Front.jpg" },
        { title: "Final Summer 2026 Back", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Final Summer26 Back.jpg" },

        { title: "Mid 1 Fall 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 1 Fall 2021.pdf" },
        { title: "Mid 1 Spring 2022", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 1 Spring 2022.pdf" },
        { title: "Mid 1 Summer 2024 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 1 Summer 2024 SetB.jpeg" },
        { title: "Mid 1 Summer 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 1 Summer 2024 SetC.jpeg" },

        { title: "Mid 2 Fall 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 2 Fall 2021.pdf" },
        { title: "Mid 2 Spring 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 2 Spring 2021.pdf" },
        { title: "Mid 2 Summer 2024 SetA", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 2 Summer 2024 SetA.jpeg" },
        { title: "Mid 2 Summer 2024 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 2 Summer 2024 SetB.jpeg" },
        { title: "Mid 2 Summer 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid 2 Summer 2024 SetC.jpeg" },
        { title: "Mid Fall 2024 Front", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid Fall 2024 Front.jpeg" },
        { title: "Mid Fall 2024 Back", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid Fall 2024 Back.jpeg" },
        { title: "Mid Fall 2024 Front", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid Fall 2024.1 (1).jpeg" },
        { title: "Mid Fall 2024 Back", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Mid Fall 2024.1 (2).jpeg" },

        { title: "Quiz 1 Fall 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Fall 2021.pdf" },
        { title: "Quiz 1 Fall 2021 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Fall 2021 SetB.jpg" },
        { title: "Quiz 1 Spring 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Spring 2024 SetC.jpg" },
        { title: "Quiz 1 Spring 2024", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Spring 2024.jpg" },
        { title: "Quiz 1 Spring 2025", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Spring 2025.jpg" },
        { title: "Quiz 1 Summer 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Summer 2024 SetC.jpg" },
        { title: "Quiz 1 Summer 2024", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Summer 2024.jpeg" },
        { title: "Quiz 1 Fall 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Fall 2024 SetC .jpeg" },
        { title: "Quiz 1 Summer 2026", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Summer26.jpg" },
        { title: "Quiz 1 Fall 2026 Set A", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Fall 2026 SetA.jpg" },
        { title: "Quiz 1 Fall 2026 Set B", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 1 Fall 2026 SetB.jpg" },

        { title: "Quiz 2 Fall 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Fall 2021.pdf" },
        { title: "Quiz 2 Fall 2021 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Fall 2021 SetB.pdf" },
        { title: "Quiz 2 Fall 2024 SetA", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Fall 2024 SetA.jpeg" },
        { title: "Quiz 2 Fall 2024 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Fall 2024 SetB.jpeg" },
        { title: "Quiz 2 Spring 2024 Front", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Spring 2024 Front.jpg" },
        { title: "Quiz 2 Spring 2024 Back", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Spring 2024 Back.jpg" },
        { title: "Quiz 2 Spring 2024 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Spring 2024 SetB.jpeg" },
        { title: "Quiz 2 Spring 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Spring 2024 SetC.jpeg" },
        { title: "Quiz 2 Summer 2024 SetA", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Summer 2024 SetA.jpeg" },
        { title: "Quiz 2 Summer 2024 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Summer 2024 SetB.jpeg" },
        { title: "Quiz 2 Summer 2024 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Summer 2024 SetC.jpeg" },
        { title: "Quiz 2 Spring 2025 Front", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Spring 2025 Front.jpg" },
        { title: "Quiz 2 Spring 2025 Back", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 2 Spring 2025 Back.jpg" },
        { title: "Quiz 2 Fall 2026 SetA", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz2 Fall 2026 SetA.jpg" },
        { title: "Quiz 2 Fall 2026 SetB", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz2 Fall 2026 SetB.jpg" },
        { title: "Quiz 2 Fall 2026 SetC", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz2 Fall 2026 SetC.jpg" },

        { title: "Quiz 3 Fall 2021", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 3 Fall 2021.pdf" },
        { title: "Quiz 3 Summer 2026", file: "content/7th-semester/CSE360-computer-architecture/previous-questions/Quiz 3 Summer26.jpg" },
      ],
      assignments: [],
      books: [],
      project: [
        { title: "Binary Search in ASM", file: "content/7th-semester/CSE360-computer-architecture/project/binary_search.asm" },
        { title: "Project Presentation", file: "content/7th-semester/CSE360-computer-architecture/project/CSE360_Binary_Search_Presentation.pdf" },
        { title: "Project Report", file: "content/7th-semester/CSE360-computer-architecture/project/CSE360_Mini_Project_Report_Corrected.pdf" },
      
      ],
      resources: [],
    },
  },

















  {
    code: "BUS7231",
    name: "Business Communication",
    faculty: "Dr. Md. Farijul Islam - DMFI",
    semester: "7th Semester",
    term: "Fall 2026",
    outline: "content/7th-semester/BUS7231-Business-Communication/resources/BUS7321 CourseOutline.pdf",
    description: "Professional writing, presentations, workplace communication, business correspondence and communication strategies.",
    categories: {
      slides: [],
      notes: [],
      previousQuestions: [],
      assignments: [],
      books: [],
      project: [],
      resources: [],
    },
  },
];

/* ---- helpers used by app.js / course-detail.js ---- */

function courseSlug(course) {
  return course.code.toLowerCase();
}

function countResources(course) {
  return Object.values(course.categories).reduce((sum, list) => sum + list.length, 0);
}

function getFileExt(path) {
  const clean = path.split("?")[0];
  const match = clean.match(/\.([a-zA-Z0-9]+)$/);
  return match ? match[1].toLowerCase() : "";
}

function fileChipClass(ext) {
  if (ext === "pdf") return "file-chip--pdf";
  if (["ppt", "pptx"].includes(ext)) return "file-chip--ppt";
  if (["doc", "docx"].includes(ext)) return "file-chip--doc";
  if (["xls", "xlsx", "csv"].includes(ext)) return "file-chip--xls";
  if (["png", "jpg", "jpeg", "gif", "webp"].includes(ext)) return "file-chip--img";
  if (["zip", "rar", "7z"].includes(ext)) return "file-chip--zip";
  return "file-chip--other";
}

function fileTypeLabel(ext) {
  if (!ext) return "FILE";
  return ext.toUpperCase();
}


/* ---- keep the footer's copyright year current automatically ---- */
(function () {
  const yearEl = document.querySelector(".site-footer__year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();