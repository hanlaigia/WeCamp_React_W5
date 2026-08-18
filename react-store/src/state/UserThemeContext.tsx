import { createContext, useContext, useState } from "react";
import type React from "react";
import type { ThemeName, User } from "../types";

export interface UserThemeContextValue {
  user: User | null;
  theme: ThemeName;
  login: () => void;
  logout: () => void;
  toggleTheme: () => void;
}

const UserThemeContext = createContext<UserThemeContextValue | null>(null);

interface UserThemeProviderProps {
  children: React.ReactNode;
}

export const UserThemeProvider = ({
  children,
}: UserThemeProviderProps): React.JSX.Element => {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<ThemeName>("light");

  const login = (): void => {
    setUser({ name: "Jane Citizen" });
  };

  const logout = (): void => {
    setUser(null);
  };

  const toggleTheme = (): void => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  // value={null}
  return (
    <UserThemeContext.Provider
      value={{ user, theme, login, logout, toggleTheme }}
    >
      {children}
    </UserThemeContext.Provider>
  );
};

export const useUserTheme = (): UserThemeContextValue => {
  const context = useContext(UserThemeContext);
  if (!context) {
    throw new Error("useUserTheme must be used within UserThemeProvider");
  }
  return context;
};
