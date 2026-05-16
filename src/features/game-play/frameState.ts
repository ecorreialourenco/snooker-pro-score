import { BallType, RED_BALL_COUNT } from "@/utils/SnookerCalculator";
import { FrameState, Game } from "@/types";

export const COLOR_SEQUENCE: BallType[] = [
  "yellow",
  "green",
  "brown",
  "blue",
  "pink",
  "black",
];

export const createInitialFrameState = (): FrameState => ({
  redsLeft: RED_BALL_COUNT,
  target: "red",
  sequenceIndex: 0,
  pocketedColors: [],
});

export const getFrameState = (game: Game): FrameState =>
  game.frameState ?? createInitialFrameState();

export const withFrameState = (game: Game, frameState: FrameState): Game => ({
  ...game,
  frameState,
});
