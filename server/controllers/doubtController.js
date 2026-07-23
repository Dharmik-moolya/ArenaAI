const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.askDoubt = async (req, res) => {
  try {
    const { doubt } = req.body;

    if (!doubt) {
      return res.status(400).json({
        success: false,
        message: "Doubt is required",
      });
    }

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content:
              "You are ArenaAI, an expert programming mentor. Answer coding doubts clearly and provide examples whenever useful.",
          },
          {
            role: "user",
            content: doubt,
          },
        ],

        temperature: 0.7,
        max_tokens: 1024,
      });

    const answer =
      completion.choices[0].message.content;

    res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate answer",
      error: error.message,
    });
  }
};