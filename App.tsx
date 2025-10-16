import {
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_600SemiBold,
  Roboto_700Bold,
  Roboto_800ExtraBold,
} from "@expo-google-fonts/roboto";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as Font from "expo-font";
import * as SecureStore from "expo-secure-store";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";
import { Appearance } from "react-native";

import { MainContext, ToastProvider } from "@/providers";

import MainNavigation from "@/navigations/MainNavigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [settings, setSettings] = useState<settingsType | undefined>(undefined);
  const [colorScheme, setColorScheme] = useState(Appearance.getColorScheme());

  SplashScreen.preventAutoHideAsync();

  const [fontsLoaded] = Font.useFonts({
    regular: Roboto_400Regular,
    medium: Roboto_500Medium,
    "semi-bold": Roboto_600SemiBold,
    bold: Roboto_700Bold,
    "extra-bold": Roboto_800ExtraBold,
  });

  const prepareApp = useCallback(async () => {
    try {
      if (!fontsLoaded) return;

      const storedSettings = await SecureStore.getItemAsync("settings");

      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      } else {
        const defaultSetting: settingsType = {
          appearance: "system",
        };
        setSettings(defaultSetting);
        await SecureStore.setItemAsync(
          "settings",
          JSON.stringify(defaultSetting)
        );
      }

      await SplashScreen.hideAsync();
    } catch (err) {
      console.error("App init failed: ", err);
    }
  }, [fontsLoaded]);

  useEffect(() => {
    const colorListener = Appearance.addChangeListener(({ colorScheme }) =>
      setColorScheme(colorScheme)
    );

    prepareApp();

    return () => {
      colorListener.remove();
    };
  }, [prepareApp]);

  return (
    <ToastProvider>
      <MainContext
        settings={settings}
        setSettings={setSettings}
        colorScheme={colorScheme}
      >
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="main-navigation"
              component={MainNavigation}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </MainContext>
    </ToastProvider>
  );
}
