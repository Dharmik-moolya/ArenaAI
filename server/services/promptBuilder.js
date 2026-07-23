const { getLanguage } = require("./languageEngine");

function buildPrompt({
  arena,
  topic,
  difficulty,
  language = "javascript",
  xp,
  level,
}) {
  const lang = getLanguage(language);

  return `
You are ArenaAI.

Generate ONE completely unique programming challenge.

Rules:

Arena:
${arena}

Topic:
${topic}

Difficulty:
${difficulty}

Programming Language:
${lang.name}

User XP:
${xp}

User Level:
${level}

Requirements:

1. Never repeat common LeetCode problems.

2. Create an original real-world scenario.

3. Difficulty must match ${difficulty}.

4. Generate starter code ONLY in ${lang.name}.

5. Keep explanation beginner friendly.

6. Return ONLY valid JSON.

Return exactly:

{
"title":"",
"description":"",
"difficulty":"",
"xpReward":50,
"hint":"",
"starterCode":""
}
`;
}

module.exports = buildPrompt;