const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const reviewCode = async ({
  question,
  userCode,
  language,
}) => {
  try {
    const prompt = `
You are a Senior Software Engineer at Google.

Review the student's solution.

Question:

${question.description}

Language:

${language}

Student Code:

${userCode}

Return ONLY JSON.

{
"score":0,
"correct":true,
"timeComplexity":"",
"spaceComplexity":"",
"codeQuality":"",
"bestPractices":"",
"security":"",
"readability":"",
"feedback":"",
"optimizedCode":"",
"mistakes":[]
}
`;

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        temperature: 0.2,

        messages: [
          {
            role: "system",
            content:
              "Return ONLY valid JSON.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      });

    let response =
      completion.choices[0].message.content;

    response = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(response);

  } catch (error) {
    console.log(error);

    return {
      score: 0,
      correct: false,
      timeComplexity: "",
      spaceComplexity: "",
      codeQuality: "",
      bestPractices: "",
      security: "",
      readability: "",
      feedback: "Unable to review code.",
      optimizedCode: "",
      mistakes: [],
    };
  }
};

module.exports = reviewCode;