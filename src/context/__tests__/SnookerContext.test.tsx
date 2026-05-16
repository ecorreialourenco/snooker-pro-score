import React from "react";
import { renderHook, waitFor, act } from "@testing-library/react-native";
import { SnookerProvider, useSnooker } from "../SnookerContext";
import { StorageService } from "../../services/StorageService";
import { Player, Game } from "../../types";

jest.mock("../../services/StorageService", () => ({
  StorageService: {
    getPlayers: jest.fn(),
    getGames: jest.fn(),
    getLanguage: jest.fn(),
    savePlayer: jest.fn(),
    saveGame: jest.fn(),
    setLanguage: jest.fn(),
    deletePlayer: jest.fn(),
  },
}));

const mockStorage = StorageService as jest.Mocked<typeof StorageService>;

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <SnookerProvider>{children}</SnookerProvider>
);

const samplePlayer = (id: string, name: string): Player => ({
  id,
  name,
  rank: 0,
  totalScore: 0,
  gamesPlayed: 0,
  wins: 0,
});

const sampleGame = (overrides: Partial<Game> = {}): Game => ({
  id: "game-1",
  createdAt: new Date().toISOString(),
  player1Id: "p1",
  player2Id: "p2",
  startedById: "p1",
  player1Score: 10,
  player2Score: 5,
  rounds: [],
  status: "in-progress",
  currentPlayerId: "p1",
  gameMode: "normal",
  ...overrides,
});

