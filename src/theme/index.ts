import { StyleSheet } from "react-native";

import {
  BACKGROUND_COLOR,
  BORDER_COLOR,
  TEXT_COLOR,
} from "../colorPallet";

export { BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR };

export const colors = {
  background: BACKGROUND_COLOR,
  border: BORDER_COLOR,
  text: TEXT_COLOR,
  gold: "#FFD700",
  darkCard: "#1a1a1a",
  danger: "#8B0000",
  dangerBright: "red",
  warning: "#FF8C00",
  disabled: "#666",
  white: "#FFFFFF",
  black: "#000000",
} as const;

export const spacing = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 20,
  xl: 55,
} as const;

export const typography = {
  title: {
    fontSize: 24,
    fontFamily: "Courier New",
    fontWeight: "bold" as const,
  },
  body: {
    fontSize: 14,
  },
  button: {
    fontSize: 18,
    fontWeight: "bold" as const,
  },
};

export const sharedStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  title: {
    color: colors.text,
    textAlign: "center",
    marginBottom: spacing.lg,
    ...typography.title,
  },
  primaryButton: {
    padding: spacing.lg,
    borderColor: colors.border,
    borderStyle: "solid",
    borderRadius: 40,
    backgroundColor: colors.dangerBright,
    alignItems: "center",
  },
  primaryButtonText: {
    color: colors.black,
    ...typography.button,
  },
  goldButton: {
    padding: spacing.md,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: colors.gold,
  },
  goldButtonText: {
    color: colors.black,
    fontWeight: "bold",
    fontSize: 13,
  },
  card: {
    backgroundColor: colors.darkCard,
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderColor: colors.gold,
    borderWidth: 2,
    alignItems: "center",
  },
});
