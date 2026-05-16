import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Alert,
} from "react-native";
import { useTranslation } from "react-i18next";

import { FloatingPoints } from "@/components/FloatingPoints";
import ScoreCard from "@/components/ScoreCard";
import { useSnooker } from "@/context/SnookerContext";
import {
  applyShot,
  COLOR_SEQUENCE,
  getFrameState,
  isBallDisabled,
  switchPlayer,
  withFrameState,
} from "@/features/game-play";
import { BallType, SnookerCalculator } from "@/utils/SnookerCalculator";
import { Game } from "@/types";
import { colors, spacing } from "@/theme";
import type { ShotFeedback } from "@/features/game-play/GameEngine";

type GamePlayingScreenProps = {
  game: Game;
  onFinish: () => Promise<void> | void;
  onBack: () => Promise<void> | void;
  onPause: (game: Game) => Promise<void> | void;
};

const POINTS_FEEDBACK_MS = 1500;

export const GamePlayingScreen = ({
  game,
  onFinish,
  onBack,
  onPause,
}: GamePlayingScreenProps) => {
  const { t } = useTranslation();
  const { players, updateGame } = useSnooker();
  const [frameState, setFrameState] = useState(() => getFrameState(game));
  const [lastFeedback, setLastFeedback] = useState<ShotFeedback | null>(null);
  const [timeLeft, setTimeLeft] = useState(game.timePerTurn || 60);
  const clearPointsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(() => {
    setFrameState(getFrameState(game));
  }, [game.id, game.frameState]);

  useEffect(() => {
    return () => {
      if (clearPointsTimeoutRef.current) {
        clearTimeout(clearPointsTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (game.gameMode !== "timed") return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          void handleBallSelected(null);
          return game.timePerTurn || 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [game.gameMode, game.currentPlayerId, game.timePerTurn]);

  useEffect(() => {
    setTimeLeft(game.timePerTurn || 60);
  }, [game.currentPlayerId, game.id, game.timePerTurn]);

  const showFeedback = useCallback((feedback: ShotFeedback) => {
    setLastFeedback(feedback);
    if (clearPointsTimeoutRef.current) {
      clearTimeout(clearPointsTimeoutRef.current);
    }
    clearPointsTimeoutRef.current = setTimeout(() => {
      setLastFeedback(null);
      clearPointsTimeoutRef.current = null;
    }, POINTS_FEEDBACK_MS);
  }, []);

  const persistGame = async (updatedGame: Game, nextFrameState: typeof frameState) => {
    const gameWithFrame = withFrameState(updatedGame, nextFrameState);
    setFrameState(nextFrameState);
    await updateGame(gameWithFrame);
  };

  const handleBallSelected = async (ballType: BallType | null) => {
    const result = applyShot(game, frameState, ballType);
    showFeedback(result.feedback);

    if (result.gameComplete) {
      Alert.alert(t("game.finishGame"), t("game.allBallsPocketed"));
      onFinish();
    }

    await persistGame(result.game, result.frameState);
  };

  const handleSwitchPlayer = async () => {
    const updatedGame = switchPlayer(game);
    await persistGame(updatedGame, frameState);
  };

  const handlePause = async () => {
    await onPause(withFrameState(game, frameState));
  };

  const player1 = players.find((p) => p.id === game.player1Id);
  const player2 = players.find((p) => p.id === game.player2Id);
  const allBalls = SnookerCalculator.getAllBalls();

  const pointsOnTable = SnookerCalculator.calculatePointsOnTable(
    frameState.redsLeft,
    frameState.target,
    frameState.target === "sequence" ? frameState.sequenceIndex : 0,
  );

  const getNextTargetLabel = (): string => {
    if (frameState.target === "red") return t("game.colors.red");
    if (frameState.target === "color") return t("game.colors.any");
    const colorMap: Record<BallType, string> = {
      red: t("game.colors.red"),
      yellow: t("game.colors.yellow"),
      green: t("game.colors.green"),
      brown: t("game.colors.brown"),
      blue: t("game.colors.blue"),
      pink: t("game.colors.pink"),
      black: t("game.colors.black"),
    };
    return colorMap[COLOR_SEQUENCE[frameState.sequenceIndex]] ?? t("game.colors.any");
  };

  const getCurrentPlayerName = (): string => {
    const current =
      game.currentPlayerId === game.player1Id ? player1 : player2;
    return (
      current?.name ??
      (game.currentPlayerId === game.player1Id
        ? t("game.player1")
        : t("game.player2"))
    );
  };

  const renderFloatingPoints = (side: "player1" | "player2") => {
    if (!lastFeedback) return null;

    const opponent: "player1" | "player2" =
      lastFeedback.scoringPlayer === "player1" ? "player2" : "player1";

    const showFoulOnFouler =
      lastFeedback.isFoul && lastFeedback.scoringPlayer === side;
    const showPenaltyOnOpponent =
      lastFeedback.isFoul && opponent === side;

    if (!showFoulOnFouler && !showPenaltyOnOpponent) {
      if (lastFeedback.isFoul || lastFeedback.scoringPlayer !== side) {
        return null;
      }
    }

    return (
      <View
        style={[
          styles.floatingPointsOverlay,
          side === "player1"
            ? styles.floatingPointsLeft
            : styles.floatingPointsRight,
        ]}
      >
        <FloatingPoints
          points={lastFeedback.points}
          duration={POINTS_FEEDBACK_MS}
          isFoul={showFoulOnFouler}
        />
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.scoreCardContainer}>
        <ScoreCard
          player1={player1}
          player2={player2}
          game={game}
          isFinished={false}
        />
        {renderFloatingPoints("player1")}
        {renderFloatingPoints("player2")}
      </View>

      {game.gameMode === "timed" && (
        <View
          style={[styles.timerContainer, timeLeft <= 10 && styles.timerWarning]}
        >
          <Text style={styles.timerText}>
            {String(Math.floor(timeLeft / 60)).padStart(1, "0")}:
            {String(timeLeft % 60).padStart(2, "0")}
          </Text>
        </View>
      )}

      <Text style={styles.infoText}>
        {t("game.currentPlayer")}: {getCurrentPlayerName()}
      </Text>
      <Text style={styles.infoText}>
        {t("game.nextBall")}: {getNextTargetLabel()}
      </Text>
      <Text style={styles.infoText}>
        {t("game.ballsRemaining")}: {frameState.redsLeft}
      </Text>

      <View style={styles.infoBoard}>
        <Text style={styles.pointsOnTableText}>
          {t("game.pointsOnTable")}: {pointsOnTable}
        </Text>
      </View>

      <View style={styles.ballsGrid}>
        {allBalls.map((ball) => {
          const disabled = isBallDisabled(frameState, ball.type);
          return (
            <Pressable
              key={ball.type}
              disabled={disabled}
              style={[
                styles.ballButton,
                { backgroundColor: ball.color },
                disabled && styles.disabledBall,
              ]}
              onPress={() => handleBallSelected(ball.type)}
            >
              <Text
                style={[
                  styles.ballText,
                  ball.type === "black" && styles.blackBallText,
                ]}
              >
                {ball.value}
              </Text>
            </Pressable>
          );
        })}
        <Pressable
          style={[styles.ballButton, styles.foulButton]}
          onPress={() => handleBallSelected(null)}
        >
          <Text style={styles.foulText}>{t("game.foul")}</Text>
        </Pressable>
      </View>

      <Pressable style={styles.endRoundButton} onPress={handleSwitchPlayer}>
        <Text style={styles.endRoundText}>{t("game.endRound")}</Text>
      </Pressable>

      <Pressable style={styles.pauseButton} onPress={handlePause}>
        <Text style={styles.pauseText}>{t("game.pause")}</Text>
      </Pressable>

      <Pressable style={styles.endGameButton} onPress={onFinish}>
        <Text style={styles.endGameText}>{t("game.endGame")}</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  scoreCardContainer: {
    position: "relative",
    marginBottom: spacing.md,
  },
  floatingPointsOverlay: {
    position: "absolute",
    top: 0,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  floatingPointsLeft: { left: 0, width: "50%" },
  floatingPointsRight: { right: 0, width: "50%" },
  infoText: {
    color: colors.gold,
    textAlign: "center",
    marginBottom: spacing.xs,
    fontWeight: "bold",
    fontSize: 13,
  },
  ballsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: spacing.md,
  },
  ballButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.white,
  },
  disabledBall: { opacity: 0.4, borderColor: colors.disabled },
  ballText: { fontWeight: "bold", fontSize: 18 },
  blackBallText: { color: colors.white },
  foulButton: {
    backgroundColor: colors.danger,
    width: "100%",
    borderRadius: 10,
    height: 50,
  },
  foulText: { color: colors.white, fontWeight: "bold" },
  endRoundButton: {
    padding: spacing.md,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: spacing.sm,
    backgroundColor: colors.gold,
  },
  endRoundText: { color: colors.black, fontWeight: "bold", fontSize: 13 },
  pauseButton: {
    backgroundColor: colors.warning,
    padding: spacing.md,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  pauseText: { color: colors.white, fontWeight: "bold", fontSize: 13 },
  endGameButton: {
    backgroundColor: colors.danger,
    padding: spacing.md,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  endGameText: { color: colors.gold, fontWeight: "bold", fontSize: 13 },
  infoBoard: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: spacing.sm,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.gold,
  },
  pointsOnTableText: {
    color: colors.gold,
    fontSize: 14,
    fontWeight: "bold",
  },
  timerContainer: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.gold,
  },
  timerWarning: {
    backgroundColor: "rgba(139,0,0,0.6)",
    borderColor: "#FF4444",
  },
  timerText: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Courier New",
  },
});
