import React from "react";
import { useTranslation } from "react-i18next";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";

import { useSnooker } from "../context/SnookerContext";
import { TEXT_COLOR, BACKGROUND_COLOR, BORDER_COLOR } from "../colorPallet";

export const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const { setLanguage } = useSnooker();

  const handleLanguageChange = async (lang: string) => {
    await i18n.changeLanguage(lang);
    await setLanguage(lang);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          i18n.language === "en-GB" && styles.activeButton,
        ]}
        onPress={() => handleLanguageChange("en-GB")}
      >
        <Text
          style={[
            styles.buttonText,
            i18n.language === "en-GB" && styles.activeText,
          ]}
        >
          EN
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          i18n.language === "pt-PT" && styles.activeButton,
        ]}
        onPress={() => handleLanguageChange("pt-PT")}
      >
        <Text
          style={[
            styles.buttonText,
            i18n.language === "pt-PT" && styles.activeText,
          ]}
        >
          PT
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    margin: 8,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: BACKGROUND_COLOR,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
  },
  activeButton: {
    backgroundColor: "#FFD700",
    borderColor: "#FFD700",
  },
  buttonText: {
    color: TEXT_COLOR,
    fontSize: 12,
    fontWeight: "600",
  },
  activeText: {
    color: BACKGROUND_COLOR,
  },
});
