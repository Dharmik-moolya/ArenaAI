const codingQuestions = [
  {
    id: 1,
    title: "Reverse a String",
    difficulty: "Easy",
    xp: 10,
    category: "Strings",
    question:
      "Write a function that returns the reverse of a given string.",

    starterCode:
`function reverseString(str) {

}`,
    
    expectedOutput: "olleh",

    sampleInput: "hello",

    explanation:
      "Input: hello -> Output: olleh",
  },

  {
    id: 2,
    title: "Second Largest Number",
    difficulty: "Easy",
    xp: 15,
    category: "Arrays",
    question:
      "Find the second largest number in an array.",

    starterCode:
`function secondLargest(arr) {

}`,

    sampleInput: "[10,5,8,20,15]",

    expectedOutput: "15",

    explanation:
      "Largest is 20 and second largest is 15.",
  },

  {
    id: 3,
    title: "Palindrome Check",
    difficulty: "Easy",
    xp: 15,
    category: "Strings",
    question:
      "Check whether a string is palindrome or not.",

    starterCode:
`function isPalindrome(str) {

}`,

    sampleInput: "madam",

    expectedOutput: "true",

    explanation:
      "madam reversed is also madam.",
  },

  {
    id: 4,
    title: "FizzBuzz",
    difficulty: "Easy",
    xp: 20,
    category: "Logic",
    question:
      "Print Fizz if divisible by 3, Buzz if divisible by 5 and FizzBuzz if divisible by both.",

    starterCode:
`function fizzBuzz(n) {

}`,

    sampleInput: "15",

    expectedOutput: "FizzBuzz",

    explanation:
      "15 is divisible by both 3 and 5.",
  },

  {
    id: 5,
    title: "Two Sum",
    difficulty: "Medium",
    xp: 30,
    category: "Arrays",
    question:
      "Return indices of two numbers whose sum equals target.",

    starterCode:
`function twoSum(nums, target) {

}`,

    sampleInput: "[2,7,11,15], 9",

    expectedOutput: "[0,1]",

    explanation:
      "2 + 7 = 9",
  },

  {
    id: 6,
    title: "Valid Parentheses",
    difficulty: "Medium",
    xp: 35,
    category: "Stack",
    question:
      "Determine whether the brackets are balanced.",

    starterCode:
`function isValid(s) {

}`,

    sampleInput: "()[]{}",

    expectedOutput: "true",

    explanation:
      "All opening brackets are closed correctly.",
  },

  {
    id: 7,
    title: "Binary Search",
    difficulty: "Medium",
    xp: 40,
    category: "Searching",
    question:
      "Find the target element using binary search.",

    starterCode:
`function binarySearch(arr, target) {

}`,

    sampleInput: "[1,2,3,4,5], 4",

    expectedOutput: "3",

    explanation:
      "Element 4 exists at index 3.",
  },

  {
    id: 8,
    title: "LRU Cache",
    difficulty: "Hard",
    xp: 75,
    category: "System Design",
    question:
      "Design and implement an LRU Cache.",

    starterCode:
`class LRUCache {

}`,

    sampleInput: "capacity = 2",

    expectedOutput: "Cache works correctly",

    explanation:
      "Least recently used item gets removed first.",
  }
];

export default codingQuestions;