import * as React from "react";
import { useTranslation } from "react-i18next";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import { GameScreen } from "@/screens/GameScreen";
import { RootStackParamList } from "@/types/navigation";
import { colors } from "@/theme";

import { PlayersStack } from "./PlayersStack";

const Tab = createBottomTabNavigator();
const GameStackNavigator = createNativeStackNavigator<RootStackParamList>();

const GameStack = () => (
  <GameStackNavigator.Navigator screenOptions={{ headerShown: false }}>
    <GameStackNavigator.Screen name="Game" component={GameScreen} />
  </GameStackNavigator.Navigator>
);

export const TabNavigator = () => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName="Players"
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.white,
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
