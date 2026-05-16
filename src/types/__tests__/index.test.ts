import { Player, Game, GameRound, GameModeType } from "../index";

describe("Types", () => {
  describe("Player type", () => {
    it("should create valid Player object", () => {
      const player: Player = {
        id: "1",
        name: "John Doe",
        rank: 1,
        totalScore: 100,
        gamesPlayed: 5,
        wins: 3,
      };

      expect(player.id).toBe("1");
      expect(player.name).toBe("John Doe");
      expect(player.rank).toBe(1);
      expect(player.totalScore).toBe(100);
      expect(player.gamesPlayed).toBe(5);
      expect(player.wins).toBe(3);
    });

    it("should handle player with zero games", () => {
      const player: Player = {
        id: "2",
        name: "Jane Doe",
        rank: 0,
        totalScore: 0,
        gamesPlayed: 0,
        wins: 0,
      };

      expect(player.gamesPlayed).toBe(0);
      expect(player.wins).toBe(0);
    });
  });

  describe("GameModeType", () => {
    it("should accept normal mode", () => {
      const mode: GameModeType = "normal";
      expect(mode).toBe("normal");
    });

    it("should accept timed mode", () => {
      const mode: GameModeType = "timed";
      expect(mode).toBe("timed");
    });
  });

  describe("Game type", () => {
    it("should create valid Game object with normal mode", () => {
      const game: Game = {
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
      };

      expect(game.gameMode).toBe("normal");
      expect(game.timePerTurn).toBeUndefined();
    });

    it("should create valid Game object with timed mode", () => {
      const game: Game = {
        id: "game2",
        createdAt: new Date().toISOString(),
        player1Id: "p1",
        player2Id: "p2",
        startedById: "p1",
        player1Score: 0,
        player2Score: 0,
        rounds: [],
        status: "in-progress",
        currentPlayerId: "p1",
        gameMode: "timed",
        timePerTurn: 60,
      };

      expect(game.gameMode).toBe("timed");
      expect(game.timePerTurn).toBe(60);
    });

    it("should support completed status", () => {
      const game: Game = {
        id: "game3",
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        player1Id: "p1",
        player2Id: "p2",
        startedById: "p1",
        player1Score: 50,
        player2Score: 40,
        rounds: [],
        status: "completed",
        currentPlayerId: "p1",
        gameMode: "normal",
      };

      expect(game.status).toBe("completed");
      expect(game.completedAt).toBeDefined();
    });

    it("should support paused status", () => {
      const game: Game = {
        id: "game4",
        createdAt: new Date().toISOString(),
        player1Id: "p1",
        player2Id: "p2",
        startedById: "p1",
        player1Score: 20,
        player2Score: 15,
        rounds: [],
        status: "paused",
        currentPlayerId: "p1",
        gameMode: "normal",
      };

      expect(game.status).toBe("paused");
    });
  });

  describe("GameRound type", () => {
    it("should create valid GameRound object", () => {
      const round: GameRound = {
        id: "round1",
        playerId: "p1",
        ballNumber: "red",
        points: 1,
        penalty: 0,
      };

      expect(round.id).toBe("round1");
      expect(round.playerId).toBe("p1");
      expect(round.ballNumber).toBe("red");
      expect(round.points).toBe(1);
      expect(round.penalty).toBe(0);
    });

    it("should handle null ball number for fouls", () => {
      const round: GameRound = {
        id: "round2",
        playerId: "p1",
        ballNumber: null,
        points: 0,
        penalty: 4,
      };

      expect(round.ballNumber).toBeNull();
      expect(round.penalty).toBe(4);
    });
  });
});
