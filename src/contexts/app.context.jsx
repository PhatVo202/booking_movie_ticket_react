import { createContext, useState } from "react";
import { getAccessTokenLocalStorages } from "../utils/auth";

const DEFAULT_VALUE = {
  isAuthenticated: Boolean(getAccessTokenLocalStorages()),
  setIsAuthenticated: () => null,
};

export const AppContext = createContext(DEFAULT_VALUE);

export const ContextProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    DEFAULT_VALUE.isAuthenticated
  );
  console.log("isAuthenticated", isAuthenticated);
  return (
    <AppContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AppContext.Provider>
  );
};
