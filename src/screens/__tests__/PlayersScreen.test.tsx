import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { PlayersScreen } from "../PlayersScreen";

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      players: [
        createPlayer({ id: "1", name: "Alice" }),
        createPlayer({ id: "2", name: "Bob" }),
      ],
    }),
  };
});

describe("PlayersScreen", () => {
  it("renders player list headers and players", () => {
    render(<PlayersScreen />);

    expect(screen.getByText("players.name")).toBeTruthy();
    expect(screen.getByText("players.info")).toBeTruthy();
    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
  });

  it("opens add player modal from floating button", () => {
    render(<PlayersScreen />);

    fireEvent.press(screen.getByText("+"));
    expect(screen.getByPlaceholderText("players.playerName")).toBeTruthy();
  });
});
