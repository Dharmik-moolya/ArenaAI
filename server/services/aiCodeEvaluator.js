const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const evaluateCode = async (
  question,
  userCode,
  arena = "coding"
) => {
  const prompt = `
You are an expert programming evaluator.

Arena Type:
${arena}

Question:
${question.title}

Description:
${question.description}

Starter Code:
${question.starterCode}

User Submission:
${userCode}

Evaluate the submission.

Return ONLY valid JSON.

{
  "correct": true,
  "score": 85,
  "xpAwarded": 25,
  "feedback": "",
  "difficultyAdjustment": "same"
}

Rules:
- score must be between 0 and 100
- xpAwarded must be between 0 and 100
- difficultyAdjustment can only be:
  "easier"
  "same"
  "harder"
- Return only JSON.
- No markdown.
- No explanation outside JSON.
`;

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content:
            "You are a strict JSON response generator.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.2,
    });

  let response =
    completion.choices[0].message.content;

  response = response
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(response);
};

module.exports = evaluateCode;