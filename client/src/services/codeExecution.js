import api from "../config/api";

export async function executeCode(code, languageId, stdin = "") {
  const response = await api.post(
    "/submissions?base64_encoded=false&wait=true",
    {
      source_code: code,
      language_id: languageId,
      stdin,
    }
  );

  return response.data;
}