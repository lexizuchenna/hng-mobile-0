import { Dimensions } from "react-native";

export const COLORS = {
  light: {
    primaryBg: "#FFFFFF",
    secondaryBg: "#F7F8FA",
    primaryText: "#1A1A1A",
    secondaryText: "#6B6B6B",
    accent: "#007AFF",
  },

  dark: {
    primaryBg: "#0E1113",
    secondaryBg: "#1A1D20",
    primaryText: "#F5F6F8",
    secondaryText: "#A0A4A8",
    accent: "#4DA3FF",
  },
};

export const SKILL_DATA = [
  {
    image: require("../assets/images/js.png"),
    title: "Javascript",
  },
  {
    image: require("../assets/images/node.png"),
    title: "NodeJS",
  },
  {
    image: require("../assets/images/html.png"),
    title: "HTML5",
  },
  {
    image: require("../assets/images/ts.png"),
    title: "Typescript",
  },
  {
    image: require("../assets/images/next.svg"),
    title: "NextJS",
  },
  {
    image: require("../assets/images/css.png"),
    title: "CSS",
  },
  {
    image: require("../assets/images/mongo.png"),
    title: "MongoDB",
  },
  {
    image: require("../assets/images/react.png"),
    title: "ReactJS",
  },
];

export const SIZES = {
  height: Dimensions.get("window").height,
  width: Dimensions.get("window").width,
};
