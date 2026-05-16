import AsyncStorage from "@react-native-async-storage/async-storage";
import { StorageService } from "../StorageService";
import { Player, Game } from "../../types";

const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

const createPlayer = (overrides: Partial<Player> = {}): Player => ({
  id: "1",
  name: "John",
  rank: 1,
  totalScore: 100,
  gamesPlayed: 5,
  wins: 3,
  ...overrides,
});

const createGame = (overrides: Partial<Game> = {}): Game => ({
  id: "game1",
  createdAt: new Date().toISOString(),
  player1Id: "p1",
  player2Id: "p2",
  startedById: "p1",
  player1Score: 0,
  player2Score: 0,
  rounds: [],
  status: "in-progress",
  currentPlayerId: "p1",
  gameMode: "normal",
  ...overrides,
});

describe("StorageService", () => {
  beforeEach(async () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.clearAllMocks();
    mockAsyncStorage.getItem.mockResolvedValue(null);
    mockAsyncStorage.setItem.mockResolvedValue();
    mockAsyncStorage.removeItem.mockResolvedValue();
    await StorageService.clearAll();
    await StorageService.setLanguage("pt-PT");
  });

  describe("Player methods", () => {
    it("saves a new player to storage", async () => {
      const player = createPlayer();

      await StorageService.savePlayer(player);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        "@snooker_players",
        JSON.stringify([player]),
      );
    });

    it("updates an existing player", async () => {
      const player = createPlayer();
      const updated = { ...player, name: "Johnny" };
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify([player]));

      await StorageService.savePlayer(updated);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        "@snooker_players",
        JSON.stringify([updated]),
      );
    });

    it("returns players from storage", async () => {
      const players = [createPlayer(), createPlayer({ id: "2", name: "Jane" })];
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(players));

      const result = await StorageService.getPlayers();

      expect(result).toEqual(players);
    });

    it("returns empty array when storage is empty", async () => {
      const result = await StorageService.getPlayers();
      expect(result).toEqual([]);
    });

    it("deletes a player by id", async () => {
      const players = [createPlayer(), createPlayer({ id: "2", name: "Jane" })];
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(players));

      await StorageService.deletePlayer("1");

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        "@snooker_players",
        JSON.stringify([players[1]]),
      );
    });

    it("finds player by id", async () => {
      const player = createPlayer();
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify([player]));

      const result = await StorageService.getPlayerById("1");

      expect(result).toEqual(player);
    });

    it("falls back to cache when getPlayers fails", async () => {
      const player = createPlayer();
      await StorageService.savePlayer(player);
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const result = await StorageService.getPlayers();

      expect(result).toEqual([player]);
    });

    it("falls back to cache when deletePlayer fails", async () => {
      const players = [createPlayer(), createPlayer({ id: "2", name: "Jane" })];
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(players));
      await StorageService.getPlayers();
      mockAsyncStorage.setItem.mockRejectedValue(new Error("Storage error"));

      await StorageService.deletePlayer("1");
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const remaining = await StorageService.getPlayers();
      expect(remaining).toEqual([players[1]]);
    });

    it("falls back to cache when getPlayerById fails", async () => {
      const player = createPlayer();
      await StorageService.savePlayer(player);
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const result = await StorageService.getPlayerById("1");

      expect(result).toEqual(player);
    });

    it("saves to cache when savePlayer fails after read", async () => {
      const player = createPlayer({ id: "cache-only" });
      mockAsyncStorage.getItem.mockResolvedValue(null);
      mockAsyncStorage.setItem.mockRejectedValue(new Error("Storage error"));

      await StorageService.savePlayer(player);

      const result = await StorageService.getPlayerById("cache-only");
      expect(result).toEqual(player);
    });
  });

  describe("Game methods", () => {
    it("saves a new game", async () => {
      const game = createGame();

      await StorageService.saveGame(game);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        "@snooker_games",
        JSON.stringify([game]),
      );
    });

    it("returns games from storage", async () => {
      const games = [createGame()];
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(games));

      const result = await StorageService.getGames();

      expect(result).toEqual(games);
    });

    it("finds game by id", async () => {
      const game = createGame();
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify([game]));

      const result = await StorageService.getGameById("game1");

      expect(result).toEqual(game);
    });

    it("filters games for a player", async () => {
      const games = [
        createGame({ id: "g1", player1Id: "alice", player2Id: "bob" }),
        createGame({ id: "g2", player1Id: "carol", player2Id: "dave" }),
      ];
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(games));

      const result = await StorageService.getPlayerGames("alice");

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("g1");
    });

    it("falls back to cache when saveGame fails", async () => {
      const game = createGame();
      mockAsyncStorage.setItem.mockRejectedValue(new Error("Storage error"));

      await StorageService.saveGame(game);

      const result = await StorageService.getGameById("game1");
      expect(result).toEqual(game);
    });

    it("falls back to cache when getGames fails", async () => {
      const game = createGame();
      await StorageService.saveGame(game);
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const result = await StorageService.getGames();

      expect(result).toEqual([game]);
    });

    it("falls back to cache when getGameById fails", async () => {
      const game = createGame();
      await StorageService.saveGame(game);
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const result = await StorageService.getGameById("game1");

      expect(result).toEqual(game);
    });

    it("falls back to cache when getPlayerGames fails", async () => {
      const game = createGame({ player1Id: "alice", player2Id: "bob" });
      await StorageService.saveGame(game);
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const result = await StorageService.getPlayerGames("alice");

      expect(result).toEqual([game]);
    });
  });

  describe("Language methods", () => {
    it("persists language choice", async () => {
      await StorageService.setLanguage("en-GB");

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        "@snooker_language",
        "en-GB",
      );
    });

    it("reads language from storage", async () => {
      mockAsyncStorage.getItem.mockResolvedValue("en-GB");

      const result = await StorageService.getLanguage();

      expect(result).toBe("en-GB");
    });

    it("defaults to pt-PT when storage is empty", async () => {
      const result = await StorageService.getLanguage();
      expect(result).toBe("pt-PT");
    });

    it("keeps language in cache when setLanguage fails", async () => {
      mockAsyncStorage.setItem.mockRejectedValue(new Error("Storage error"));

      await StorageService.setLanguage("en-GB");

      const result = await StorageService.getLanguage();
      expect(result).toBe("en-GB");
    });

    it("falls back to cache when getLanguage fails", async () => {
      await StorageService.setLanguage("en-GB");
      mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

      const result = await StorageService.getLanguage();

      expect(result).toBe("en-GB");
    });
  });

  describe("clearAll", () => {
    it("removes players and games from storage and cache", async () => {
      await StorageService.savePlayer(createPlayer());
      await StorageService.saveGame(createGame());

      await StorageService.clearAll();

      expect(mockAsyncStorage.removeItem).toHaveBeenCalledWith("@snooker_players");
      expect(mockAsyncStorage.removeItem).toHaveBeenCalledWith("@snooker_games");
      expect(await StorageService.getPlayers()).toEqual([]);
      expect(await StorageService.getGames()).toEqual([]);
    });
  });
});
