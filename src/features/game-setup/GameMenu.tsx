import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { Game, Player } from "@/types";
import { colors, sharedStyles, spacing } from "@/theme";

type GameMenuProps = {
  players: Player[];
  currentGame: Game | null;
  pausedGames: Game[];
  onNewGame: () => void;
  onResumeGame: () => void;
  onResumePausedGame: (gameId: string) => void;
};

export const GameMenu = ({
  players,
  currentGame,
  pausedGames,
  onNewGame,
  onResumeGame,
  onResumePausedGame,
}: GameMenuProps) => {
  const { t } = useTranslation();

  return (
    <View style={sharedStyles.screen}>
      <Text style={sharedStyles.title}>{t("home.title")}</Text>

      <View style={styles.buttonsContainer}>
        <Pressable style={sharedStyles.primaryButton} onPress={onNewGame}>
          <Text style={sharedStyles.primaryButtonText}>{t("game.newGame")}</Text>
        </Pressable>

        {currentGame?.status === "in-progress" && (
          <Pressable style={sharedStyles.primaryButton} onPress={onResumeGame}>
            <Text style={sharedStyles.primaryButtonText}>
              {t("game.resumeGame")}
            </Text>
          </Pressable>
        )}

        {pausedGames.length > 0 && (
          <View>
            <Text style={styles.pausedGamesTitle}>{t("game.pausedGames")}</Text>
            <FlatList
              data={pausedGames}
              renderItem={({ item }) => {
                const p1 = players.find((p) => p.id === item.player1Id);
                const p2 = players.find((p) => p.id === item.player2Id);
                return (
                  <Pressable
                    style={sharedStyles.card}
                    onPress={() => onResumePausedGame(item.id)}
                  >
                    <Text style={styles.pausedGameText}>
                      {p1?.name || t("game.player1")} {t("common.vs")}{" "}
                      {p2?.name || t("game.player2")}
                    </Text>
                    <Text style={styles.pausedGameScore}>
                      {item.player1Score} - {item.player2Score}
                    </Text>
                  </Pressable>
                );
              }}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonsContainer: {
    flex: 1,
    justifyContent: "center",
    gap: spacing.lg,
  },
  pausedGamesTitle: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "bold",
    marginTop: spacing.lg,
    marginBottom: 10,
    textAlign: "center",
  },
  pausedGameText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
  },
  pausedGameScore: {
    color: colors.gold,
    fontSize: 16,
    fontWeight: "bold",
  },
});
