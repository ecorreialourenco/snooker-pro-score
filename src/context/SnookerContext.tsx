import React, { createContext, useContext, useState, useEffect } from "react";

import { DEFAULT_LOCALE } from "@/constants/locale";
import { createInitialFrameState } from "@/features/game-play";
import i18n from "@/i18n/config";
import { StorageService } from "@/services/StorageService";
import { Player, Game } from "@/types";

interface SnookerContextType {
  players: Player[];
  games: Game[];
  currentGame: Game | null;
  loading: boolean;
  language: string;

  addPlayer: (name: string) => Promise<void>;
  removePlayer: (playerId: string) => Promise<void>;
  updatePlayer: (player: Player) => Promise<void>;
  getPlayerById: (playerId: string) => Player | undefined;

  createGame: (
    player1Id: string,
    player2Id: string,
    startedById: string,
    gameMode?: "normal" | "timed",
    timePerTurn?: number,
  ) => Promise<void>;
  updateGame: (game: Game) => Promise<void>;
  pauseGame: (game: Game) => Promise<void>;
  resumeGame: (gameId: string) => Promise<void>;
  getCurrentGame: () => Game | null;
  setCurrentGame: (gameId: string | null) => Promise<void>;
  getPlayerGames: (playerId: string) => Game[];
  getPausedGames: () => Game[];

  setLanguage: (lang: string) => Promise<void>;
}

const SnookerContext = createContext<SnookerContextType | undefined>(undefined);

const syncGamesState = (
  updatedGames: Game[],
  gameId: string | null,
  setGames: React.Dispatch<React.SetStateAction<Game[]>>,
  setCurrentGameState: React.Dispatch<React.SetStateAction<Game | null>>,
) => {
  setGames(updatedGames);
  if (gameId === null) {
    setCurrentGameState(null);
    return;
  }
  const game = updatedGames.find((g) => g.id === gameId);
  if (game) {
    setCurrentGameState(game);
  }
};

export const SnookerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [currentGame, setCurrentGameState] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguageState] = useState<string>(DEFAULT_LOCALE);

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
        await i18n.changeLanguage(loadedLanguage);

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

  const refreshPlayers = async () => {
    setPlayers(await StorageService.getPlayers());
  };

  const refreshGames = async (activeGameId?: string | null) => {
    const updatedGames = await StorageService.getGames();
    syncGamesState(
      updatedGames,
      activeGameId ?? currentGame?.id ?? null,
      setGames,
      setCurrentGameState,
    );
  };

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
    await refreshPlayers();
  };

  const removePlayer = async (playerId: string) => {
    await StorageService.deletePlayer(playerId);
    await refreshPlayers();
  };

  const updatePlayer = async (player: Player) => {
    await StorageService.savePlayer(player);
    await refreshPlayers();
  };

  const getPlayerById = (playerId: string) =>
    players.find((p) => p.id === playerId);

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
      frameState: createInitialFrameState(),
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
    if (updatedGames.some((g) => g.id === game.id)) {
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

  const resumeGame = async (gameId: string) => {
    const game = games.find((g) => g.id === gameId);
    if (!game || game.status !== "paused") return;

    const resumedGame: Game = {
      ...game,
      status: "in-progress",
      frameState: game.frameState ?? createInitialFrameState(),
    };

    await StorageService.saveGame(resumedGame);
    const updatedGames = await StorageService.getGames();
    setGames(updatedGames);
    setCurrentGameState(resumedGame);
  };

  const getCurrentGame = () => currentGame;

  const setCurrentGame = async (gameId: string | null) => {
    if (gameId === null) {
      setCurrentGameState(null);
      return;
    }

    const game = games.find((g) => g.id === gameId);
    if (game) {
      setCurrentGameState(game);
    }
  };

  const getPlayerGames = (playerId: string) =>
    games.filter(
      (g) => g.player1Id === playerId || g.player2Id === playerId,
    );

  const getPausedGames = () => games.filter((g) => g.status === "paused");

  const setLanguage = async (lang: string) => {
    setLanguageState(lang);
    await i18n.changeLanguage(lang);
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
    resumeGame,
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
