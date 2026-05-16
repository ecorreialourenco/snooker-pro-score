import * as React from "react";
import "intl-pluralrules";
import { I18nextProvider } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";

import { SnookerProvider } from "@/context/SnookerContext";
import i18n from "@/i18n/config";
import { RootNavigator } from "@/navigation";
import { BORDER_COLOR } from "@/theme";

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
