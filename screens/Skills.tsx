import { Image } from "expo-image";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/Header";
import SectionHeader from "@/components/SectionHeader";
import { SKILL_DATA } from "@/constants";
import { useMainContext } from "@/providers";

export default function Skills() {
  const { appTheme } = useMainContext();

  const sect = { text: "My", span: "Skills" };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: appTheme.secondaryBg }}>
        <Header />
        <SectionHeader {...sect} />
        <View style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1, marginBottom: 84 }}>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {SKILL_DATA.map(({ image, title }) => (
                <View
                  style={[
                    styles.skillCard,
                    { backgroundColor: appTheme.primaryBg },
                  ]}
                  key={title}
                >
                  <View
                    style={{
                      width: 70,
                      height: 70,
                      backgroundColor: appTheme.primaryText,
                      borderRadius: "100%",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Image
                      source={image}
                      style={{ height: 50, width: 50 }}
                      contentFit="contain"
                      transition={1000}
                    />
                  </View>
                  <Text
                    style={{
                      color: appTheme.primaryText,
                      fontSize: 18,
                      fontFamily: "semi-bold",
                      textAlign: "center",
                      marginTop: 10,
                    }}
                  >
                    {title}
                  </Text>
                </View>
              ))}
            </View>
            <View
              style={{
                marginVertical: 8,
                marginHorizontal: 10,
                padding: 10,
                borderRadius: 8,
                backgroundColor: appTheme.primaryBg,
              }}
            >
              <Text
                style={[
                  styles.text,
                  {
                    color: appTheme.primaryText,
                  },
                ]}
              >
                I specialize in full-stack web development using{" "}
                <Text style={{ color: appTheme.accent }}>
                  JavaScript and TypeScript
                </Text>
                , with strong proficiency in ReactJS and NextJS for creating
                fast, responsive, and user-friendly interfaces. My backend
                experience with NodeJS and MongoDB allows me to build efficient
                APIs and scalable server applications. I also maintain a solid
                grasp of HTML5 and CSS, ensuring visually appealing and
                accessible designs that meet modern web standards.
              </Text>
            </View>
          </ScrollView>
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
    marginVertical: 10,
  },
  text: {
    fontSize: 20,
    fontFamily: "medium",
    lineHeight: 30,
  },
  skillCard: {
    marginVertical: 8,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 8,
  },
});
