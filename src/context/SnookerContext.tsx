import React, { createContext, useContext, useState, useEffect } from "react";
import { Player, Game } from "../types";
import { StorageService } from "../services/StorageService";

interface SnookerContextType {
  players: Player[];
  games: Game[];
  currentGame: Game | null;
  loading: boolean;
  language: string;

  // Player methods
  addPlayer: (name: string) => Promise<void>;
  removePlayer: (playerId: string) => Promise<void>;
  updatePlayer: (player: Player) => Promise<void>;
  getPlayerById: (playerId: string) => Player | undefined;

  // Game methods
  createGame: (
    player1Id: string,
    player2Id: string,
    startedById: string,
    gameMode?: "normal" | "timed",
    timePerTurn?: number,
  ) => Promise<void>;
  updateGame: (game: Game) => Promise<void>;
  pauseGame: (game: Game) => Promise<void>;
  getCurrentGame: () => Game | null;
  setCurrentGame: (gameId: string | null) => Promise<void>;
  getPlayerGames: (playerId: string) => Game[];
  getPausedGames: () => Game[];

  // Language methods
  setLanguage: (lang: string) => Promise<void>;
}

const SnookerContext = createContext<SnookerContextType | undefined>(undefined);

export const SnookerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [currentGame, setCurrentGameState] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguageState] = useState<string>("pt-PT");

  // Initialize data from storage
  useEffect(() => {
    const initializeData = async () => {
      try {
        setLoading(true);
        const [loadedPlayers, loadedGames, loadedLanguage] = await Promise.all([
          StorageService.getPlayers(),
          StorageService.getGames(),
          StorageService.getLanguage(),
        ]);

        setPlayers(loadedPlayers);
        setGames(loadedGames);
        setLanguageState(loadedLanguage);

        // Load any in-progress game
        const inProgressGame = loadedGames.find(
          (g) => g.status === "in-progress",
        );
        if (inProgressGame) {
          setCurrentGameState(inProgressGame);
        }
      } catch (error) {
        console.error("Error initializing data:", error);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  const addPlayer = async (name: string) => {
    const newPlayer: Player = {
      id: Date.now().toString(),
      name,
      rank: 0,
      totalScore: 0,
      gamesPlayed: 0,
      wins: 0,
    };

    await StorageService.savePlayer(newPlayer);
    const updatedPlayers = await StorageService.getPlayers();
    setPlayers(updatedPlayers);
  };

  const removePlayer = async (playerId: string) => {
    await StorageService.deletePlayer(playerId);
    const updatedPlayers = await StorageService.getPlayers();
    setPlayers(updatedPlayers);
  };

  const updatePlayer = async (player: Player) => {
    await StorageService.savePlayer(player);
    const updatedPlayers = await StorageService.getPlayers();
    setPlayers(updatedPlayers);
  };

  const getPlayerById = (playerId: string) => {
    return players.find((p) => p.id === playerId);
  };

  const createGame = async (
    player1Id: string,
    player2Id: string,
    startedById: string,
    gameMode: "normal" | "timed" = "normal",
    timePerTurn: number = 60,
  ) => {
    const newGame: Game = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      player1Id,
      player2Id,
      startedById,
      player1Score: 0,
      player2Score: 0,
      rounds: [],
      status: "in-progress",
      currentPlayerId: startedById,
      gameMode,
      timePerTurn,
    };

    await StorageService.saveGame(newGame);
    const updatedGames = await StorageService.getGames();
    setGames(updatedGames);
    setCurrentGameState(newGame);
  };

  const updateGame = async (game: Game) => {
    await StorageService.saveGame(game);
    const updatedGames = await StorageService.getGames();
    setGames(updatedGames);
    if (updatedGames.find((g) => g.id === game.id)) {
      setCurrentGameState(game);
    }
  };

  const pauseGame = async (game: Game) => {
    const pausedGame = { ...game, status: "paused" as const };
    await StorageService.saveGame(pausedGame);
    const updatedGames = await StorageService.getGames();
    setGames(updatedGames);
    setCurrentGameState(null);
  };

  const getCurrentGame = () => currentGame;

  const setCurrentGame = async (gameId: string | null) => {
    if (gameId === null) {
      setCurrentGameState(null);
    } else {
      const game = games.find((g) => g.id === gameId);
      if (game) {
        setCurrentGameState(game);
      }
    }
  };

  const getPlayerGames = (playerId: string) => {
    return games.filter(
      (g) => g.player1Id === playerId || g.player2Id === playerId,
    );
  };

  const getPausedGames = () => {
    return games.filter((g) => g.status === "paused");
  };

  const setLanguage = async (lang: string) => {
    setLanguageState(lang);
    await StorageService.setLanguage(lang);
  };

  const value: SnookerContextType = {
    players,
    games,
    currentGame,
    loading,
    language,
    addPlayer,
    removePlayer,
    updatePlayer,
    getPlayerById,
    createGame,
    updateGame,
    pauseGame,
    getCurrentGame,
    setCurrentGame,
    getPlayerGames,
    getPausedGames,
    setLanguage,
  };

  return (
    <SnookerContext.Provider value={value}>{children}</SnookerContext.Provider>
  );
};

export const useSnooker = () => {
  const context = useContext(SnookerContext);
  if (context === undefined) {
    throw new Error("useSnooker must be used within a SnookerProvider");
  }
  return context;
};
