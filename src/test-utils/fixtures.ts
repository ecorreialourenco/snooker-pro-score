import { Game, Player } from "../types";

export const createPlayer = (overrides: Partial<Player> = {}): Player => ({
  id: "player-1",
  name: "Alice",
  rank: 1,
  totalScore: 100,
  gamesPlayed: 5,
  wins: 3,
  ...overrides,
});

export const createGame = (overrides: Partial<Game> = {}): Game => ({
  id: "game-1",
  createdAt: "2026-01-01T12:00:00.000Z",
  player1Id: "player-1",
  player2Id: "player-2",
  startedById: "player-1",
  player1Score: 0,
  player2Score: 0,
  rounds: [],
  status: "in-progress",
  currentPlayerId: "player-1",
  gameMode: "normal",
  ...overrides,
});
