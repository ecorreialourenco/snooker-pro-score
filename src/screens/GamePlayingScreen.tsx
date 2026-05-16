import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Alert,
} from "react-native";
import {
  BallType,
  RED_BALL_COUNT,
  SnookerCalculator,
} from "../utils/SnookerCalculator";
import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { FloatingPoints } from "../components/FloatingPoints";
import ScoreCard from "../components/ScoreCard";
import { useSnooker } from "../context/SnookerContext";
import { BACKGROUND_COLOR, TEXT_COLOR } from "../colorPallet";
import { Game } from "../types";

export const GamePlayingScreen = ({
  game,
  onFinish,
  onBack,
  onPause,
}: {
  game: Game;
  onFinish: () => Promise<void> | void;
  onBack: () => Promise<void> | void;
  onPause: () => Promise<void> | void;
}) => {
  const { t } = useTranslation();
  const { players, updateGame } = useSnooker();
  const [redsLeft, setRedsLeft] = useState(RED_BALL_COUNT);
  const [target, setTarget] = useState<"red" | "color" | "sequence">("red");
  const [sequenceIndex, setSequenceIndex] = useState(0); // 0 = Amarela, 1 = Verde...
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [lastPointsPlayer, setLastPointsPlayer] = useState<
    "player1" | "player2" | null
  >(null);
  const [lastPointsIsFoul, setLastPointsIsFoul] = useState(false);
  const [pocketedColors, setPocketedColors] = useState<Set<BallType>>(
    new Set(),
  );
  const colorOrder: BallType[] = [
    "yellow",
    "green",
    "brown",
    "blue",
    "pink",
    "black",
  ];

  const [timeLeft, setTimeLeft] = useState<number>(game.timePerTurn || 60);
  const [timerKey, setTimerKey] = useState<string>(
    game.id + game.currentPlayerId,
  );
  const clearPointsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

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
          // Tempo acabou - marcar como falta automática
          handleBallSelected(null);
          return game.timePerTurn || 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [game.gameMode, game.currentPlayerId, game.timePerTurn]);

  // Reset timer quando o turno muda
  useEffect(() => {
    const newKey = game.id + game.currentPlayerId;
    if (newKey !== timerKey) {
      setTimerKey(newKey);
      setTimeLeft(game.timePerTurn || 60);
    }
  }, [game.currentPlayerId, game.id]);

  const player1 = players.find((p) => p.id === game.player1Id);
  const player2 = players.find((p) => p.id === game.player2Id);
  const allBalls = SnookerCalculator.getAllBalls();

  const pointsOnTable = SnookerCalculator.calculatePointsOnTable(
    redsLeft,
    target,
    target === "sequence" ? sequenceIndex : 0,
  );

  const isBallDisabled = (type: BallType) => {
    if (type === "red" && redsLeft === 0) return true;
    if (type !== "red" && pocketedColors.has(type)) return true;

    return false;
  };

  const handleBallSelected = async (ballType: BallType | null) => {
    const updatedGame = { ...game };
    const currentPlayerIsP1 = game.currentPlayerId === game.player1Id;

    let isFoul = false;

    if (ballType === null) {
      isFoul = true;
    } else {
      if (target === "red" && ballType !== "red") isFoul = true;
      if (target === "sequence" && ballType !== colorOrder[sequenceIndex])
        isFoul = true;
    }

    if (isFoul) {
      const penalty = Math.max(
        4,
        ballType ? SnookerCalculator.getBallPoints(ballType) : 4,
      );
      if (currentPlayerIsP1) updatedGame.player2Score += penalty;
      else updatedGame.player1Score += penalty;
      setLastPoints(penalty);
      setLastPointsIsFoul(true);
      setLastPointsPlayer(currentPlayerIsP1 ? "player1" : "player2");

      updatedGame.currentPlayerId = currentPlayerIsP1
        ? game.player2Id
        : game.player1Id;

      if (redsLeft > 0) setTarget("red");
    } else {
      const points = SnookerCalculator.getBallPoints(ballType!);
      if (currentPlayerIsP1) updatedGame.player1Score += points;
      else updatedGame.player2Score += points;
      setLastPoints(points);
      setLastPointsIsFoul(false);
      setLastPointsPlayer(currentPlayerIsP1 ? "player1" : "player2");

      if (target === "sequence" && ballType !== "red" && ballType !== null) {
        setPocketedColors((prev) => new Set(prev).add(ballType));
      }

      if (ballType === "red") {
        setRedsLeft((prev) => prev - 1);
        setTarget("color");
      } else if (target === "color") {
        setTarget(redsLeft > 0 ? "red" : "sequence");
        if (redsLeft === 0) setSequenceIndex(0);
      } else if (target === "sequence") {
        // AVANÇA A SEQUÊNCIA
        if (sequenceIndex < colorOrder.length - 1) {
          setSequenceIndex((prev) => prev + 1);
        } else {
          Alert.alert(t("game.finishGame"), t("game.allBallsPocketed"));
          onFinish();
        }
      }
    }

    if (clearPointsTimeoutRef.current) {
      clearTimeout(clearPointsTimeoutRef.current);
    }
    clearPointsTimeoutRef.current = setTimeout(() => {
      setLastPoints(null);
      setLastPointsPlayer(null);
      setLastPointsIsFoul(false);
      clearPointsTimeoutRef.current = null;
    }, 1500);

    await updateGame(updatedGame);
  };

  const swicthPlayer = async () => {
    const updatedGame = { ...game };
    const currentPlayerIsP1 = game.currentPlayerId === game.player1Id;

    updatedGame.currentPlayerId = currentPlayerIsP1
      ? game.player2Id
      : game.player1Id;

    await updateGame(updatedGame);
  };

  const getNextTarget = (target: "red" | "color" | "sequence"): string => {
    if (target === "red") {
      return t("game.colors.red");
    } else if (target === "color") {
      // When a red ball is just pocketed, any color can be played
      return t("game.colors.any");
    } else if (target === "sequence") {
      const colorMap: Record<BallType, string> = {
        red: t("game.colors.red"),
        yellow: t("game.colors.yellow"),
        green: t("game.colors.green"),
        brown: t("game.colors.brown"),
        blue: t("game.colors.blue"),
        pink: t("game.colors.pink"),
        black: t("game.colors.black"),
      };
      return colorMap[colorOrder[sequenceIndex]] || "DESCONHECIDA";
    }

    return t("game.colors.any");
  };

  const getCurrentPlayer = (): string => {
    const currentPlayerObj =
      game.currentPlayerId === game.player1Id ? player1 : player2;
    return (
      currentPlayerObj?.name ||
      (game.currentPlayerId === game.player1Id
        ? t("game.player1")
        : t("game.player2"))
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
        {lastPointsPlayer === "player1" && lastPoints !== null && (
          <View
            style={[styles.floatingPointsOverlay, styles.floatingPointsLeft]}
          >
            <FloatingPoints
              points={lastPoints}
              duration={1500}
              isFoul={lastPointsIsFoul}
            />
          </View>
        )}
        {lastPointsPlayer === "player2" && lastPoints !== null && (
          <View
            style={[styles.floatingPointsOverlay, styles.floatingPointsRight]}
          >
            <FloatingPoints
              points={lastPoints}
              duration={1500}
              isFoul={lastPointsIsFoul}
            />
          </View>
        )}
        {lastPointsIsFoul &&
          lastPointsPlayer === "player1" &&
          lastPoints !== null && (
            <View
              style={[styles.floatingPointsOverlay, styles.floatingPointsRight]}
            >
              <FloatingPoints
                points={lastPoints}
                duration={1500}
                isFoul={false}
              />
            </View>
          )}
        {lastPointsIsFoul &&
          lastPointsPlayer === "player2" &&
          lastPoints !== null && (
            <View
              style={[styles.floatingPointsOverlay, styles.floatingPointsLeft]}
            >
              <FloatingPoints
                points={lastPoints}
                duration={1500}
                isFoul={false}
              />
            </View>
          )}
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
        {t("game.currentPlayer")}: {getCurrentPlayer()}
      </Text>
      <Text style={styles.infoText}>
        {t("game.nextBall")}: {getNextTarget(target)}
      </Text>
      <Text style={styles.infoText}>
        {t("game.ballsRemaining")}: {redsLeft}
      </Text>

      <View style={styles.infoBoard}>
        <Text style={styles.pointsOnTableText}>
          {t("game.pointsOnTable")}: {pointsOnTable}
        </Text>
      </View>

      <View style={styles.ballsGrid}>
        {allBalls.map((ball) => {
          const disabled = isBallDisabled(ball.type);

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
                  ball.type === "black" && { color: "white" },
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

      <Pressable style={styles.endRoundButton} onPress={swicthPlayer}>
        <Text style={styles.endRoundText}>{t("game.endRound")}</Text>
      </Pressable>

      <Pressable style={styles.pauseButton} onPress={onPause}>
        <Text style={styles.pauseText}>{t("game.pause")}</Text>
      </Pressable>

      <Pressable style={styles.endGameButton} onPress={onFinish}>
        <Text style={styles.endGameText}>{t("game.endGame")}</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND_COLOR, padding: 12 },
  scoreCardContainer: {
    position: "relative",
    marginBottom: 12,
  },
  floatingPointsOverlay: {
    position: "absolute",
    top: 0,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  floatingPointsLeft: {
    left: 0,
    width: "50%",
  },
  floatingPointsRight: {
    right: 0,
    width: "50%",
  },
  infoText: {
    color: "#FFD700",
    textAlign: "center",
    marginBottom: 6,
    fontWeight: "bold",
    fontSize: 13,
  },
  ballsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 12,
  },
  ballButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  disabledBall: {
    opacity: 0.4,
    borderColor: "#666",
  },
  ballText: { fontWeight: "bold", fontSize: 18 },
  foulButton: {
    backgroundColor: "#8B0000",
    width: "100%",
    borderRadius: 10,
    height: 50,
  },
  foulText: { color: "white", fontWeight: "bold" },
  finishButton: {
    backgroundColor: "#FFD700",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  finishButtonText: { color: "#000", fontWeight: "bold", fontSize: 13 },
  endRoundButton: {
    backgroundColor: "#FFD700",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  endRoundText: { color: "#000", fontWeight: "bold", fontSize: 13 },
  pauseButton: {
    backgroundColor: "#FF8C00",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  pauseText: { color: "#FFF", fontWeight: "bold", fontSize: 13 },
  endGameButton: {
    backgroundColor: "#8B0000",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  endGameText: { color: "#FFD700", fontWeight: "bold", fontSize: 13 },

  infoBoard: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  pointsOnTableText: {
    color: "#FFD700",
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
    borderColor: "#FFD700",
  },
  timerWarning: {
    backgroundColor: "rgba(139,0,0,0.6)",
    borderColor: "#FF4444",
  },
  timerText: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Courier New",
  },
});
