import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { TEXT_COLOR } from "@/colorPallet";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  title: string;
  description: string;
  onPress: () => void;
};

const GameModeButton = ({ title, description, onPress }: Props) => (
  <Pressable style={styles.modeCard} onPress={onPress}>
    <Ionicons name="play-circle-outline" size={34} color={TEXT_COLOR} />
    <Text style={styles.modeTitle}>{title}</Text>
    <Text style={styles.modeDescription}>{description}</Text>
  </Pressable>
);

export default GameModeButton;

const styles = StyleSheet.create({
  modeCard: {
    backgroundColor: "#1a1a1a",
    borderColor: "#FFD700",
    borderWidth: 2,
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  modeTitle: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  modeDescription: {
    color: TEXT_COLOR,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
});
