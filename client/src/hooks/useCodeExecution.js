import { executeCode } from "../services/codeExecution";
import { useCode } from "../contexts/CodeContext";

export default function useCodeExecution() {
  const {
    code,
    language,
    setOutput,
    isRunning,
    setIsRunning,
  } = useCode();

  async function runCode() {
    if (!code.trim()) {
      setOutput("Please write some code first.");
      return;
    }

    try {
      setIsRunning(true);
      setOutput("Running...");

      const result = await executeCode(code, language);

      if (result.stdout) {
        setOutput(result.stdout);
      } else if (result.compile_output) {
        setOutput(result.compile_output);
      } else if (result.stderr) {
        setOutput(result.stderr);
      } else {
        setOutput("Execution completed.");
      }
    } catch (error) {
      console.error(error);
      setOutput("Failed to execute code.");
    } finally {
      setIsRunning(false);
    }
  }

  return {
    runCode,
    isRunning,
  };
}