import React from "react";
import { render, screen } from "@testing-library/react-native";
import { GameScreen } from "../GameScreen";

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer, createGame } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      players: [
        createPlayer({ id: "p1", name: "Alice" }),
        createPlayer({ id: "p2", name: "Bob" }),
      ],
      currentGame: createGame({ status: "in-progress" }),
      createGame: jest.fn(),
      setCurrentGame: jest.fn(),
      pauseGame: jest.fn(),
      getPausedGames: () => [],
    }),
  };
});

describe("GameScreen resume", () => {
  it("shows resume game button when a game is in progress", () => {
    render(<GameScreen />);

    expect(screen.getByText("game.resumeGame")).toBeTruthy();
  });
});
