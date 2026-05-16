import * as React from "react";
import { useTranslation } from "react-i18next";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { PlayersScreen } from "@/screens/PlayersScreen";
import PlayerDetailScreen from "@/screens/PlayerDetailScreen";
import { RootStackParamList } from "@/types/navigation";
import { colors } from "@/theme";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const PlayersStack = () => {
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: { color: colors.text },
      }}
    >
      <Stack.Screen
        name="PlayersList"
        component={PlayersScreen}
        options={{ headerTitle: t("navigation.players") }}
      />
      <Stack.Screen
        name="PlayerDetails"
        component={PlayerDetailScreen}
        options={{ headerTitle: t("navigation.playerDetails") }}
      />
    </Stack.Navigator>
  );
};
