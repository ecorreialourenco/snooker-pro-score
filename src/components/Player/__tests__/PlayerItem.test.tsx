import React from "react";
import { Alert } from "react-native";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { PlayerItem } from "../PlayerItem";
import { createPlayer } from "../../../test-utils/fixtures";
import { mockNavigate } from "../../../test-utils/navigationMocks";

const mockRemovePlayer = jest.fn();

jest.mock("../../../context/SnookerContext", () => ({
  useSnooker: () => ({
    removePlayer: mockRemovePlayer,
  }),
}));

describe("PlayerItem", () => {
  const player = createPlayer();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Alert, "alert").mockImplementation(jest.fn());
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders player info", () => {
    render(<PlayerItem item={player} />);

    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText(/playerDetail.rank/)).toBeTruthy();
    expect(screen.getByText(/playerDetail.games/)).toBeTruthy();
  });

  it("navigates to player details on row press", () => {
    render(<PlayerItem item={player} />);

    fireEvent.press(screen.getByText("Alice"));
    expect(mockNavigate).toHaveBeenCalledWith("PlayerDetails", {
      id: player.id,
    });
  });

  it("shows delete confirmation when delete is pressed", () => {
    render(<PlayerItem item={player} />);

    fireEvent.press(screen.getByText("✕"));
    expect(Alert.alert).toHaveBeenCalledWith(
      "players.deletePlayer",
      expect.stringContaining("players.confirmDeleteMessage"),
      expect.any(Array),
    );
  });
});
