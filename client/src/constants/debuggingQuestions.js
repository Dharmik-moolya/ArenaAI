const debuggingQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    xp: 10,
    title: "Off By One Error",
    question:
      "Find the bug in the loop below.",

    buggyCode:
`for(let i = 0; i <= arr.length; i++){
  console.log(arr[i]);
}`,

    answer:
      "The loop should use i < arr.length instead of i <= arr.length.",

    hint:
      "Look at the loop condition."
  },

  {
    id: 2,
    difficulty: "Easy",
    xp: 15,
    title: "Assignment Instead of Comparison",
    question:
      "Find the bug in the if condition.",

    buggyCode:
`if(score = 100){
  console.log("Perfect");
}`,

    answer:
      "Use == or === instead of =",

    hint:
      "The operator is wrong."
  },

  {
    id: 3,
    difficulty: "Medium",
    xp: 20,
    title: "Infinite Loop",
    question:
      "Why does this code run forever?",

    buggyCode:
`let i = 0;

while(i < 10){
  console.log(i);
}`,

    answer:
      "i is never incremented inside the loop.",

    hint:
      "Something is missing inside the loop."
  },

  {
    id: 4,
    difficulty: "Medium",
    xp: 25,
    title: "Undefined Variable",
    question:
      "Find the problem in this code.",

    buggyCode:
`console.log(username);`,

    answer:
      "username was never declared.",

    hint:
      "Check variable declarations."
  },

  {
    id: 5,
    difficulty: "Hard",
    xp: 35,
    title: "Async Problem",
    question:
      "Why does this return undefined?",

    buggyCode:
`async function getData(){
  fetch("/api/data");
}

console.log(getData());`,

    answer:
      "fetch is asynchronous and needs await.",

    hint:
      "The issue is related to promises."
  }
];

export default debuggingQuestions;