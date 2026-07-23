const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generateQuestion(prompt) {
  try {
    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        temperature: 1,

        max_tokens: 1800,

        messages: [
          {
            role: "system",
            content:
              "You are ArenaAI Question Generator. Return ONLY valid JSON. Never use markdown. Never use code fences.",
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

    throw new Error(
      "AI Question Generation Failed"
    );
  }
}

module.exports = generateQuestion;