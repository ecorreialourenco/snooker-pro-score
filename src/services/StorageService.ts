import AsyncStorage from "@react-native-async-storage/async-storage";
import { Player, Game } from "../types";

const PLAYERS_KEY = "@snooker_players";
const GAMES_KEY = "@snooker_games";
const LANGUAGE_KEY = "@snooker_language";

// In-memory fallback
let playersCache: Player[] = [];
let gamesCache: Game[] = [];
import { DEFAULT_LOCALE } from "../constants/locale";

let languageCache: string = DEFAULT_LOCALE;

export const StorageService = {
  // Players
  async getPlayers(): Promise<Player[]> {
    try {
      const data = await AsyncStorage.getItem(PLAYERS_KEY);
      if (data) {
        playersCache = JSON.parse(data);
        return playersCache;
      }
      return playersCache;
    } catch (error) {
      console.warn("AsyncStorage getPlayers error, using cache:", error);
      return playersCache;
    }
  },

  async savePlayer(player: Player): Promise<void> {
    try {
      const players = await this.getPlayers();
      const existingIndex = players.findIndex((p) => p.id === player.id);

      if (existingIndex > -1) {
        players[existingIndex] = player;
      } else {
        players.push(player);
      }

      playersCache = players;
      await AsyncStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
    } catch (error) {
      console.warn("AsyncStorage savePlayer error:", error);
      // Still save to cache
      const existingIndex = playersCache.findIndex((p) => p.id === player.id);
      if (existingIndex > -1) {
        playersCache[existingIndex] = player;
      } else {
        playersCache.push(player);
      }
    }
  },

  async deletePlayer(playerId: string): Promise<void> {
    try {
      const players = await this.getPlayers();
      const filtered = players.filter((p) => p.id !== playerId);
      playersCache = filtered;
      await AsyncStorage.setItem(PLAYERS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.warn("AsyncStorage deletePlayer error:", error);
      playersCache = playersCache.filter((p) => p.id !== playerId);
    }
  },

  async getPlayerById(playerId: string): Promise<Player | undefined> {
    try {
      const players = await this.getPlayers();
      return players.find((p) => p.id === playerId);
    } catch (error) {
      console.warn("AsyncStorage getPlayerById error:", error);
      return playersCache.find((p) => p.id === playerId);
    }
  },

  // Games
  async getGames(): Promise<Game[]> {
    try {
      const data = await AsyncStorage.getItem(GAMES_KEY);
      if (data) {
        gamesCache = JSON.parse(data);
        return gamesCache;
      }
      return gamesCache;
    } catch (error) {
      console.warn("AsyncStorage getGames error, using cache:", error);
      return gamesCache;
    }
  },

  async saveGame(game: Game): Promise<void> {
    try {
      const games = await this.getGames();
      const existingIndex = games.findIndex((g) => g.id === game.id);

      if (existingIndex > -1) {
        games[existingIndex] = game;
      } else {
        games.push(game);
      }

      gamesCache = games;
      await AsyncStorage.setItem(GAMES_KEY, JSON.stringify(games));
    } catch (error) {
      console.warn("AsyncStorage saveGame error:", error);
      const existingIndex = gamesCache.findIndex((g) => g.id === game.id);
      if (existingIndex > -1) {
        gamesCache[existingIndex] = game;
      } else {
        gamesCache.push(game);
      }
    }
  },

  async getGameById(gameId: string): Promise<Game | undefined> {
    try {
      const games = await this.getGames();
      return games.find((g) => g.id === gameId);
    } catch (error) {
      console.warn("AsyncStorage getGameById error:", error);
      return gamesCache.find((g) => g.id === gameId);
    }
  },

  async getPlayerGames(playerId: string): Promise<Game[]> {
    try {
      const games = await this.getGames();
      return games.filter(
        (g) => g.player1Id === playerId || g.player2Id === playerId,
      );
    } catch (error) {
      console.warn("AsyncStorage getPlayerGames error:", error);
      return gamesCache.filter(
        (g) => g.player1Id === playerId || g.player2Id === playerId,
      );
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(PLAYERS_KEY);
      await AsyncStorage.removeItem(GAMES_KEY);
      playersCache = [];
      gamesCache = [];
    } catch (error) {
      console.warn("AsyncStorage clearAll error:", error);
      playersCache = [];
      gamesCache = [];
    }
  },

  // Language
  async getLanguage(): Promise<string> {
    try {
      const data = await AsyncStorage.getItem(LANGUAGE_KEY);
      if (data) {
        languageCache = data;
        return data;
      }
      return languageCache;
    } catch (error) {
      console.warn("AsyncStorage getLanguage error, using cache:", error);
      return languageCache;
    }
  },

  async setLanguage(language: string): Promise<void> {
    try {
      languageCache = language;
      await AsyncStorage.setItem(LANGUAGE_KEY, language);
    } catch (error) {
      console.warn("AsyncStorage setLanguage error:", error);
      languageCache = language;
    }
  },
};
