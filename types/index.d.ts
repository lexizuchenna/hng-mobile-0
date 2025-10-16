export {};

declare global {
  type themeColors = {
    light: {
      primaryBg: string;
      secondaryBg: string;
      primaryText: string;
      secondaryText: string;
      accent: string;
    };

    dark: {
      primaryBg: string;
      secondaryBg: string;
      primaryText: string;
      secondaryText: string;
      accent: string;
    };
  };

  type MainContextType = {
    appTheme: {
      primaryBg: string;
      secondaryBg: string;
      primaryText: string;
      secondaryText: string;
      accent: string;
    };

    colorScheme: "dark" | "light";
    setSettings: React.Dispatch<React.SetStateAction<settingsType | undefined>>;
  };

  type ToastContextType = {
    showToast: (
      message: string,
      type?: "info" | "error" | "success" | "warning"
    ) => void;
  };

  type settingsType = {
    appearance: "system" | "light" | "dark";
  };

  type ScreenNames = "home" | "about" | "skills" | "contact";

  type MainNavigationIcons =
    | "home"
    | "home-outline"
    | "person"
    | "person-outline"
    | "at-circle"
    | "at-circle-outline"
    | "construct"
    | "construct-outline";

  type RootStackParamList = {
    home: undefined;
    about: undefined;
    skills: undefined;
    contact: undefined;
    "main-navigation": undefined;
  };
}
