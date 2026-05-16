import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { GameModeType } from "@/types";

import GameModeButton from "../GameModeButton/GameModeButton";
import { BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR } from "@/colorPallet";

type Props = {
  handleSelectMode: (mode: GameModeType) => void;
  onCancel: () => void;
};

const GameMode = ({ handleSelectMode, onCancel }: Props) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("game.selectMode")}</Text>
      <View style={styles.modeSelectionContainer}>
        <GameModeButton
          title={t("game.modes.normal.title")}
          description={t("game.modes.normal.description")}
          onPress={() => handleSelectMode("normal")}
        />
        <GameModeButton
          title={t("game.modes.timed.title")}
          description={t("game.modes.timed.description")}
          onPress={() => handleSelectMode("timed")}
        />
      </View>
      <Pressable style={styles.modeCancelButton} onPress={onCancel}>
        <Text style={styles.buttonText}>{t("common.cancel")}</Text>
      </Pressable>
    </View>
  );
};

export default GameMode;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 55,
  },
  title: {
    color: TEXT_COLOR,
    fontSize: 24,
    fontFamily: "Courier New",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  modeSelectionContainer: {
    gap: 20,
    marginBottom: 30,
  },
  buttonText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },
  modeCancelButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderColor: BORDER_COLOR,
    borderStyle: "solid",
    borderRadius: 20,
    backgroundColor: "#8B0000",
    alignItems: "center",
    alignSelf: "center",
  },
});
