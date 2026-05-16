import { useState } from "react";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";

import { useSnooker } from "@/context/SnookerContext";
import { GameModeType, Player } from "@/types";

export type GameFlowScreen =
  | "menu"
  | "selectMode"
  | "selectPlayers"
  | "playing"
  | "finished";

export const useGameFlow = () => {
  const { t } = useTranslation();
  const {
    players,
    currentGame,
    createGame,
    setCurrentGame,
    pauseGame,
    resumeGame,
    getPausedGames,
  } = useSnooker();

  const [screen, setScreen] = useState<GameFlowScreen>("menu");
  const [selectedPlayer1, setSelectedPlayer1] = useState<Player | null>(null);
  const [selectedPlayer2, setSelectedPlayer2] = useState<Player | null>(null);
  const [gameMode, setGameMode] = useState<GameModeType>("normal");
  const [timePerTurn, setTimePerTurn] = useState(60);

  const resetSelection = () => {
    setSelectedPlayer1(null);
    setSelectedPlayer2(null);
    setGameMode("normal");
    setTimePerTurn(60);
  };

  const goToMenu = () => setScreen("menu");

  const handleNewGame = () => {
    resetSelection();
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
    if (!selectedPlayer1 || !selectedPlayer2) return;

    await createGame(
      selectedPlayer1.id,
      selectedPlayer2.id,
      selectedPlayer1.id,
      gameMode,
      timePerTurn,
    );
    setScreen("playing");
  };

  const handleResumeGame = () => {
    if (currentGame?.status === "in-progress") {
      setScreen("playing");
    }
  };

  const handlePauseGame = async (gameWithFrame: Parameters<typeof pauseGame>[0]) => {
    await pauseGame(gameWithFrame);
    setScreen("menu");
  };

  const handleResumePausedGame = async (gameId: string) => {
    await resumeGame(gameId);
    setScreen("playing");
  };

  const handleBackToMenu = async () => {
    if (currentGame?.status === "in-progress") {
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

  const handleFinishPlaying = () => setScreen("finished");

  const handleFinishAndLeave = async () => {
    await setCurrentGame(null);
    setScreen("menu");
  };

  return {
    screen,
    players,
    currentGame,
    selectedPlayer1,
    selectedPlayer2,
    pausedGames: getPausedGames(),
    setSelectedPlayer1,
    setSelectedPlayer2,
    goToMenu,
    handleNewGame,
    handleSelectMode,
    handleSelectPlayer,
    handleStartGame,
    handleResumeGame,
    handlePauseGame,
    handleResumePausedGame,
    handleBackToMenu,
    handleFinishPlaying,
    handleFinishAndLeave,
  };
};
