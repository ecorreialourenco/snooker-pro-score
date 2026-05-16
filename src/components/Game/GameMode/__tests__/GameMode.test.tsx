import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import GameMode from "../GameMode";

describe("GameMode", () => {
  it("renders mode options and cancel", () => {
    render(
      <GameMode handleSelectMode={jest.fn()} onCancel={jest.fn()} />,
    );

    expect(screen.getByText("game.selectMode")).toBeTruthy();
    expect(screen.getByText("game.modes.normal.title")).toBeTruthy();
    expect(screen.getByText("game.modes.timed.title")).toBeTruthy();
    expect(screen.getByText("common.cancel")).toBeTruthy();
  });

  it("selects normal or timed mode", () => {
    const handleSelectMode = jest.fn();
    render(
      <GameMode handleSelectMode={handleSelectMode} onCancel={jest.fn()} />,
    );

    fireEvent.press(screen.getByText("game.modes.normal.title"));
    expect(handleSelectMode).toHaveBeenCalledWith("normal");

    fireEvent.press(screen.getByText("game.modes.timed.title"));
    expect(handleSelectMode).toHaveBeenCalledWith("timed");
  });

  it("calls onCancel", () => {
    const onCancel = jest.fn();
    render(
      <GameMode handleSelectMode={jest.fn()} onCancel={onCancel} />,
    );

    fireEvent.press(screen.getByText("common.cancel"));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
