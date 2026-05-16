import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Animated, StyleSheet, Text } from "react-native";

interface FloatingPointsProps {
  points: number;
  duration?: number;
  isFoul?: boolean;
}

export const FloatingPoints = ({
  points,
  duration = 1500,
  isFoul = false,
}: FloatingPointsProps) => {
  const { t } = useTranslation();
  const translateY = React.useRef(new Animated.Value(0)).current;
  const opacity = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: duration,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: duration,
        useNativeDriver: true,
      }),
    ]).start();
  }, [points, duration]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      {isFoul ? (
        <Text style={styles.foulText}>{t("game.foul")}</Text>
      ) : (
        <Text style={styles.pointsText}>+{points}</Text>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 100,
  },
  pointsText: {
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    color: "#00FF00",
  },
  foulText: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FF4444",
  },
});
