import React from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

import PlayerCard from "./Player/PlayerCard";
import { TEXT_COLOR } from "../colorPallet";
import { Game, Player } from "../types";

type Props = {
  player1: Player | undefined;
  player2: Player | undefined;
  game: Game;
  isFinished?: boolean;
};

const ScoreCard = ({ player1, player2, game, isFinished }: Props) => {
  const { t } = useTranslation();

  return (
    <View style={styles.scoreboard}>
      <PlayerCard
        name={player1?.name}
        score={game.player1Score}
        isActive={
          isFinished
            ? game.player1Score > game.player2Score
            : game.currentPlayerId === player1?.id
        }
        isFinished={isFinished}
      />
      <Text style={styles.vs}>{t("common.vs")}</Text>
      <PlayerCard
        name={player2?.name}
        score={game.player2Score}
        isActive={
          isFinished
            ? game.player2Score > game.player1Score
            : game.currentPlayerId === player2?.id
        }
        isFinished={isFinished}
      />
    </View>
  );
};

export default ScoreCard;

const styles = StyleSheet.create({
  scoreboard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  vs: { color: TEXT_COLOR, marginHorizontal: 10, fontWeight: "bold" },
});
