import React from "react";
import { render, screen } from "@testing-library/react-native";
import PlayerDetailScreen from "../PlayerDetailScreen";

jest.mock("../../context/SnookerContext", () => {
  const { createPlayer } = require("../../test-utils/fixtures");
  return {
    useSnooker: () => ({
      getPlayerById: () => createPlayer({ id: "player-1", name: "Alice" }),
      getPlayerGames: () => [],
    }),
  };
});

describe("PlayerDetailScreen without games", () => {
  it("shows empty games state", () => {
    render(
      <PlayerDetailScreen
        route={{ params: { id: "player-1" }, key: "k", name: "PlayerDetails" }}
        navigation={{} as never}
      />,
    );

    expect(screen.getByText("playerDetail.noGames")).toBeTruthy();
    expect(screen.getByText("playerDetail.startPlayingMessage")).toBeTruthy();
  });
});
