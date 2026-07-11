import { createContext, useContext, useState } from "react";

const CodeContext = createContext();

export function CodeProvider({ children }) {
  const [code, setCode] = useState("");

  const [language, setLanguage] = useState(62);

  const [output, setOutput] = useState("");

  const [isRunning, setIsRunning] = useState(false);

  return (
    <CodeContext.Provider
      value={{
        code,
        setCode,

        language,
        setLanguage,

        output,
        setOutput,

        isRunning,
        setIsRunning,
      }}
    >
      {children}
    </CodeContext.Provider>
  );
}

export function useCode() {
  return useContext(CodeContext);
}