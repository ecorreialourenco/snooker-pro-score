import React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ScoreCard from "../components/ScoreCard";
import { useSnooker } from "../context/SnookerContext";
import { BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR } from "../colorPallet";
import { Game } from "../types";

export const GameFinishedScreen = ({
  game,
  onBackToMenu,
}: {
  game: Game;
  onBackToMenu: () => void;
}) => {
  const { t } = useTranslation();
  const { players, updateGame, updatePlayer } = useSnooker();
  const player1 = players.find((p) => p.id === game.player1Id);
  const player2 = players.find((p) => p.id === game.player2Id);

  const handleFinishGame = async () => {
    const updatedGame = { ...game };
    updatedGame.status = "completed";
    updatedGame.completedAt = new Date().toISOString();

    if (player1) {
      const updatedPlayer1 = { ...player1 };
      updatedPlayer1.gamesPlayed += 1;
      updatedPlayer1.totalScore += game.player1Score;
      updatedPlayer1.rank =
        updatedPlayer1.totalScore / updatedPlayer1.gamesPlayed;
      if (game.player1Score > game.player2Score) {
        updatedPlayer1.wins += 1;
      }
      await updatePlayer(updatedPlayer1);
    }

    if (player2) {
      const updatedPlayer2 = { ...player2 };
      updatedPlayer2.gamesPlayed += 1;
      updatedPlayer2.totalScore += game.player2Score;
      updatedPlayer2.rank =
        updatedPlayer2.totalScore / updatedPlayer2.gamesPlayed;
      if (game.player2Score > game.player1Score) {
        updatedPlayer2.wins += 1;
      }
      await updatePlayer(updatedPlayer2);
    }

    await updateGame(updatedGame);
    onBackToMenu();
  };

  const winner =
    game.player1Score > game.player2Score ? player1?.name : player2?.name;
  const isDraw = game.player1Score === game.player2Score;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("game.finished")}</Text>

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

      <Pressable style={styles.button} onPress={handleFinishGame}>
        <Text style={styles.buttonText}>{t("game.save")}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    color: TEXT_COLOR,
    fontSize: 24,
    fontFamily: "Courier New",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  button: {
    padding: 20,
    borderColor: BORDER_COLOR,
    borderStyle: "solid",
    borderRadius: 40,
    backgroundColor: "red",
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },
  resultContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  winnerText: {
    color: "#FFD700",
    fontSize: 28,
    fontWeight: "bold",
  },
  drawText: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
  },
});
