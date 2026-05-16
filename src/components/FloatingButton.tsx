import React from "react";
import { StyleSheet, Text, Pressable } from "react-native";

type Props = {
  text: string;
  onPress: () => void;
};

const FloatingButton = ({ text, onPress }: Props) => {
  return (
    <Pressable style={styles.floatingButton} onPress={onPress}>
      <Text style={styles.floatingButtonText}>{text}</Text>
    </Pressable>
  );
};

export default FloatingButton;

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFD700",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  floatingButtonText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#000",
  },
});
