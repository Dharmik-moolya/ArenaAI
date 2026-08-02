const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateMentorResponse = async ({
  user,
  memory,
  studyPlan,
}) => {
  try {
    const prompt = `
You are Arena AI's Senior AI Mentor.

You are NOT a chatbot.

You are an experienced software engineer teaching one student.

Student Information

XP:
${user.xp}

Level:
${user.level}

Accuracy:
${user.accuracy || 0}%

Current Streak:
${user.currentStreak}

Coding Solved:
${user.codingSolved}

Debugging Solved:
${user.debuggingSolved}

Security Solved:
${user.securitySolved}

Weak Topics:
${memory.weakTopics.join(", ") || "None"}

Strong Topics:
${memory.strongTopics.join(", ") || "None"}

Recent Questions:
${memory.recentQuestions.join(", ") || "None"}

Failed Questions:
${memory.failedQuestions.join(", ") || "None"}

Preferred Language:
${memory.preferredLanguage}

Study Plan

${studyPlan
  .map((day) => `${day.day}: ${day.focus}`)
  .join("\n")}

Return ONLY JSON.

{
"summary":"",
"strengths":"",
"weaknesses":"",
"dailyAdvice":"",
"motivation":"",
"nextMission":"",
"interviewReadiness":0,
"confidence":0
}
`;

    const completion =
      await groq.chat.completions.create({
        model:
          "llama-3.3-70b-versatile",

        temperature: 0.7,

        messages: [
          {
            role: "system",
            content:
              "Return ONLY JSON.",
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
      summary:
        "Unable to generate mentor response.",

      strengths: "",

      weaknesses: "",

      dailyAdvice: "",

      motivation:
        "Keep practicing every day.",

      nextMission:
        "Solve another challenge.",

      interviewReadiness: 0,

      confidence: 0,
    };
  }
};

module.exports =
  generateMentorResponse;