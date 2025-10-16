import { useMainContext } from "@/providers";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Header() {
  const { appTheme, colorScheme, setSettings } = useMainContext();
  return (
    <View
      style={{
        backgroundColor: appTheme.primaryBg,
        height: 65,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
      }}
    >
      <Text
        style={{
          color: appTheme.primaryText,
          fontFamily: "bold",
          fontSize: 25,
        }}
      >
        Alexander U.
      </Text>
      <TouchableOpacity
        onPress={() => {
          setSettings(() => ({
            appearance: colorScheme === "dark" ? "light" : "dark",
          }));
        }}
      >
        <Ionicons
          name={colorScheme === "light" ? "sunny" : "moon"}
          color={appTheme.primaryText}
          size={25}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});
