import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react-native";
import { GameScreen } from "../GameScreen";

const mockCreateGame = jest.fn().mockResolvedValue(undefined);
const mockSetCurrentGame = jest.fn().mockResolvedValue(undefined);
const mockPauseGame = jest.fn().mockResolvedValue(undefined);
const mockGetPausedGames = jest.fn().mockReturnValue([]);

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      players: [
        createPlayer({ id: "p1", name: "Alice" }),
        createPlayer({ id: "p2", name: "Bob" }),
        createPlayer({ id: "p3", name: "Carol" }),
      ],
      currentGame: null,
      createGame: mockCreateGame,
      setCurrentGame: mockSetCurrentGame,
      pauseGame: mockPauseGame,
      getPausedGames: mockGetPausedGames,
    }),
  };
});

describe("GameScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetPausedGames.mockReturnValue([]);
  });

  it("renders game menu", () => {
    render(<GameScreen />);

    expect(screen.getByText("home.title")).toBeTruthy();
    expect(screen.getByText("game.newGame")).toBeTruthy();
  });

  it("navigates to mode selection", () => {
    render(<GameScreen />);

    fireEvent.press(screen.getByText("game.newGame"));
    expect(screen.getByText("game.selectMode")).toBeTruthy();
  });

  it("navigates to player selection after choosing mode", () => {
    render(<GameScreen />);

    fireEvent.press(screen.getByText("game.newGame"));
    fireEvent.press(screen.getByText("game.modes.normal.title"));

    expect(screen.getByText("game.selectPlayers")).toBeTruthy();
    expect(screen.getByText("game.player1")).toBeTruthy();
    expect(screen.getByText("game.player2")).toBeTruthy();
  });

  it("selects two players and starts game", async () => {
    render(<GameScreen />);

    fireEvent.press(screen.getByText("game.newGame"));
    fireEvent.press(screen.getByText("game.modes.normal.title"));
    fireEvent.press(screen.getAllByText("Alice")[0]);
    fireEvent.press(screen.getAllByText("Bob")[0]);
    fireEvent.press(screen.getByText("game.startGame"));

    await waitFor(() => {
      expect(mockCreateGame).toHaveBeenCalledWith(
        "p1",
        "p2",
        "p1",
        "normal",
        60,
      );
    });
  });
});
