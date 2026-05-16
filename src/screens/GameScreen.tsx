import {
  Pressable,
  StyleSheet,
  Text,
  View,
  FlatList,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import GameMode from "@/components/Game/GameMode/GameMode";

import { useSnooker } from "../context/SnookerContext";
import { BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR } from "../colorPallet";
import { GameModeType, Player } from "../types";
import { GameFinishedScreen } from "./GameFinishedScreen";
import { GamePlayingScreen } from "./GamePlayingScreen";

export const GameScreen = () => {
  const { t } = useTranslation();
  const {
    players,
    currentGame,
    createGame,
    setCurrentGame,
    pauseGame,
    getPausedGames,
  } = useSnooker();
  const [screen, setScreen] = useState<
    "menu" | "selectMode" | "selectPlayers" | "playing" | "finished"
  >("menu");
  const [selectedPlayer1, setSelectedPlayer1] = useState<Player | null>(null);
  const [selectedPlayer2, setSelectedPlayer2] = useState<Player | null>(null);
  const [gameMode, setGameMode] = useState<GameModeType>("normal");
  const [timePerTurn, setTimePerTurn] = useState<number>(60);

  const handleNewGame = () => {
    setSelectedPlayer1(null);
    setSelectedPlayer2(null);
    setGameMode("normal");
    setTimePerTurn(60);
    setScreen("selectMode");
  };

  const handleSelectMode = (mode: GameModeType) => {
    setGameMode(mode);
    setScreen("selectPlayers");
  };

  const handleSelectPlayer = (player: Player) => {
    if (!selectedPlayer1) {
      setSelectedPlayer1(player);
    } else if (!selectedPlayer2 && player.id !== selectedPlayer1.id) {
      setSelectedPlayer2(player);
    }
  };

  const handleStartGame = async () => {
    if (selectedPlayer1 && selectedPlayer2) {
      await createGame(
        selectedPlayer1.id,
        selectedPlayer2.id,
        selectedPlayer1.id,
        gameMode,
        timePerTurn,
      );
      setScreen("playing");
    }
  };

  const handleResumeGame = () => {
    if (currentGame) {
      setScreen("playing");
    }
  };

  const handlePauseGame = async () => {
    if (currentGame) {
      await pauseGame(currentGame);
      setScreen("menu");
    }
  };

  const handleResumePausedGame = async (gameId: string) => {
    await setCurrentGame(gameId);
    setScreen("playing");
  };

  const handleBackToMenu = async () => {
    if (currentGame && currentGame.status === "in-progress") {
      Alert.alert(t("common.confirm"), t("game.confirmEnd"), [
        { text: t("common.cancel"), onPress: () => {} },
        {
          text: t("game.abandon"),
          onPress: async () => {
            await setCurrentGame(null);
            setScreen("menu");
          },
        },
      ]);
    } else {
      setScreen("menu");
    }
  };

  if (screen === "menu") {
    const pausedGames = getPausedGames();

    return (
      <View style={styles.container}>
        <Text style={styles.title}>{t("home.title")}</Text>

        <View style={styles.buttonsContainer}>
          <Pressable style={styles.button} onPress={handleNewGame}>
            <Text style={styles.buttonText}>{t("game.newGame")}</Text>
          </Pressable>

          {currentGame && currentGame.status === "in-progress" && (
            <Pressable style={styles.button} onPress={handleResumeGame}>
              <Text style={styles.buttonText}>{t("game.resumeGame")}</Text>
            </Pressable>
          )}

          {pausedGames.length > 0 && (
            <View>
              <Text style={styles.pausedGamesTitle}>
                {t("game.pausedGames")}
              </Text>
              <FlatList
                data={pausedGames}
                renderItem={({ item }) => {
                  const p1 = players.find((p) => p.id === item.player1Id);
                  const p2 = players.find((p) => p.id === item.player2Id);
                  return (
                    <Pressable
                      style={styles.pausedGameCard}
                      onPress={() => handleResumePausedGame(item.id)}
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
  }

  if (screen === "selectMode") {
    return (
      <GameMode
        handleSelectMode={handleSelectMode}
        onCancel={() => setScreen("menu")}
      />
    );
  }

  if (screen === "selectPlayers") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{t("game.selectPlayers")}</Text>

        <View style={styles.playersSelectionContainer}>
          <View style={styles.selectionColumn}>
            <Text style={styles.columnTitle}>{t("game.player1")}</Text>
            {selectedPlayer1 ? (
              <View style={styles.selectedPlayerCard}>
                <Text style={styles.selectedPlayerName}>
                  {selectedPlayer1.name}
                </Text>
                <Pressable
                  onPress={() => setSelectedPlayer1(null)}
                  style={styles.removeButton}
                >
                  <Text style={styles.removeButtonText}>
                    {t("common.delete")}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <FlatList
                data={players}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.playerOption}
                    onPress={() => handleSelectPlayer(item)}
                  >
                    <Text style={styles.playerOptionText}>{item.name}</Text>
                  </Pressable>
                )}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            )}
          </View>

          <View style={styles.vsContainer}>
            <Text style={styles.vsText}>{t("common.vs")}</Text>
          </View>

          <View style={styles.selectionColumn}>
            <Text style={styles.columnTitle}>{t("game.player2")}</Text>
            {selectedPlayer2 ? (
              <View style={styles.selectedPlayerCard}>
                <Text style={styles.selectedPlayerName}>
                  {selectedPlayer2.name}
                </Text>
                <Pressable
                  onPress={() => setSelectedPlayer2(null)}
                  style={styles.removeButton}
                >
                  <Text style={styles.removeButtonText}>
                    {t("common.delete")}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <FlatList
                data={players.filter((p) => p.id !== selectedPlayer1?.id)}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.playerOption}
                    onPress={() => handleSelectPlayer(item)}
                  >
                    <Text style={styles.playerOptionText}>{item.name}</Text>
                  </Pressable>
                )}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            )}
          </View>
        </View>

        <View style={styles.actionButtonsContainer}>
          <Pressable
            style={styles.cancelButton}
            onPress={() => setScreen("menu")}
          >
            <Text style={styles.buttonText}>{t("common.cancel")}</Text>
          </Pressable>
          <Pressable
            style={[
              styles.button,
              !(selectedPlayer1 && selectedPlayer2) && styles.disabledButton,
            ]}
            onPress={handleStartGame}
            disabled={!(selectedPlayer1 && selectedPlayer2)}
          >
            <Text style={styles.buttonText}>{t("game.startGame")}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (screen === "playing" && currentGame) {
    return (
      <GamePlayingScreen
        game={currentGame}
        onFinish={() => setScreen("finished")}
        onBack={handleBackToMenu}
        onPause={handlePauseGame}
      />
    );
  }

  if (screen === "finished" && currentGame) {
    return (
      <GameFinishedScreen
        game={currentGame}
        onBackToMenu={() => {
          setCurrentGame(null);
          setScreen("menu");
        }}
      />
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 55,
  },
  title: {
    color: TEXT_COLOR,
    fontSize: 24,
    fontFamily: "Courier New",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: "center",
    gap: 20,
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
  cancelButton: {
    flex: 1,
    padding: 15,
    borderColor: BORDER_COLOR,
    borderStyle: "solid",
    borderRadius: 40,
    backgroundColor: "#8B0000",
    alignItems: "center",
    justifyContent: "center",
  },

  disabledButton: {
    backgroundColor: "#666",
    opacity: 0.5,
  },
  playersSelectionContainer: {
    flexDirection: "row",
    flex: 1,
    gap: 10,
    marginBottom: 20,
  },
  selectionColumn: {
    flex: 1,
  },
  columnTitle: {
    color: TEXT_COLOR,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  playerOption: {
    backgroundColor: "#1a1a1a",
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderColor: "#FFD700",
    borderWidth: 1,
  },
  playerOptionText: {
    color: TEXT_COLOR,
    fontSize: 14,
  },
  selectedPlayerCard: {
    backgroundColor: "#FFD700",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedPlayerName: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  removeButton: {
    backgroundColor: "#8B0000",
    padding: 8,
    borderRadius: 5,
    alignItems: "center",
  },
  removeButtonText: {
    color: TEXT_COLOR,
    fontSize: 12,
    fontWeight: "bold",
  },
  vsContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 0.3,
  },
  vsText: {
    color: "#FFD700",
    fontSize: 20,
    fontWeight: "bold",
  },
  actionButtonsContainer: {
    flexDirection: "row",
    gap: 10,
  },

  pausedGamesTitle: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    textAlign: "center",
  },
  pausedGameCard: {
    backgroundColor: "#1a1a1a",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderColor: "#FFD700",
    borderWidth: 2,
    alignItems: "center",
  },
  pausedGameText: {
    color: TEXT_COLOR,
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
  },
  pausedGameScore: {
    color: "#FFD700",
    fontSize: 16,
    fontWeight: "bold",
  },
});
