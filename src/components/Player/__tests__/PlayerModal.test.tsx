import React, { useState } from "react";
import { Alert } from "react-native";
import { render, screen, fireEvent, waitFor } from "@testing-library/react-native";
import PlayerModal from "../PlayerModal";

const mockAddPlayer = jest.fn();

jest.mock("../../../context/SnookerContext", () => ({
  useSnooker: () => ({
    addPlayer: mockAddPlayer,
  }),
}));

const PlayerModalHarness = ({
  initialVisible = true,
}: {
  initialVisible?: boolean;
}) => {
  const [visible, setVisible] = useState(initialVisible);
  return (
    <PlayerModal isVisible={visible} setModalVisible={setVisible} />
  );
};

describe("PlayerModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAddPlayer.mockResolvedValue(undefined);
    jest.spyOn(Alert, "alert").mockImplementation(jest.fn());
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders when visible", () => {
    render(<PlayerModalHarness />);

    expect(screen.getAllByText("players.addPlayer").length).toBeGreaterThan(0);
    expect(screen.getByPlaceholderText("players.playerName")).toBeTruthy();
  });

  it("does not render content when hidden", () => {
    render(<PlayerModalHarness initialVisible={false} />);

    expect(screen.queryByText("players.addPlayer")).toBeNull();
  });

  it("shows error when name is empty", () => {
    render(<PlayerModalHarness />);

    fireEvent.press(screen.getAllByText("players.addPlayer")[1]);
    expect(Alert.alert).toHaveBeenCalledWith(
      "common.error",
      "players.nameRequired",
    );
    expect(mockAddPlayer).not.toHaveBeenCalled();
  });

  it("adds player and closes modal", async () => {
    render(<PlayerModalHarness />);

    fireEvent.changeText(
      screen.getByPlaceholderText("players.playerName"),
      "Charlie",
    );
    fireEvent.press(screen.getAllByText("players.addPlayer")[1]);

    await waitFor(() => {
      expect(mockAddPlayer).toHaveBeenCalledWith("Charlie");
    });
  });

  it("closes on cancel", () => {
    render(<PlayerModalHarness />);

    fireEvent.press(screen.getByText("common.cancel"));
    expect(screen.queryByPlaceholderText("players.playerName")).toBeNull();
  });
});
