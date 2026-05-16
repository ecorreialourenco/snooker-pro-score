import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react-native";
import { GameFinishedScreen } from "../GameFinishedScreen";

const mockUpdateGame = jest.fn().mockResolvedValue(undefined);
const mockUpdatePlayer = jest.fn().mockResolvedValue(undefined);
const mockOnBackToMenu = jest.fn();

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer, createGame } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      players: [
        createPlayer({ id: "p1", name: "Alice" }),
        createPlayer({ id: "p2", name: "Bob" }),
      ],
      updateGame: mockUpdateGame,
      updatePlayer: mockUpdatePlayer,
    }),
  };
});

describe("GameFinishedScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows winner when scores differ", () => {
    const { createGame } = require("../../test-utils/fixtures");
    const game = createGame({
      player1Id: "p1",
      player2Id: "p2",
      player1Score: 60,
      player2Score: 40,
    });

    render(
      <GameFinishedScreen game={game} onBackToMenu={mockOnBackToMenu} />,
    );

    expect(screen.getByText("game.finished")).toBeTruthy();
    expect(screen.getByText(/game.won/)).toBeTruthy();
    expect(screen.getAllByText("Alice").length).toBeGreaterThan(0);
  });

  it("shows draw message when scores are equal", () => {
    const { createGame } = require("../../test-utils/fixtures");
    const game = createGame({
      player1Score: 25,
      player2Score: 25,
    });

    render(
      <GameFinishedScreen game={game} onBackToMenu={mockOnBackToMenu} />,
    );

    expect(screen.getByText("game.draw_text")).toBeTruthy();
  });

  it("saves results and returns to menu", async () => {
    const { createGame } = require("../../test-utils/fixtures");
    const game = createGame({
      player1Id: "p1",
      player2Id: "p2",
      player1Score: 10,
      player2Score: 5,
    });

    render(
      <GameFinishedScreen game={game} onBackToMenu={mockOnBackToMenu} />,
    );

    fireEvent.press(screen.getByText("game.save"));

    await waitFor(() => {
      expect(mockUpdatePlayer).toHaveBeenCalledTimes(2);
      expect(mockUpdateGame).toHaveBeenCalledWith(
        expect.objectContaining({ status: "completed" }),
      );
      expect(mockOnBackToMenu).toHaveBeenCalled();
    });
  });
});
