const mongoose = require("mongoose");
const dotenv = require("dotenv");

const connectDB = require("../config/db");
const Question = require("../models/Question");

dotenv.config();

connectDB();

const questions = [
  // ---------------- CODING ----------------

  {
    title: "Reverse String",
    description: "Return the reversed version of the given string.",
    arena: "coding",
    difficulty: "easy",
    starterCode:
`function reverseString(str){

}`,
    solution:
`function reverseString(str){
  return str.split("").reverse().join("");
}`,
    testCases: [
      {
        input: "hello",
        output: "olleh",
      },
      {
        input: "world",
        output: "dlrow",
      },
    ],
    xpReward: 10,
    minimumRating: 0,
    tags: ["strings"],
  },

  {
    title: "Palindrome Check",
    description: "Check whether the string is palindrome.",
    arena: "coding",
    difficulty: "easy",
    starterCode:
`function isPalindrome(str){

}`,
    solution:
`function isPalindrome(str){
  return str === str.split("").reverse().join("");
}`,
    testCases: [
      {
        input: "madam",
        output: "true",
      },
    ],
    xpReward: 15,
    minimumRating: 10,
    tags: ["strings"],
  },

  // ---------------- DEBUGGING ----------------

  {
    title: "Infinite Loop",
    description: "Fix the bug causing the infinite loop.",
    arena: "debugging",
    difficulty: "easy",
    starterCode:
`let i = 0;

while(i < 10){
  console.log(i);
}`,
    solution:
`let i = 0;

while(i < 10){
  console.log(i);
  i++;
}`,
    testCases: [],
    xpReward: 10,
    minimumRating: 0,
    tags: ["loops"],
  },

  // ---------------- SECURITY ----------------

  {
    title: "SQL Injection Fix",
    description:
      "Fix the vulnerability in the query below.",
    arena: "security",
    difficulty: "easy",
    starterCode:
`const query =
"SELECT * FROM users WHERE id=" +
req.query.id;`,
    solution:
`const query =
"SELECT * FROM users WHERE id=?";`,
    testCases: [],
    xpReward: 20,
    minimumRating: 0,
    tags: ["sql", "security"],
  },

  {
    title: "JWT Secret Leak",
    description:
      "Secure the JWT implementation.",
    arena: "security",
    difficulty: "medium",
    starterCode:
`const JWT_SECRET = "123456";`,
    solution:
`const JWT_SECRET =
process.env.JWT_SECRET;`,
    testCases: [],
    xpReward: 30,
    minimumRating: 30,
    tags: ["jwt", "security"],
  },
];

const importData = async () => {
  try {
    await Question.deleteMany();

    await Question.insertMany(
      questions
    );

    console.log(
      "Questions Imported Successfully"
    );

    process.exit();

  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

importData();