import { RED_BALL_COUNT } from "@/utils/SnookerCalculator";
import { createGame } from "@/test-utils/fixtures";

import {
  applyShot,
  isBallDisabled,
  switchPlayer,
} from "../GameEngine";
import { createInitialFrameState } from "../frameState";

describe("GameEngine", () => {
  it("scores a red ball and switches target to color", () => {
    const game = createGame({ currentPlayerId: "player-1" });
    const frameState = createInitialFrameState();

    const result = applyShot(game, frameState, "red");

    expect(result.game.player1Score).toBe(1);
    expect(result.frameState.redsLeft).toBe(RED_BALL_COUNT - 1);
    expect(result.frameState.target).toBe("color");
    expect(result.feedback.isFoul).toBe(false);
    expect(result.game.rounds).toHaveLength(1);
  });

  it("applies foul penalty to opponent", () => {
    const game = createGame({ currentPlayerId: "player-1" });
    const frameState = createInitialFrameState();

    const result = applyShot(game, frameState, null);

    expect(result.game.player2Score).toBeGreaterThanOrEqual(4);
    expect(result.feedback.isFoul).toBe(true);
    expect(result.game.currentPlayerId).toBe("player-2");
  });

  it("disables red when none remain", () => {
    const frameState = {
      ...createInitialFrameState(),
      redsLeft: 0,
    };

    expect(isBallDisabled(frameState, "red")).toBe(true);
  });

  it("switches current player", () => {
    const game = createGame({
      player1Id: "p1",
      player2Id: "p2",
      currentPlayerId: "p1",
    });

    expect(switchPlayer(game).currentPlayerId).toBe("p2");
  });
});
