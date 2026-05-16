import React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react-native";
import { GamePlayingScreen } from "../GamePlayingScreen";

const mockUpdateGame = jest.fn().mockResolvedValue(undefined);

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      players: [
        createPlayer({ id: "p1", name: "Alice" }),
        createPlayer({ id: "p2", name: "Bob" }),
      ],
      updateGame: mockUpdateGame,
    }),
  };
});

describe("GamePlayingScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders scoreboard and game info", () => {
    const { createGame } = require("../../test-utils/fixtures");
    const game = createGame({
      player1Id: "p1",
      player2Id: "p2",
      currentPlayerId: "p1",
    });

    render(
      <GamePlayingScreen
        game={game}
        onFinish={jest.fn()}
        onBack={jest.fn()}
        onPause={jest.fn()}
      />,
    );

    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
    expect(screen.getByText(/game.currentPlayer/)).toBeTruthy();
    expect(screen.getByText(/game.pointsOnTable/)).toBeTruthy();
  });

  it("shows timer in timed mode", () => {
    const { createGame } = require("../../test-utils/fixtures");
    const game = createGame({
      gameMode: "timed",
      timePerTurn: 60,
    });

    render(
      <GamePlayingScreen
        game={game}
        onFinish={jest.fn()}
        onBack={jest.fn()}
        onPause={jest.fn()}
      />,
    );

    expect(screen.getByText("1:00")).toBeTruthy();
  });

  it("records points when a ball is selected", () => {
    const { createGame } = require("../../test-utils/fixtures");
    const game = createGame({
      player1Id: "p1",
      player2Id: "p2",
      currentPlayerId: "p1",
    });

    render(
      <GamePlayingScreen
        game={game}
        onFinish={jest.fn()}
        onBack={jest.fn()}
        onPause={jest.fn()}
      />,
    );

    fireEvent.press(screen.getByText("1"));
    expect(mockUpdateGame).toHaveBeenCalled();
  });
});
