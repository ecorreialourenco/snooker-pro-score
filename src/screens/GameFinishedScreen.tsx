import React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ScoreCard from "@/components/ScoreCard";
import { useSnooker } from "@/context/SnookerContext";
import { Game } from "@/types";
import { applyGameResultToPlayer, finalizeGame } from "@/utils/playerStats";
import { colors, sharedStyles } from "@/theme";

type GameFinishedScreenProps = {
  game: Game;
  onBackToMenu: () => void;
};

export const GameFinishedScreen = ({
  game,
  onBackToMenu,
}: GameFinishedScreenProps) => {
  const { t } = useTranslation();
  const { players, updateGame, updatePlayer } = useSnooker();
  const player1 = players.find((p) => p.id === game.player1Id);
  const player2 = players.find((p) => p.id === game.player2Id);

  const handleFinishGame = async () => {
    if (player1) {
      await updatePlayer(
        applyGameResultToPlayer(player1, game.player1Score, game.player2Score),
      );
    }
    if (player2) {
      await updatePlayer(
        applyGameResultToPlayer(player2, game.player2Score, game.player1Score),
      );
    }

    await updateGame(finalizeGame(game));
    onBackToMenu();
  };

  const winner =
    game.player1Score > game.player2Score ? player1?.name : player2?.name;
  const isDraw = game.player1Score === game.player2Score;

  return (
    <View style={styles.container}>
      <Text style={sharedStyles.title}>{t("game.finished")}</Text>

      <ScoreCard
        player1={player1}
        player2={player2}
        game={game}
        isFinished={true}
      />

      <View style={styles.resultContainer}>
        {isDraw ? (
          <Text style={styles.drawText}>{t("game.draw_text")}</Text>
        ) : (
          <Text style={styles.winnerText}>
            {winner} {t("game.won")}
          </Text>
        )}
      </View>

      <Pressable style={sharedStyles.primaryButton} onPress={handleFinishGame}>
        <Text style={sharedStyles.primaryButtonText}>{t("game.save")}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.flatten([sharedStyles.screen]),
    paddingVertical: 15,
  },
  resultContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  winnerText: {
    color: colors.gold,
    fontSize: 28,
    fontWeight: "bold",
  },
  drawText: {
    color: colors.white,
    fontSize: 28,
    fontWeight: "bold",
  },
});
