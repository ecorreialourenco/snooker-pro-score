import { BallType, SnookerCalculator } from "@/utils/SnookerCalculator";
import { FrameState, Game, GameRound } from "@/types";

import { COLOR_SEQUENCE } from "./frameState";

export type ShotFeedback = {
  points: number;
  scoringPlayer: "player1" | "player2";
  isFoul: boolean;
};

export type ApplyShotResult = {
  game: Game;
  frameState: FrameState;
  feedback: ShotFeedback;
  gameComplete: boolean;
};

const createRound = (
  game: Game,
  ballType: BallType | null,
  points: number,
  penalty: number,
): GameRound => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  playerId: game.currentPlayerId,
  ballNumber: ballType,
  points,
  penalty,
});

const isFoulShot = (
  ballType: BallType | null,
  frameState: FrameState,
): boolean => {
  if (ballType === null) return true;
  if (frameState.target === "red" && ballType !== "red") return true;
  if (
    frameState.target === "sequence" &&
    ballType !== COLOR_SEQUENCE[frameState.sequenceIndex]
  ) {
    return true;
  }
  return false;
};

export const isBallDisabled = (
  frameState: FrameState,
  ballType: BallType,
): boolean => {
  if (ballType === "red" && frameState.redsLeft === 0) return true;
  if (ballType !== "red" && frameState.pocketedColors.includes(ballType)) {
    return true;
  }
  return false;
};

export const switchPlayer = (game: Game): Game => {
  const currentPlayerIsP1 = game.currentPlayerId === game.player1Id;
  return {
    ...game,
    currentPlayerId: currentPlayerIsP1 ? game.player2Id : game.player1Id,
  };
};

export const applyShot = (
  game: Game,
  frameState: FrameState,
  ballType: BallType | null,
): ApplyShotResult => {
  const currentPlayerIsP1 = game.currentPlayerId === game.player1Id;
  const scoringPlayer: "player1" | "player2" = currentPlayerIsP1
    ? "player1"
    : "player2";
  let updatedGame = { ...game };
  let nextFrameState: FrameState = {
    ...frameState,
    pocketedColors: [...frameState.pocketedColors],
  };
  let gameComplete = false;

  if (isFoulShot(ballType, frameState)) {
    const penalty = Math.max(
      4,
      ballType ? SnookerCalculator.getBallPoints(ballType) : 4,
    );

    if (currentPlayerIsP1) updatedGame.player2Score += penalty;
    else updatedGame.player1Score += penalty;

    updatedGame.currentPlayerId = currentPlayerIsP1
      ? game.player2Id
      : game.player1Id;

    if (nextFrameState.redsLeft > 0) {
      nextFrameState.target = "red";
    }

    updatedGame.rounds = [
      ...updatedGame.rounds,
      createRound(game, ballType, 0, penalty),
    ];

    return {
      game: updatedGame,
      frameState: nextFrameState,
      feedback: { points: penalty, scoringPlayer, isFoul: true },
      gameComplete: false,
    };
  }

  const points = SnookerCalculator.getBallPoints(ballType!);
  if (currentPlayerIsP1) updatedGame.player1Score += points;
  else updatedGame.player2Score += points;

  if (
    frameState.target === "sequence" &&
    ballType !== "red" &&
    ballType !== null
  ) {
    nextFrameState.pocketedColors = [...nextFrameState.pocketedColors, ballType];
  }

  if (ballType === "red") {
    nextFrameState.redsLeft -= 1;
    nextFrameState.target = "color";
  } else if (frameState.target === "color") {
    nextFrameState.target =
      nextFrameState.redsLeft > 0 ? "red" : "sequence";
    if (nextFrameState.redsLeft === 0) {
      nextFrameState.sequenceIndex = 0;
    }
  } else if (frameState.target === "sequence") {
    if (nextFrameState.sequenceIndex < COLOR_SEQUENCE.length - 1) {
      nextFrameState.sequenceIndex += 1;
    } else {
      gameComplete = true;
    }
  }

  updatedGame.rounds = [
    ...updatedGame.rounds,
    createRound(game, ballType, points, 0),
  ];

  return {
    game: updatedGame,
    frameState: nextFrameState,
    feedback: { points, scoringPlayer, isFoul: false },
    gameComplete,
  };
};
