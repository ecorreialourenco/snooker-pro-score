import React from "react";
import { render, screen } from "@testing-library/react-native";
import PlayerDetailScreen from "../PlayerDetailScreen";

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer, createGame } = require("../../test-utils/fixtures");
  const player = createPlayer({ id: "player-1", name: "Alice", wins: 2 });
  const games = [
    createGame({
      id: "g1",
      player1Id: "player-1",
      player2Id: "player-2",
      player1Score: 50,
      player2Score: 30,
      status: "completed",
    }),
  ];

  return {
    useSnooker: () => ({
      getPlayerById: (id: string) => (id === "player-1" ? player : undefined),
      getPlayerGames: () => games,
    }),
  };
});

describe("PlayerDetailScreen", () => {
  it("renders player stats and game history", () => {
    render(
      <PlayerDetailScreen
        route={{ params: { id: "player-1" }, key: "k", name: "PlayerDetails" }}
        navigation={{} as never}
      />,
    );

    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("playerDetail.gameHistory")).toBeTruthy();
    expect(screen.getByText("50")).toBeTruthy();
    expect(screen.getByText("30")).toBeTruthy();
  });

  it("shows not found when player is missing", () => {
    render(
      <PlayerDetailScreen
        route={{ params: { id: "missing" }, key: "k", name: "PlayerDetails" }}
        navigation={{} as never}
      />,
    );

    expect(screen.getByText("playerDetail.notFound")).toBeTruthy();
  });
});
