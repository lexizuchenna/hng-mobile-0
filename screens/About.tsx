import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/Header";
import SectionHeader from "@/components/SectionHeader";
import { useMainContext } from "@/providers";

export default function About() {
  const { appTheme } = useMainContext();

  const sect = { text: "About", span: "Me" };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: appTheme.secondaryBg }}>
        <Header />
        <SectionHeader {...sect} />
        <View style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1, marginBottom: 84 }}>
            <Text
              style={[
                styles.text,
                {
                  color: appTheme.primaryText,
                  backgroundColor: appTheme.primaryBg,
                },
              ]}
            >
              A seasoned{" "}
              <Text style={{ color: appTheme.accent }}>
                Full-stack Developer
              </Text>{" "}
              with over 6 years of hands-on experience in building robust web
              applications. My journey began with{" "}
              <Text style={{ color: appTheme.accent }}>
                HTML, CSS, JavaScript and Typescript
              </Text>
              , where I honed my skills over the course of 4 years, mastering
              the art of crafting intuitive and engaging user interfaces.
            </Text>

            <Text
              style={[
                styles.text,
                {
                  color: appTheme.primaryText,
                  backgroundColor: appTheme.primaryBg,
                },
              ]}
            >
              💻 For the past 3 years, I've delved deep into the world of modern
              web development, specializing in{" "}
              <Text style={{ color: appTheme.accent }}>
                ReactJS, React Native, Next.js, and Node.js (Express).
              </Text>{" "}
              Whether it's crafting dynamic front-end experiences with React or
              architecting scalable back-end solutions with Node.js, I thrive on
              the challenges that come with building cutting-edge applications.
            </Text>

            <Text
              style={[
                styles.text,
                {
                  color: appTheme.primaryText,
                  backgroundColor: appTheme.primaryBg,
                },
              ]}
            >
              In addition to my front-end and back-end expertise, I bring
              extensive experience in database management. Over the years, I've
              worked extensively with{" "}
              <Text style={{ color: appTheme.accent }}>MongoDB</Text>,
              leveraging its flexibility and scalability to handle vast amounts
              of data efficiently. I've also dived into{" "}
              <Text style={{ color: appTheme.accent }}>MySQL</Text>, where I've
              quickly adapted and applied my knowledge to build robust
              relational database solutions.
            </Text>
            <Text
              style={[
                styles.text,
                {
                  color: appTheme.primaryText,
                  backgroundColor: appTheme.primaryBg,
                },
              ]}
            >
              🚀 What sets me apart is my passion for crafting elegant solutions
              that not only meet but exceed user expectations. I thrive in
              collaborative environments, where I can leverage my technical
              expertise to drive innovation and deliver exceptional results.
            </Text>
            <Text
              style={[
                styles.text,
                {
                  color: appTheme.primaryText,
                  backgroundColor: appTheme.primaryBg,
                },
              ]}
            >
              Let's connect and discuss how we can bring your next project to
              life!
            </Text>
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
    marginVertical: 8,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 8,
    fontFamily: "medium",
    lineHeight: 30,
  },
});
