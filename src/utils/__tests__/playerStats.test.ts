import { createGame, createPlayer } from "@/test-utils/fixtures";

import { applyGameResultToPlayer, finalizeGame } from "../playerStats";

describe("playerStats", () => {
  it("updates player stats after a win", () => {
    const player = createPlayer({
      gamesPlayed: 2,
      totalScore: 100,
      wins: 1,
    });

    const updated = applyGameResultToPlayer(player, 50, 30);

    expect(updated.gamesPlayed).toBe(3);
    expect(updated.totalScore).toBe(150);
    expect(updated.wins).toBe(2);
    expect(updated.rank).toBe(50);
  });

  it("marks game as completed", () => {
    const game = createGame({ status: "in-progress" });
    const finalized = finalizeGame(game);

    expect(finalized.status).toBe("completed");
    expect(finalized.completedAt).toBeDefined();
  });
});
