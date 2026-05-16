import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PlayerCard({
  name,
  score,
  isActive = false,
  isFinished = false,
}: {
  name: string | undefined;
  score: number;
  isActive: boolean;
  isFinished?: boolean;
}) {
  return (
    <View
      style={[
        styles.scoreCard,
        isActive && !isFinished && styles.activeCard,
        isActive && isFinished && styles.finishedWinnerCard,
      ]}
    >
      <Text style={styles.playerNameScore}>{name}</Text>
      <Text style={styles.scoreValue}>{score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scoreCard: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    borderColor: "#FFD700",
    borderWidth: 1,
  },
  activeCard: { borderColor: "#FFD700", backgroundColor: "#0A2A12" },
  playerNameScore: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  scoreValue: {
    color: "#FFD700",
    fontSize: 32,
    fontWeight: "bold",
  },
  finishedWinnerCard: {
    backgroundColor: "cyan",
    borderColor: "#FFD700",
  },
});
