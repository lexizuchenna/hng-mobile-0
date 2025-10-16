import { Ionicons } from "@expo/vector-icons";
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { Fragment } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useMainContext } from "@/providers/MainContext";
import * as Screens from "@/screens";

const TABS = [
  {
    name: "home",
    component: Screens.Home,
    focused: "home",
    idle: "home-outline",
  },
  {
    name: "about",
    component: Screens.About,
    focused: "person",
    idle: "person-outline",
  },
  {
    name: "skills",
    component: Screens.Skills,
    focused: "construct",
    idle: "construct-outline",
  },
  {
    name: "contact",
    component: Screens.Contact,
    focused: "at-circle",
    idle: "at-circle-outline",
  },
];

const Tab = createBottomTabNavigator();

export default function MainNavigation() {
  const { appTheme } = useMainContext();

  const tabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => (
    <View style={[styles.tabBar, { backgroundColor: appTheme.primaryBg }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];

        const focused = state.index === index;

        const screenName = route.name as ScreenNames;
        const Icon =
          options.tabBarIcon &&
          options.tabBarIcon({
            focused,
            color: focused ? appTheme.accent : appTheme.primaryText,
            size: 28,
          });

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(screenName)}
            style={{
              alignItems: "center",
              justifyContent: "center",
              height: 75,
            }}
          >
            {Icon}
            <Text
              style={{
                color: focused ? appTheme.accent : appTheme.primaryText,
                textTransform: "capitalize",
              }}
            >
              {screenName}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <Fragment>
      <StatusBar backgroundColor={appTheme.secondaryBg} />
      <Tab.Navigator
        initialRouteName="home"
        screenOptions={{
          tabBarHideOnKeyboard: true,
        }}
        tabBar={tabBar}
        backBehavior="history"
      >
        {TABS.map((tab, index) => (
          <Tab.Screen
            name={tab.name}
            component={tab.component}
            options={{
              tabBarIcon: (props) => {
                return (
                  <Ionicons
                    name={
                      props.focused
                        ? (tab.focused as MainNavigationIcons)
                        : (tab.idle as MainNavigationIcons)
                    }
                    {...props}
                  />
                );
              },
              headerShown: false,
            }}
            key={index + 40}
          />
        ))}
      </Tab.Navigator>
    </Fragment>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 10,
    position: "absolute",
    right: 0,
    left: 0,
    bottom: 0,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
});
