import { BallType } from "../utils/SnookerCalculator";

export type FrameTarget = "red" | "color" | "sequence";

export type FrameState = {
  redsLeft: number;
  target: FrameTarget;
  sequenceIndex: number;
  pocketedColors: BallType[];
};

export type Player = {
  id: string;
  name: string;
  rank: number;
  totalScore: number;
  gamesPlayed: number;
  wins: number;
};

export type GameRound = {
  id: string;
  playerId: string;
  ballNumber: BallType | null;
  points: number;
  penalty: number;
};

export type GameModeType = "normal" | "timed";

export type Game = {
  id: string;
  createdAt: string;
  completedAt?: string;
  player1Id: string;
  player2Id: string;
  startedById: string;
  player1Score: number;
  player2Score: number;
  rounds: GameRound[];
  status: "in-progress" | "completed" | "paused";
  currentPlayerId: string;
  gameMode: GameModeType;
  timePerTurn?: number;
  frameState?: FrameState;
};
