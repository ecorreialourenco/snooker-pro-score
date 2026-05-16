import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { TEXT_COLOR } from "../../colorPallet";

type Props = {
  title: string;
  value: string | number;
};

const PlayerStatCard = ({ title, value }: Props) => {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statLabel}>{title}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
};

export default PlayerStatCard;

const styles = StyleSheet.create({
  statCard: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    borderColor: "#FFD700",
    borderWidth: 1,
  },
  statLabel: {
    color: "#FFD700",
    fontSize: 12,
    marginBottom: 5,
  },
  statValue: {
    color: TEXT_COLOR,
    fontSize: 20,
    fontWeight: "bold",
  },
});
