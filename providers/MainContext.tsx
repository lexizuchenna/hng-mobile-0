import { createContext, ReactNode, useContext } from "react";

import { COLORS } from "@/constants";

const Context = createContext<MainContextType | null>(null);

type MainContextProps = {
  children: ReactNode;

  settings: settingsType | undefined;
  setSettings: React.Dispatch<React.SetStateAction<settingsType | undefined>>;

  colorScheme: "dark" | "light" | null | undefined;
};

export function MainContext({
  children,
  settings,
  setSettings,
  colorScheme,
}: MainContextProps) {
  const userColor =
    settings?.appearance === "system"
      ? colorScheme ?? "light"
      : settings?.appearance ?? "light";

  const appTheme = COLORS[userColor];

  const value = {
    appTheme,
    colorScheme: userColor,
    setSettings,
  };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useMainContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      "useMainContext must be used within a MainContext Provider"
    );
  }

  return context;
};