describe("SnookerContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockStorage.getPlayers.mockResolvedValue([]);
    mockStorage.getGames.mockResolvedValue([]);
    mockStorage.getLanguage.mockResolvedValue("pt-PT");
    mockStorage.savePlayer.mockResolvedValue();
    mockStorage.saveGame.mockResolvedValue();
    mockStorage.setLanguage.mockResolvedValue();
    mockStorage.deletePlayer.mockResolvedValue();
  });

  it("throws when useSnooker is used outside provider", () => {
    expect(() =>
      renderHook(() => useSnooker(), { detectHostComponentNames: false }),
    ).toThrow(
      "useSnooker must be used within a SnookerProvider",
    );
  });

  it("loads initial data from storage", async () => {
    const players = [samplePlayer("1", "Alice")];
    const games = [sampleGame()];
    mockStorage.getPlayers.mockResolvedValue(players);
    mockStorage.getGames.mockResolvedValue(games);
    mockStorage.getLanguage.mockResolvedValue("en-GB");

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.players).toEqual(players);
    expect(result.current.games).toEqual(games);
    expect(result.current.language).toBe("en-GB");
    expect(result.current.currentGame).toEqual(games[0]);
  });

  it("does not set current game when no game is in progress", async () => {
    const games = [sampleGame({ status: "completed" })];
    mockStorage.getGames.mockResolvedValue(games);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.currentGame).toBeNull();
  });

  it("adds a player and refreshes list", async () => {
    const savedPlayer = samplePlayer("99", "Bob");
    mockStorage.getPlayers
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([savedPlayer]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.addPlayer("Bob");
    });

    expect(mockStorage.savePlayer).toHaveBeenCalled();
    expect(result.current.players).toEqual([savedPlayer]);
  });

  it("updates a player", async () => {
    const player = samplePlayer("1", "Alice");
    const updated = { ...player, name: "Alicia" };
    mockStorage.getPlayers
      .mockResolvedValueOnce([player])
      .mockResolvedValueOnce([updated]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.updatePlayer(updated);
    });

    expect(mockStorage.savePlayer).toHaveBeenCalledWith(updated);
    expect(result.current.players).toEqual([updated]);
  });

  it("removes a player", async () => {
    mockStorage.getPlayers
      .mockResolvedValueOnce([samplePlayer("1", "Alice")])
      .mockResolvedValueOnce([]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.removePlayer("1");
    });

    expect(mockStorage.deletePlayer).toHaveBeenCalledWith("1");
    expect(result.current.players).toEqual([]);
  });

  it("creates a game with default timed settings", async () => {
    mockStorage.getGames.mockResolvedValueOnce([]).mockResolvedValueOnce([]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.createGame("p1", "p2", "p1");
    });

    expect(mockStorage.saveGame).toHaveBeenCalledWith(
      expect.objectContaining({
        player1Id: "p1",
        player2Id: "p2",
        gameMode: "normal",
        timePerTurn: 60,
      }),
    );
  });

  it("creates a timed game and sets it as current", async () => {
    const createdGame = sampleGame({ id: "new-game", gameMode: "timed" });
    mockStorage.getGames
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([createdGame]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.createGame("p1", "p2", "p1", "timed", 45);
    });

    expect(mockStorage.saveGame).toHaveBeenCalledWith(
      expect.objectContaining({
        gameMode: "timed",
        timePerTurn: 45,
        status: "in-progress",
      }),
    );
    expect(result.current.currentGame?.gameMode).toBe("timed");
    expect(result.current.currentGame?.timePerTurn).toBe(45);
  });

  it("updates a game and keeps it as current", async () => {
    const game = sampleGame();
    const updated = { ...game, player1Score: 42 };
    mockStorage.getGames
      .mockResolvedValueOnce([game])
      .mockResolvedValueOnce([updated]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.updateGame(updated);
    });

    expect(mockStorage.saveGame).toHaveBeenCalledWith(updated);
    expect(result.current.currentGame?.player1Score).toBe(42);
  });

  it("resumes a paused game and sets status to in-progress", async () => {
    const pausedGame = sampleGame({ id: "paused-1", status: "paused" });
    const resumedGame = { ...pausedGame, status: "in-progress" as const };
    mockStorage.getGames
      .mockResolvedValueOnce([pausedGame])
      .mockResolvedValueOnce([resumedGame]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.resumeGame("paused-1");
    });

    expect(mockStorage.saveGame).toHaveBeenCalledWith(
      expect.objectContaining({ status: "in-progress" }),
    );
    expect(result.current.currentGame?.status).toBe("in-progress");
  });

  it("pauses a game and clears current game", async () => {
    const game = sampleGame();
    const pausedGame = { ...game, status: "paused" as const };
    mockStorage.getGames
      .mockResolvedValueOnce([game])
      .mockResolvedValueOnce([pausedGame]);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.pauseGame(game);
    });

    expect(mockStorage.saveGame).toHaveBeenCalledWith(
      expect.objectContaining({ status: "paused" }),
    );
    expect(result.current.currentGame).toBeNull();
    expect(result.current.getPausedGames()).toHaveLength(1);
  });

  it("returns games for a player and resolves player by id", async () => {
    const players = [samplePlayer("p1", "Alice"), samplePlayer("p2", "Bob")];
    const games = [
      sampleGame({ player1Id: "p1", player2Id: "p2" }),
      sampleGame({ id: "game-2", player1Id: "p3", player2Id: "p4" }),
    ];
    mockStorage.getPlayers.mockResolvedValue(players);
    mockStorage.getGames.mockResolvedValue(games);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.getPlayerById("p1")).toEqual(players[0]);
    expect(result.current.getPlayerGames("p1")).toHaveLength(1);
  });

  it("updates language", async () => {
    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.setLanguage("en-GB");
    });

    expect(mockStorage.setLanguage).toHaveBeenCalledWith("en-GB");
    expect(result.current.language).toBe("en-GB");
  });

  it("sets current game by id", async () => {
    const games = [sampleGame({ id: "g1" }), sampleGame({ id: "g2" })];
    mockStorage.getGames.mockResolvedValue(games);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.setCurrentGame("g2");
    });

    expect(result.current.getCurrentGame()?.id).toBe("g2");

    await act(async () => {
      await result.current.setCurrentGame(null);
    });

    expect(result.current.getCurrentGame()).toBeNull();
  });

  it("ignores setCurrentGame when id is unknown", async () => {
    const games = [sampleGame({ id: "g1" })];
    mockStorage.getGames.mockResolvedValue(games);

    const { result } = renderHook(() => useSnooker(), {
      wrapper,
      detectHostComponentNames: false,
    });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.setCurrentGame("missing");
    });

    expect(result.current.getCurrentGame()?.id).toBe("g1");
  });
});
