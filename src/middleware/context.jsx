import { createContext, useState } from "react";

export const AuthContext = createContext();

function ContextProvider({ children }) {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <AuthContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </AuthContext.Provider>
  );
}

export default ContextProvider;