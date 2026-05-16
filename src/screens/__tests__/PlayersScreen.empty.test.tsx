import React from "react";
import { render, screen } from "@testing-library/react-native";
import { PlayersScreen } from "../PlayersScreen";

jest.mock("../../context/SnookerContext", () => ({
  useSnooker: () => ({
    players: [],
  }),
}));

describe("PlayersScreen empty state", () => {
  it("shows empty list message", () => {
    render(<PlayersScreen />);

    expect(screen.getByText("players.noPlayers")).toBeTruthy();
    expect(screen.getByText("players.addFirstPlayer")).toBeTruthy();
  });
});
