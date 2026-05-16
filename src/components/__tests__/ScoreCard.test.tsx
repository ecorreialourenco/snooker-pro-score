import React from "react";
import { render, screen } from "@testing-library/react-native";
import ScoreCard from "../ScoreCard";
import { createGame, createPlayer } from "../../test-utils/fixtures";

describe("ScoreCard", () => {
  const player1 = createPlayer({ id: "p1", name: "Alice" });
  const player2 = createPlayer({ id: "p2", name: "Bob" });

  it("renders player names, scores, and vs label", () => {
    const game = createGame({
      player1Id: "p1",
      player2Id: "p2",
      player1Score: 12,
      player2Score: 8,
      currentPlayerId: "p1",
    });

    render(
      <ScoreCard player1={player1} player2={player2} game={game} />,
    );

    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
    expect(screen.getByText("12")).toBeTruthy();
    expect(screen.getByText("8")).toBeTruthy();
    expect(screen.getByText("common.vs")).toBeTruthy();
  });

  it("marks winner when finished", () => {
    const game = createGame({
      player1Score: 50,
      player2Score: 30,
      currentPlayerId: "p2",
    });

    render(
      <ScoreCard
        player1={player1}
        player2={player2}
        game={game}
        isFinished
      />,
    );

    expect(screen.getByText("50")).toBeTruthy();
    expect(screen.getByText("30")).toBeTruthy();
  });
});
