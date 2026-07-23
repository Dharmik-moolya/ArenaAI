const topics = {
  coding: [
    "Arrays",
    "Strings",
    "Hash Maps",
    "Two Pointers",
    "Sliding Window",
    "Linked Lists",
    "Stacks",
    "Queues",
    "Trees",
    "Binary Search Trees",
    "Heaps",
    "Priority Queues",
    "Graphs",
    "DFS",
    "BFS",
    "Greedy",
    "Dynamic Programming",
    "Recursion",
    "Backtracking",
    "Trie",
    "Binary Search",
    "Bit Manipulation",
  ],

  debugging: [
    "Syntax Error",
    "Runtime Error",
    "Logic Error",
    "Infinite Loop",
    "Memory Leak",
    "Performance Bug",
    "Wrong Variable",
    "Off By One Error",
    "Null Pointer",
    "Incorrect Condition",
    "Recursion Bug",
    "Concurrency Bug",
  ],

  security: [
    "SQL Injection",
    "Cross Site Scripting",
    "Cross Site Request Forgery",
    "Broken Authentication",
    "JWT Security",
    "Password Hashing",
    "Buffer Overflow",
    "Command Injection",
    "Directory Traversal",
    "Server Side Request Forgery",
    "Broken Access Control",
    "Security Misconfiguration",
    "Sensitive Data Exposure",
    "OWASP Top 10",
  ],
};

function getRandomTopic(arena) {
  const arenaTopics = topics[arena];

  if (!arenaTopics) {
    return "Programming";
  }

  const randomIndex = Math.floor(
    Math.random() * arenaTopics.length
  );

  return arenaTopics[randomIndex];
}

module.exports = {
  getRandomTopic,
  topics,
};