import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react-native";
import { GameScreen } from "../GameScreen";

const mockResumeGame = jest.fn().mockResolvedValue(undefined);

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer, createGame } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      players: [
        createPlayer({ id: "p1", name: "Alice" }),
        createPlayer({ id: "p2", name: "Bob" }),
      ],
      currentGame: null,
      createGame: jest.fn(),
      resumeGame: mockResumeGame,
      setCurrentGame: jest.fn(),
      pauseGame: jest.fn(),
      getPausedGames: () => [
        createGame({
          id: "paused-1",
          status: "paused",
          player1Score: 20,
          player2Score: 15,
        }),
      ],
    }),
  };
});

describe("GameScreen paused games", () => {
  it("lists paused games and resumes on press", async () => {
    render(<GameScreen />);

    expect(screen.getByText("game.pausedGames")).toBeTruthy();
    fireEvent.press(screen.getByText("20 - 15"));

    await waitFor(() => {
      expect(mockResumeGame).toHaveBeenCalledWith("paused-1");
    });
  });
});
