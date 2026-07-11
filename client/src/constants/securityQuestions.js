const securityQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    xp: 10,
    title: "SQL Injection",

    question:
      "Which attack exploits unsanitized database queries?",

    options: [
      "SQL Injection",
      "XSS",
      "CSRF",
      "MITM"
    ],

    correctAnswer: "SQL Injection",

    explanation:
      "SQL Injection occurs when user input is directly inserted into SQL queries."
  },

  {
    id: 2,
    difficulty: "Easy",
    xp: 15,
    title: "Cross Site Scripting",

    question:
      "Which attack injects malicious JavaScript into webpages?",

    options: [
      "DDoS",
      "XSS",
      "SQL Injection",
      "Brute Force"
    ],

    correctAnswer: "XSS",

    explanation:
      "XSS allows attackers to execute scripts inside a victim's browser."
  },

  {
    id: 3,
    difficulty: "Medium",
    xp: 20,
    title: "Password Security",

    question:
      "Which of these is the safest way to store passwords?",

    options: [
      "Plain Text",
      "Base64 Encoding",
      "Hashing with Salt",
      "Encryption Only"
    ],

    correctAnswer: "Hashing with Salt",

    explanation:
      "Passwords should be hashed with a unique salt using algorithms like bcrypt."
  },

  {
    id: 4,
    difficulty: "Medium",
    xp: 25,
    title: "HTTPS",

    question:
      "What is the primary purpose of HTTPS?",

    options: [
      "Increase Internet Speed",
      "Encrypt Communication",
      "Reduce Server Load",
      "Store Cookies"
    ],

    correctAnswer: "Encrypt Communication",

    explanation:
      "HTTPS protects data between client and server using SSL/TLS encryption."
  },

  {
    id: 5,
    difficulty: "Hard",
    xp: 40,
    title: "CSRF",

    question:
      "What does CSRF stand for?",

    options: [
      "Cross Site Request Forgery",
      "Central Server Request Failure",
      "Cross Server Resource Fetch",
      "Code Security Response Framework"
    ],

    correctAnswer: "Cross Site Request Forgery",

    explanation:
      "CSRF tricks authenticated users into performing unwanted actions."
  }
];

export default securityQuestions;