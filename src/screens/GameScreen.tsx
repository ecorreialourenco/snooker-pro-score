import React from "react";

import GameMode from "@/components/Game/GameMode/GameMode";
import { GameMenu, PlayerPicker, useGameFlow } from "@/features/game-setup";

import { GameFinishedScreen } from "./GameFinishedScreen";
import { GamePlayingScreen } from "./GamePlayingScreen";

export const GameScreen = () => {
  const flow = useGameFlow();

  if (flow.screen === "menu") {
    return (
      <GameMenu
        players={flow.players}
        currentGame={flow.currentGame}
        pausedGames={flow.pausedGames}
        onNewGame={flow.handleNewGame}
        onResumeGame={flow.handleResumeGame}
        onResumePausedGame={flow.handleResumePausedGame}
      />
    );
  }

  if (flow.screen === "selectMode") {
    return (
      <GameMode
        handleSelectMode={flow.handleSelectMode}
        onCancel={flow.goToMenu}
      />
    );
  }

  if (flow.screen === "selectPlayers") {
    return (
      <PlayerPicker
        players={flow.players}
        selectedPlayer1={flow.selectedPlayer1}
        selectedPlayer2={flow.selectedPlayer2}
        onSelectPlayer={flow.handleSelectPlayer}
        onClearPlayer1={() => flow.setSelectedPlayer1(null)}
        onClearPlayer2={() => flow.setSelectedPlayer2(null)}
        onCancel={flow.goToMenu}
        onStart={flow.handleStartGame}
      />
    );
  }

  if (flow.screen === "playing" && flow.currentGame) {
    return (
      <GamePlayingScreen
        game={flow.currentGame}
        onFinish={flow.handleFinishPlaying}
        onBack={flow.handleBackToMenu}
        onPause={flow.handlePauseGame}
      />
    );
  }

  if (flow.screen === "finished" && flow.currentGame) {
    return (
      <GameFinishedScreen
        game={flow.currentGame}
        onBackToMenu={flow.handleFinishAndLeave}
      />
    );
  }

  return null;
};
