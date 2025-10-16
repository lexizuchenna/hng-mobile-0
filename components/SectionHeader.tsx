import { Text, View } from "react-native";

import { useMainContext } from "@/providers";

export default function SectionHeader({
  span,
  text,
}: {
  text: string;
  span: string;
}) {
  const { appTheme } = useMainContext();
  return (
    <View
      style={{
        backgroundColor: appTheme.primaryBg,
        borderRadius: 5,
        marginHorizontal: 10,
        padding: 15,
        marginVertical: 10,
      }}
    >
      <Text
        style={{
          color: appTheme.secondaryText,
          fontSize: 28,
          fontFamily: "bold",
          marginTop: 5,
          textAlign: "center",
        }}
      >
        {text} <Text style={{ color: appTheme.accent }}>{span}</Text>
      </Text>
    </View>
  );
}
