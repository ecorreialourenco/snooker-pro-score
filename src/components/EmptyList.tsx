import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { TEXT_COLOR } from "../colorPallet";

const EmptyList = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t("players.noPlayers")}</Text>
      <Text style={styles.emptySubText}>{t("players.addFirstPlayer")}</Text>
    </View>
  );
};

export default EmptyList;

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyText: {
    color: TEXT_COLOR,
    fontSize: 18,
    marginBottom: 10,
  },
  emptySubText: {
    color: "#888",
    fontSize: 14,
  },
});
