import { createContext, useEffect, useState } from "react";

export const MainContext = createContext();

function ModeContext({ children }) {
  let storedMode = localStorage.getItem("mode") || "light";
  let [mode, setMode] = useState(storedMode);
  useEffect(() => {
      localStorage.setItem("mode", mode);
  }, [mode]);
  return (
    <MainContext.Provider value={{ mode, setMode }}>
      {children}
    </MainContext.Provider>
  );
}

export default ModeContext;
