import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import {
  Clipboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/Header";
import SectionHeader from "@/components/SectionHeader";
import { SIZES } from "@/constants";
import { useMainContext } from "@/providers";
import { useToast } from "@/providers/ToastProvider";

type icons = "mail" | "call" | "logo-whatsapp";

export default function Contact() {
  const CONTACTS = [
    { icon: "mail", link: "mailto:contact@mail.lexiz.is-a.dev" },
    { icon: "call", link: "tel:+2347043696226" },
    { icon: "logo-whatsapp", link: "https://wa.me/+2347043696226" },
  ];
  const { appTheme } = useMainContext();
  const { showToast } = useToast();

  async function openLink(url: string) {
    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        showToast("This link is not supported on your device.", "error");
        if (url.startsWith("tel")) {
          Clipboard.setString("+2347043696226");
          setTimeout(() => {
            showToast("Phone Number copied to clipboard");
          }, 2500);
        }
      }
    } catch (error) {
      showToast("Something went wrong while opening the link.", "error");
    }
  }

  const sect = { text: "Contact", span: "Me" };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: appTheme.secondaryBg }}>
        <Header />
        <SectionHeader {...sect} />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            style={{ marginBottom: 84 }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginHorizontal: 10,
                marginTop: 15,
                backgroundColor: appTheme.primaryBg,
                padding: 15,
                borderRadius: 5,
              }}
            >
              {CONTACTS.map(({ icon, link }) => (
                <TouchableOpacity
                  key={icon}
                  style={{
                    backgroundColor: appTheme.primaryText,
                    justifyContent: "center",
                    alignItems: "center",
                    height: 50,
                    width: 50,
                    borderRadius: 8,
                  }}
                  onPress={() => openLink(link)}
                >
                  <Ionicons
                    name={icon as icons}
                    size={28}
                    color={appTheme.primaryBg}
                  />
                </TouchableOpacity>
              ))}
            </View>
            <View
              style={[
                styles.textContainer,
                {
                  backgroundColor: appTheme.primaryBg,
                  paddingVertical: 25,
                  marginTop: 15,
                  // flex: 1,
                },
              ]}
            >
              <Text
                style={{
                  color: appTheme.primaryText,
                  fontFamily: "bold",
                  fontSize: 18,
                  textAlign: "center",
                  marginBottom: 15,
                  lineHeight: 30,
                }}
              >
                You can send me a message using the contact form
              </Text>
              <TextInput
                placeholder="Name"
                placeholderTextColor={appTheme.secondaryText}
                style={{
                  color: appTheme.primaryBg,
                  backgroundColor: appTheme.primaryText,
                  width: SIZES.width - 50,
                  padding: 10,
                  borderRadius: 7,
                  fontFamily: "regular",
                  fontSize: 17,
                  marginBottom: 15,
                }}
              />
              <TextInput
                placeholder="Email"
                placeholderTextColor={appTheme.secondaryText}
                style={{
                  color: appTheme.primaryBg,
                  backgroundColor: appTheme.primaryText,
                  width: SIZES.width - 50,
                  padding: 10,
                  borderRadius: 7,
                  fontFamily: "regular",
                  fontSize: 17,
                  marginBottom: 15,
                }}
              />
              <TextInput
                placeholder="Message"
                placeholderTextColor={appTheme.secondaryText}
                style={{
                  color: appTheme.primaryBg,
                  backgroundColor: appTheme.primaryText,
                  width: SIZES.width - 50,
                  padding: 10,
                  borderRadius: 7,
                  fontFamily: "regular",
                  fontSize: 17,
                  marginBottom: 15,
                  height: 120,
                  textAlignVertical: "top",
                }}
                multiline={true}
                numberOfLines={4}
              />
              <TouchableOpacity
                style={{
                  backgroundColor: appTheme.accent,
                  width: SIZES.width - 50,
                  borderRadius: 5,
                  paddingVertical: 10,
                }}
              >
                <Text
                  style={{
                    fontFamily: "bold",
                    fontSize: 18,
                    textAlign: "center",
                    color: "#fff",
                  }}
                >
                  Submit
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  },
  scrollContent: { flexGrow: 1 },
});
