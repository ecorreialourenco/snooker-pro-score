import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import PlayerStatCard from "../components/Player/PlayerStatCard";
import { useSnooker } from "../context/SnookerContext";
import { PlayerDetailsProps } from "../types/navigation";
import { BACKGROUND_COLOR, TEXT_COLOR } from "../colorPallet";
import { Player, Game } from "../types";

export default function PlayerDetailScreen({ route }: PlayerDetailsProps) {
  const { t } = useTranslation();
  const { getPlayerById, getPlayerGames } = useSnooker();
  const [player, setPlayer] = useState<Player | undefined>();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  const playerId = route.params?.id;

  useEffect(() => {
    if (playerId) {
      const foundPlayer = getPlayerById(playerId);
      const playerGames = getPlayerGames(playerId);

      setPlayer(foundPlayer);
      setGames(playerGames);
      setLoading(false);
    }
  }, [playerId]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  if (!player) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{t("playerDetail.notFound")}</Text>
      </View>
    );
  }

  const GameItem = ({ item }: { item: Game }) => {
    const isPlayer1 = item.player1Id === playerId;
    const playerScore = isPlayer1 ? item.player1Score : item.player2Score;
    const opponentScore = isPlayer1 ? item.player2Score : item.player1Score;

    return (
      <View style={styles.gameRow}>
        <View style={styles.gameInfo}>
          <Text style={styles.gameDate}>
            {new Date(item.createdAt).toLocaleDateString("pt-PT")}
          </Text>
          <Text style={styles.gameStatus}>
            {item.status === "completed"
              ? t("playerDetail.complete")
              : t("playerDetail.inProgress")}
          </Text>
        </View>
        <View style={styles.scoreSection}>
          <Text style={styles.scoreText}>{playerScore}</Text>
          <Text style={styles.scoreVs}>{t("common.vs")}</Text>
          <Text style={styles.scoreText}>{opponentScore}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.playerNameSection}>
          <Text style={styles.playerName}>{player.name}</Text>
        </View>
        <View style={styles.statsContainer}>
          <PlayerStatCard title={t("playerDetail.rank")} value={player.rank} />
          <PlayerStatCard
            title={t("playerDetail.games")}
            value={player.gamesPlayed}
          />
          <PlayerStatCard title={t("playerDetail.wins")} value={player.wins} />
          <PlayerStatCard
            title={t("playerDetail.totalScore")}
            value={player.totalScore}
          />
        </View>
      </View>

      <View style={styles.gamesSection}>
        <Text style={styles.sectionTitle}>{t("playerDetail.gameHistory")}</Text>
        {games.length === 0 ? (
          <View style={styles.emptyStateContainer}>
            <Text style={styles.emptyStateIcon}>🎯</Text>
            <Text style={styles.emptyStateText}>
              {t("playerDetail.noGames")}
            </Text>
            <Text style={styles.emptyStateSubtext}>
              {t("playerDetail.startPlayingMessage")}
            </Text>
          </View>
        ) : (
          <FlatList
            data={games}
            renderItem={({ item }) => <GameItem item={item} />}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#FFD700",
  },
  playerNameSection: {
    marginBottom: 15,
  },
  playerName: {
    color: TEXT_COLOR,
    fontSize: 28,
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },

  gamesSection: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  sectionTitle: {
    color: TEXT_COLOR,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  gameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#FFD700",
  },
  gameInfo: {
    flex: 1,
  },
  gameDate: {
    color: TEXT_COLOR,
    fontSize: 14,
    fontWeight: "bold",
  },
  gameStatus: {
    color: "#888",
    fontSize: 12,
    marginTop: 3,
  },
  scoreSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  scoreText: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    minWidth: 30,
    textAlign: "center",
  },
  scoreVs: {
    color: "#888",
    fontSize: 12,
  },
  errorText: {
    color: TEXT_COLOR,
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyStateIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyStateText: {
    color: TEXT_COLOR,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
  },
  emptyStateSubtext: {
    color: "#888",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  emptyText: {
    color: "#888",
    fontSize: 14,
    textAlign: "center",
    marginTop: 20,
  },
});
