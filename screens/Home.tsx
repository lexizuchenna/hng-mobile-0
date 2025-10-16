import Header from "@/components/Header";
import { SIZES } from "@/constants";
import { useMainContext } from "@/providers";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { appTheme } = useMainContext();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: appTheme.secondaryBg }}>
        <Header />
        <View
          style={[
            { backgroundColor: appTheme.primaryBg },
            styles.textContainer,
          ]}
        >
          <Text
            style={{
              color: appTheme.secondaryText,
              fontSize: 18,
              fontFamily: "semi-bold",
            }}
          >
            Hello there,
          </Text>
          <Text
            style={{
              color: appTheme.primaryText,
              fontSize: 28,
              fontFamily: "bold",
              marginTop: 5,
            }}
          >
            I am Alexander Ukwueze
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Image
            source={require("../assets/images/profile.png")}
            contentFit="cover"
            style={{ width: SIZES.width, flex: 1 }}
            transition={1000}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  textContainer: {
    borderRadius: 5,
    marginHorizontal: 10,
    padding: 15,
    marginTop: 10,
  },
});
