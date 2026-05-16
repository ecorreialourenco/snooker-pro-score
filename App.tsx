import * as React from "react";
import "intl-pluralrules"; // Polyfill for Intl.PluralRules
import { I18nextProvider, useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import { SnookerProvider } from "./src/context/SnookerContext";
import i18n from "./src/i18n/config";
import { GameScreen } from "./src/screens/GameScreen";
import HomeScreen from "./src/screens/HomeScreen";
import PlayerDetailScreen from "./src/screens/PlayerDetailScreen";
import { PlayersScreen } from "./src/screens/PlayersScreen";
import { RootStackParamList } from "./src/types/navigation";
import { BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR } from "./src/colorPallet";
import "./src/i18n/config";

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const PlayersStack = () => {
  const { t } = useTranslation();

  return (
    <RootStack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: BACKGROUND_COLOR,
        },
        headerTitleStyle: {
          color: TEXT_COLOR,
        },
      }}
    >
      <RootStack.Screen
        name="PlayersList"
        component={PlayersScreen}
        options={{
          headerTitle: t("navigation.players"),
        }}
      />
      <RootStack.Screen
        name="PlayerDetails"
        component={PlayerDetailScreen}
        options={{
          headerTitle: t("navigation.playerDetails"),
        }}
      />
    </RootStack.Navigator>
  );
};

const GameStack = () => (
  <RootStack.Navigator screenOptions={{ headerShown: false }}>
    <RootStack.Screen name="Game" component={GameScreen} />
  </RootStack.Navigator>
);

const MyTabs = () => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName="Players"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: BACKGROUND_COLOR,
        },
        tabBarActiveTintColor: "#FFD700",
        tabBarInactiveTintColor: "#FFFFFF",
      }}
    >
      <Tab.Screen
        name="Players"
        component={PlayersStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={size} />
          ),
          tabBarLabel: t("navigation.players"),
        }}
      />
      <Tab.Screen
        name="GameMode"
        component={GameStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bowling-ball" color={color} size={size} />
          ),
          tabBarLabel: t("navigation.game"),
        }}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => (
  <RootStack.Navigator screenOptions={{ headerShown: false }}>
    <RootStack.Screen name="HomeStack" component={HomeScreen} />
    <RootStack.Screen name="MainApp" component={MyTabs} />
  </RootStack.Navigator>
);

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <SnookerProvider>
        <SafeAreaProvider>
          <View style={styles.container}>
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </View>
        </SafeAreaProvider>
      </SnookerProvider>
    </I18nextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 20,
    borderColor: BORDER_COLOR,
    borderStyle: "solid",
    borderRadius: 40,
    overflow: "hidden",
  },
});
