const axios = require("axios");

const JUDGE0_BASE_URL =
  process.env.JUDGE0_BASE_URL || "https://ce.judge0.com";

const LANGUAGE_ALIASES = {
  javascript: ["javascript", "js", "node", "node.js", "nodejs"],
  python: ["python", "py"],
  java: ["java"],
  cpp: ["c++", "cpp", "c plus plus"],
  c: ["c", "gcc"],
  typescript: ["typescript", "ts"],
  go: ["go", "golang"],
  rust: ["rust"],
};

let languageCache = null;
let languageCacheTime = 0;
const LANGUAGE_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .trim();
}

function normalizeStdin(testCases) {
  if (!testCases) return "";

  if (Array.isArray(testCases)) {
    return testCases.join("\n");
  }

  if (typeof testCases === "string") {
    return testCases;
  }

  return "";
}

async function getActiveLanguages() {
  const isCacheValid =
    languageCache &&
    Date.now() - languageCacheTime < LANGUAGE_CACHE_TTL_MS;

  if (isCacheValid) {
    return languageCache;
  }

  const response = await axios.get(
    `${JUDGE0_BASE_URL}/languages/`
  );

  const languages = Array.isArray(response.data)
    ? response.data
    : [];

  languageCache = languages;
  languageCacheTime = Date.now();

  return languages;
}

function pickLanguageId(activeLanguages, requestedLanguage) {
  const key = normalizeText(requestedLanguage || "javascript");
  const aliases = LANGUAGE_ALIASES[key] || [key];

  const normalizedLanguages = activeLanguages.map((lang) => ({
    ...lang,
    _name: normalizeText(lang.name),
  }));

  for (const alias of aliases) {
    const match = normalizedLanguages.find((lang) =>
      lang._name.includes(alias)
    );

    if (match) {
      return match.id;
    }
  }

  if (key === "java") {
    const match = normalizedLanguages.find(
      (lang) =>
        lang._name.includes("java") &&
        !lang._name.includes("javascript")
    );
    if (match) return match.id;
  }

  if (key === "c") {
    const match = normalizedLanguages.find(
      (lang) =>
        (lang._name.startsWith("c (") || lang._name.includes("gcc")) &&
        !lang._name.includes("c++")
    );
    if (match) return match.id;
  }

  if (key === "cpp") {
    const match = normalizedLanguages.find((lang) =>
      lang._name.includes("c++")
    );
    if (match) return match.id;
  }

  if (key === "javascript") {
    const match = normalizedLanguages.find(
      (lang) =>
        lang._name.includes("javascript") ||
        lang._name.includes("node.js") ||
        lang._name.includes("node")
    );
    if (match) return match.id;
  }

  return normalizedLanguages[0]?.id || null;
}

const executeCode = async (
  code,
  language = "javascript",
  testCases = []
) => {
  try {
    const activeLanguages = await getActiveLanguages();
    const languageId = pickLanguageId(activeLanguages, language);

    if (!languageId) {
      throw new Error(`Unsupported language: ${language}`);
    }

    const stdin = normalizeStdin(testCases);

    const response = await axios.post(
      `${JUDGE0_BASE_URL}/submissions/?base64_encoded=false&wait=true`,
      {
        source_code: code,
        language_id: languageId,
        stdin,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data || {};
    const statusId = data.status?.id || null;

    return {
      success: true,
      output: data.stdout || "",
      error: data.stderr || "",
      compileOutput: data.compile_output || "",
      executionTime: data.time || "",
      memory: data.memory || 0,
      status: data.status || null,
      accepted: statusId === 3,
      raw: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data || error.message,
    };
  }
};

module.exports = executeCode;